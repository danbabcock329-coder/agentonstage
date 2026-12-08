import { ImageResponse } from "next/og";

type OgProps = { kicker: string; title: string; subtitle: string; foot: string };

export function ogCopy(subtitle: string) {
  const clean = subtitle.replace(/\s+/g, " ").trim();
  return clean.length > 150 ? `${clean.slice(0, 147)}…` : clean;
}

export function OgCard({ kicker, title, subtitle, foot }: OgProps) {
  const blurb = ogCopy(subtitle);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", backgroundColor: "#08090e", color: "#f6f3ec", padding: "68px 72px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, color: "#ffd48a" }}>{kicker}</div>
        <div style={{ display: "flex", fontSize: 28, color: "#67e3ff" }}>AgentOnStage</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: title.length > 46 ? 50 : 62, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1 }}>{title}</div>
        {blurb ? <div style={{ display: "flex", fontSize: 28, lineHeight: 1.35, color: "#c9c2b6", marginTop: 22 }}>{blurb}</div> : null}
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>
        <div style={{ width: 72, height: 10, backgroundColor: "#ffb020", display: "flex" }} />
        <div style={{ width: 72, height: 10, backgroundColor: "#ff6b9d", display: "flex", marginLeft: 12 }} />
        <div style={{ width: 72, height: 10, backgroundColor: "#67e3ff", display: "flex", marginLeft: 12 }} />
        <div style={{ display: "flex", marginLeft: 22, fontSize: 24, color: "#c9c2b6" }}>{foot}</div>
      </div>
    </div>
  );
}

export function stageImage(props: OgProps) {
  return new ImageResponse(<OgCard {...props} />, { width: 1200, height: 630 });
}
