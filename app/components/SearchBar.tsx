"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function SearchBar() {
  const [v, setV] = useState("");
  const r = useRouter();
  useEffect(() => { /* autofocus handled by browser */ }, []);
  return (
    <form onSubmit={(e) => { 
        e.preventDefault(); 
        const s=v.trim(); 
        if (s) r.push(`/u/${s}`); 
        }}
          className="row" style={{ display:"flex", gap:12, alignItems:"center", marginTop:16 }}>
      <input className="input" placeholder="Search GitHub username…"
             value={v} onChange={(e)=>setV(e.target.value)}
             style={{ width:"100%", padding:"12px 14px", borderRadius:10, border:"1px solid #334155", background:"#0b1220", color:"#e2e8f0" }} />
      <button className="btn" type="submit" disabled={!v.trim()}
              style={{ padding:"10px 14px", borderRadius:10, border:"1px solid #334155", background:"#1f2937", color:"#e2e8f0" }}>
        Search
      </button>
    </form>
  );
}