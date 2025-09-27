import { SearchBarSkel } from "./components/Skeletons";

export default function Loading() {
  return (
    <>
      <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>GitHub Finder (Next.js Pro)</h1>
      <p style={{ marginTop: 6, color: "#94a3b8" }}>Type a username and press Enter.</p>
      <SearchBarSkel />
    </>
  );
}
