import Link from "next/link";
import SearchBar from "./components/SearchBar";

export const metadata = {
  title: "GitHub Finder (Next.js Pro)",
  description: "Search GitHub users with server rendering & caching."
};

export default function Home() {
  return (
    <>
      <h1 style={{ margin:0, fontSize:28, fontWeight:700 }}>GitHub Finder (Next.js Pro)</h1>
      <p style={{ marginTop:6, color:"#94a3b8" }}>Type a username and press Enter.</p>
      <SearchBar />
      <p style={{ marginTop:14, color:"#94a3b8" }}>
        Try: <Link href="/u/torvalds"><code>torvalds</code></Link>,{" "}
        <Link href="/u/gaearon"><code>gaearon</code></Link>,{" "}
        <Link href="/u/yyx990803"><code>yyx990803</code></Link>
      </p>
    </>
  );
}