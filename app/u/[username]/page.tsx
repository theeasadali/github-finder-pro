// app/u/[username]/page.tsx
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getUser, getRepos } from "@/lib/github";
import UserCard from "@/app/components/UserCard";
import RepoList from "@/app/components/RepoList";
import { UserCardSkel, RepoSkeletonGrid } from "@/app/components/Skeletons";

type PageProps = {
  // In newer Next, these are async
  params: Promise<{ username: string }>;
  searchParams: Promise<{ page?: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { username } = await params;
  return {
    title: `${username} · GitHub Finder`,
    description: `Profile and repos for ${username}`,
  };
}

export default async function UserPage(props: PageProps) {
  const { username } = await props.params;
  const { page: pageStr } = await props.searchParams;
  const page = Number(pageStr ?? "1");

  return (
    <>
      <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>@{username}</h1>
      <p style={{ marginTop: 6, color: "#94a3b8" }}>Profile & repositories</p>

      <Suspense fallback={<div style={{ marginTop: 16 }}><UserCardSkel /></div>}>
        <UserArea username={username} />
      </Suspense>

      <Suspense fallback={<RepoSkeletonGrid />}>
        <RepoArea username={username} page={page} />
      </Suspense>
    </>
  );
}

/* ---- server subcomponents ---- */
async function UserArea({ username }: { username: string }) {
  const user = await getUser(username);
  return (
    <div style={{ marginTop: 16 }}>
      <UserCard user={user} />
    </div>
  );
}

async function RepoArea({ username, page }: { username: string; page: number }) {
    const { items, hasNext } = await getRepos(username, page);
  
    // Auto-clamp: if user is past the end, go back one page.
    if (page > 1 && items.length === 0) {
      redirect(`/u/${username}?page=${page - 1}`);
    }
  
    return <RepoList username={username} repos={items} page={page} hasNext={hasNext} />;
  }
