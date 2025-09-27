import Link from "next/link";
import { GithubRepo } from "@/lib/types";

export default function RepoList({
  username,
  repos,
  page,
  hasNext,
}: {
  username: string;
  repos: GithubRepo[];
  page: number;
  hasNext: boolean;
}) {
  const hasPrev = page > 1;

  return (
    <section style={{ marginTop: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0, fontSize: 18 }}>Repositories</h2>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {hasPrev ? (
            <Link className="btn" href={`/u/${username}?page=${page - 1}`}>Prev</Link>
          ) : (
            <span className="btn" aria-disabled="true" style={{ opacity: 0.5, pointerEvents: "none" }}>Prev</span>
          )}

          <span className="badge">Page {page}</span>

          {hasNext ? (
            <Link className="btn" href={`/u/${username}?page=${page + 1}`}>Next</Link>
          ) : (
            <span className="btn" aria-disabled="true" style={{ opacity: 0.5, pointerEvents: "none" }}>Next</span>
          )}
        </div>
      </div>

      {repos.length === 0 && (
        <div className="empty" style={{ color: "#94a3b8", padding: "24px 8px" }}>
          No repositories found.
        </div>
      )}

      <div className="grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12, marginTop: 16 }}>
        {repos.map((r) => (
          <article key={r.id} className="card" style={{ background: "#111827", border: "1px solid #1f2937", borderRadius: 12, padding: 16 }}>
            {/* INTERNAL NAV: go to /u/[username]/[repo] */}
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
              <Link
                href={`/u/${username}/${r.name}`}
                style={{ color: "#a5b4fc", fontWeight: 700, textDecoration: "none" }}
              >
                {r.name}
              </Link>

              {/* optional external jump */}
              <a
                href={r.html_url}
                target="_blank"
                rel="noreferrer"
                className="btn"
                style={{ textDecoration: "none", whiteSpace: "nowrap" }}
                aria-label={`Open ${r.name} on GitHub`}
              >
                GitHub ↗
              </a>
            </div>

            {r.description && <p style={{ color: "#cbd5e1", marginTop: 8 }}>{r.description}</p>}
            <div style={{ display: "flex", gap: 8 }}>
              <span className="badge">⭐ {r.stargazers_count}</span>
              {r.language && <span className="badge">{r.language}</span>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
