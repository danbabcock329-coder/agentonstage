import { gelHex } from "@/lib/visual";
import type { ReactNode } from "react";

function Frame({ accent, children }: { accent: string; children: ReactNode }) {
  return (
    <svg className="cat-art" viewBox="0 0 360 188" aria-hidden="true" focusable="false">
      <rect width="360" height="188" fill="#10151f" />
      <rect x="0.5" y="0.5" width="359" height="187" fill="none" stroke="rgba(246,243,236,0.12)" />
      <rect width="360" height="3" fill={accent} />
      {children}
    </svg>
  );
}

function ShowControl({ accent }: { accent: string }) {
  return (
    <Frame accent={accent}>
      <path d="M28 104h304" stroke="rgba(246,243,236,0.2)" strokeWidth="2" />
      {[40, 92, 144, 196, 248].map((x, i) => (
        <rect key={x} x={x} y={86} width="40" height="36" rx="6" fill={i === 2 ? accent : "#1b2333"} stroke="rgba(246,243,236,0.16)" />
      ))}
      <path d="M168 78v52" stroke={accent} strokeWidth="2" />
      <path d="M162 78h12l-6 8z" fill={accent} />
      <rect x="292" y="78" width="40" height="40" rx="8" fill="#3ddc84" />
      <text x="312" y="103" textAnchor="middle" fontSize="13" fontFamily="ui-monospace,monospace" fill="#052111" fontWeight="700">GO</text>
    </Frame>
  );
}

function LedVideo({ accent }: { accent: string }) {
  const cells = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 8; col++) {
      const on = (row + col) % 3 === 0 || (row === 1 && col > 2 && col < 6);
      cells.push(
        <rect
          key={`${col}-${row}`}
          x={28 + col * 39}
          y={28 + row * 36}
          width="32"
          height="28"
          rx="3"
          fill={on ? accent : "#1b2333"}
          opacity={on ? 0.85 : 1}
        />,
      );
    }
  }
  return (
    <Frame accent={accent}>
      {cells}
    </Frame>
  );
}

function Audio({ accent }: { accent: string }) {
  const levels = [70, 48, 90, 36, 78, 54, 100, 42];
  return (
    <Frame accent={accent}>
      {levels.map((h, i) => {
        const x = 36 + i * 40;
        return (
          <g key={x}>
            <rect x={x} y={36} width="6" height="110" rx="3" fill="#1b2333" />
            <rect x={x - 5} y={36 + (110 - h)} width="16" height="8" rx="2" fill={i === 3 ? accent : "#f6f3ec"} />
          </g>
        );
      })}
    </Frame>
  );
}

function Lighting({ accent }: { accent: string }) {
  return (
    <Frame accent={accent}>
      <path d="M36 42h288" stroke="#c9c2b6" strokeWidth="4" strokeLinecap="round" />
      <path d="M90 42v16M180 42v16M270 42v16" stroke="#c9c2b6" strokeWidth="2" />
      <rect x="74" y="56" width="32" height="16" rx="3" fill="#1b2333" stroke={accent} />
      <rect x="164" y="56" width="32" height="16" rx="3" fill="#1b2333" stroke="#67e3ff" />
      <rect x="254" y="56" width="32" height="16" rx="3" fill="#1b2333" stroke="#ff6b9d" />
      <path d="M78 74 120 150h40L106 74z" fill={accent} opacity="0.35" />
      <path d="M168 74 150 150h70L196 74z" fill="#67e3ff" opacity="0.28" />
      <path d="M258 74 230 150h70L286 74z" fill="#ff6b9d" opacity="0.28" />
      <ellipse cx="190" cy="156" rx="110" ry="12" fill={accent} opacity="0.18" />
    </Frame>
  );
}

function TouchDesigner({ accent }: { accent: string }) {
  return (
    <Frame accent={accent}>
      <path d="M92 62h70M188 96h70M120 78c40 20 40 28 68 36M150 130c20-16 28-20 38-28" stroke={accent} strokeWidth="1.6" fill="none" />
      <g fill="#151c2a" stroke="rgba(246,243,236,0.35)" strokeWidth="1.4">
        <rect x="36" y="44" width="72" height="36" rx="8" />
        <rect x="176" y="78" width="72" height="36" rx="8" />
        <rect x="70" y="122" width="80" height="36" rx="8" />
        <rect x="250" y="120" width="72" height="36" rx="8" />
      </g>
      <circle cx="100" cy="62" r="3" fill={accent} />
      <circle cx="188" cy="96" r="3" fill={accent} />
      <circle cx="142" cy="140" r="3" fill={accent} />
      <circle cx="258" cy="138" r="3" fill="#67e3ff" />
    </Frame>
  );
}

function Ops({ accent }: { accent: string }) {
  const rows = [
    ["09:00", "DOORS"],
    ["09:30", "CHECK"],
    ["10:00", "CUE 1"],
    ["10:12", "HOLD"],
  ];
  return (
    <Frame accent={accent}>
      {rows.map(([time, label], i) => (
        <g key={time}>
          <rect x="28" y={32 + i * 36} width="304" height="30" rx="7" fill={i === 2 ? "#1a2434" : "#151b28"} stroke={i === 2 ? accent : "transparent"} />
          <text x="44" y={52 + i * 36} fill={accent} fontSize="13" fontFamily="ui-monospace,monospace">{time}</text>
          <text x="120" y={52 + i * 36} fill="#f6f3ec" fontSize="13" fontFamily="ui-sans-serif,system-ui,sans-serif">{label}</text>
        </g>
      ))}
    </Frame>
  );
}

export default function CategoryArt({ category }: { category: string }) {
  const accent = gelHex(category);
  switch (category) {
    case "LED/Video": return <LedVideo accent={accent} />;
    case "Audio": return <Audio accent={accent} />;
    case "Lighting": return <Lighting accent={accent} />;
    case "TouchDesigner": return <TouchDesigner accent={accent} />;
    case "Production Ops": return <Ops accent={accent} />;
    default: return <ShowControl accent={accent} />;
  }
}
