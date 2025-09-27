export function AvatarSkel({ size = 88 }: { size?: number }) {
    return <div className="skel" style={{ width: size, height: size, borderRadius: 12 }} />;
  }
  export function LineSkel({ w = "100%", h = 14, r = 6 }: { w?: number | string; h?: number; r?: number }) {
    return <div className="skel" style={{ width: w, height: h, borderRadius: r }} />;
  }
  export function BadgeSkel({ w = 70 }: { w?: number }) {
    return <div className="skel" style={{ width: w, height: 24, borderRadius: 999 }} />;
  }
  export function BtnSkel({ w = 90 }: { w?: number }) {
    return <div className="skel" style={{ width: w, height: 36, borderRadius: 10 }} />;
  }
  
  export function UserCardSkel() {
    return (
      <article style={{ display: "flex", gap: 14, background: "#111827", border: "1px solid #1f2937", borderRadius: 12, padding: 16 }}>
        <AvatarSkel />
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
            <div style={{ flex: 1 }}>
              <LineSkel w={180} h={18} />
              <div style={{ marginTop: 8 }}><LineSkel w={120} h={12} /></div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <BadgeSkel /><BadgeSkel /><BadgeSkel />
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            <LineSkel w="90%" />
            <div style={{ height: 6 }} />
            <LineSkel w="75%" />
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
            <LineSkel w={90} h={18} r={999} />
            <LineSkel w={120} h={18} r={999} />
            <LineSkel w={160} h={18} r={999} />
          </div>
        </div>
      </article>
    );
  }
  
  export function RepoCardSkel() {
    return (
      <div style={{ background: "#111827", border: "1px solid #1f2937", borderRadius: 12, padding: 16 }}>
        <LineSkel w="60%" h={16} />
        <div style={{ height: 8 }} />
        <LineSkel w="90%" />
        <div style={{ height: 8 }} />
        <div style={{ display: "flex", gap: 8 }}>
          <BadgeSkel w={60} />
          <BadgeSkel w={80} />
        </div>
      </div>
    );
  }
  
  export function RepoSkeletonGrid({ count = 6 }: { count?: number }) {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12, marginTop: 16 }}>
        {Array.from({ length: count }).map((_, i) => <RepoCardSkel key={i} />)}
      </div>
    );
  }
  
  export function SearchBarSkel() {
    return (
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 16 }}>
        <div className="skel" style={{ flex: 1, height: 44, borderRadius: 10 }} />
        <BtnSkel w={110} />
      </div>
    );
  }
  
  export function ProfilePageSkel() {
    return (
      <>
        <LineSkel w={220} h={22} />
        <div style={{ height: 6 }} />
        <LineSkel w={260} h={12} />
        <div style={{ height: 16 }} />
        <UserCardSkel />
        <div style={{ height: 16 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <LineSkel w={120} h={18} />
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <BtnSkel w={70} />
            <LineSkel w={80} h={24} r={999} />
            <BtnSkel w={70} />
          </div>
        </div>
        <RepoSkeletonGrid />
      </>
    );
  }
  
  export function ReadmeSkel() {
    return (
      <div className="skel" style={{ height: 200, borderRadius: 12 }} />
    );
  }
  