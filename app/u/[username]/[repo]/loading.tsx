import { LineSkel, ReadmeSkel } from "@/app/components/Skeletons";

export default function LoadingRepo() {
  return (
    <div>
      <LineSkel w={160} h={16} />
      <div style={{ height: 12 }} />
      <LineSkel w={300} h={24} />
      <div style={{ height: 8 }} />
      <LineSkel w={360} h={14} />
      <div className="card" style={{ background:"#111827", border:"1px solid #1f2937", borderRadius:12, padding:16, marginTop:12 }}>
        <h3>README</h3>
        <ReadmeSkel />
      </div>
    </div>
  );
}
