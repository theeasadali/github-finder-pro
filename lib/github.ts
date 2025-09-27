import { GithubUser, GithubRepo } from "./types";
import { GithubUserSchema, GithubRepoSchema } from "./schemas";

const BASE = "https://api.github.com";

function ghHeaders() {
  const h: Record<string,string> = { "Accept": "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

// cache responses for 60s to tame rate limits
export async function getUser(username: string): Promise<GithubUser> {
  const res = await fetch(`${BASE}/users/${encodeURIComponent(username)}`, {
    headers: ghHeaders(),
    next: { revalidate: 60 },
  });
  if (res.status === 404) throw new Error("User not found");
  if (res.status === 403) throw new Error("Rate limit exceeded");
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  const j = await res.json();
  const parsed = GithubUserSchema.safeParse(j);
  if (!parsed.success) throw new Error("Unexpected API shape");
  return parsed.data;
}

export async function getRepos(username: string, page = 1): Promise<{ items: GithubRepo[]; hasNext: boolean }> {
  const res = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=30&page=${page}&sort=updated`,
    { headers: ghHeaders(), next: { revalidate: 60 } }
  );
  if (res.status === 404) return { items: [], hasNext: false };
  if (res.status === 403) throw new Error("Rate limit exceeded");
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);

  const json = await res.json();
  const parsed = GithubRepoSchema.safeParse(json);
  if (!parsed.success) throw new Error("Unexpected API shape");

  const link = res.headers.get("Link") || "";
  const hasNext = /\brel="next"\b/.test(link);

  return { items: parsed.data, hasNext };
}