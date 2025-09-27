// app/u/[username]/[repo]/page.tsx
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ReadmeSkel, LineSkel } from "@/app/components/Skeletons";

type Props = { params: { username: string; repo: string } };

// (optional) page-level ISR
export const revalidate = 300;

export async function generateMetadata({ params }: Props) {
  const title = `${params.repo} by ${params.username} · GitHub Finder`;
  const description = `Details and README for ${params.username}/${params.repo}`;
  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { card: "summary", title, description },
  };
}

async function getRepo(owner: string, repo: string) {
  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    next: { revalidate },
    headers: { Accept: "application/vnd.github+json" },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Repo request failed: ${res.status}`);
  return res.json();
}

// Use GitHub’s READMEs raw URL; falls back if missing
async function getReadmeText(owner: string, repo: string) {
  // Try default branch (HEAD); if missing, we’ll just show “No README”
  const r = await fetch(
    `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/README.md`,
    { next: { revalidate } }
  );
  if (!r.ok) return null;
  return r.text();
}

export default async function RepoPage({ params }: Props) {
  const repo = await getRepo(params.username, params.repo);
  if (!repo) notFound();

  return (
    <div>
      <Link href={`/u/${params.username}`}>&larr; Back to profile</Link>

      {/* Title block (streams immediately) */}
      <h1 style={{ marginTop: 8 }}>{repo.full_name}</h1>
      {repo.description ? (
        <p style={{ color: "#94a3b8" }}>{repo.description}</p>
      ) : (
        <p style={{ color: "#94a3b8" }}>
          <em>No description provided.</em>
        </p>
      )}

      {/* README with Suspense + skeleton */}
      <div
        className="card"
        style={{
          background: "#111827",
          border: "1px solid #1f2937",
          borderRadius: 12,
          padding: 16,
          marginTop: 12,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <h3 style={{ margin: 0 }}>README</h3>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="btn"
            style={{ textDecoration: "none" }}
          >
            View on GitHub
          </a>
        </div>

        <Suspense fallback={<ReadmeSkel />}>
          {/* server subcomponent that fetches README */}
          <ReadmeArea owner={params.username} name={params.repo} />
        </Suspense>
      </div>
    </div>
  );
}

/** Server subcomponent for README so Suspense can stream independently */
async function ReadmeArea({ owner, name }: { owner: string; name: string }) {
  const text = await getReadmeText(owner, name);
  if (!text) return <div className="empty">No README found.</div>;
  return <pre style={{ whiteSpace: "pre-wrap", marginTop: 12 }}>{text}</pre>;
}
