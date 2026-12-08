const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IconSprite() {
  return (
    <svg className="sprite-host" aria-hidden="true" focusable="false">
      <defs>
        <symbol id="ico-show-control" viewBox="0 0 24 24">
          <g {...stroke}>
            <path d="M4 7h10M4 12h7M4 17h8" />
            <path d="M16 9.5v5l4-2.5-4-2.5z" />
          </g>
        </symbol>
        <symbol id="ico-led-video" viewBox="0 0 24 24">
          <g {...stroke}>
            <rect x="3.5" y="4.5" width="17" height="12" rx="1.5" />
            <path d="M8 4.5v12M13 4.5v12M3.5 10.5h17" />
            <path d="M9 20h6" />
          </g>
        </symbol>
        <symbol id="ico-audio" viewBox="0 0 24 24">
          <g {...stroke}>
            <path d="M6 19V9M12 19V5M18 19v-7" />
            <path d="M6 8.5a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8zM12 5.5a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8zM18 11.5a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8z" />
          </g>
        </symbol>
        <symbol id="ico-lighting" viewBox="0 0 24 24">
          <g {...stroke}>
            <path d="M8 3.5h8l-1.4 4.2a3.6 3.6 0 0 1-5.2 0L8 3.5z" />
            <path d="M12 11.2V15" />
            <path d="M8.5 20.5h7" />
            <path d="M5.5 8.5 3.5 10.5M18.5 8.5 20.5 10.5" />
          </g>
        </symbol>
        <symbol id="ico-touchdesigner" viewBox="0 0 24 24">
          <g {...stroke}>
            <rect x="3" y="4" width="6" height="5" rx="1" />
            <rect x="15" y="9.5" width="6" height="5" rx="1" />
            <rect x="6" y="16" width="6" height="5" rx="1" />
            <path d="M9 6.5h4.2a2 2 0 0 1 2 2V12M9 18.5h0M12 16v-2.2" />
          </g>
        </symbol>
        <symbol id="ico-production-ops" viewBox="0 0 24 24">
          <g {...stroke}>
            <rect x="6" y="3.5" width="12" height="17" rx="1.5" />
            <path d="M9 3.5h6v2.2H9zM9 10h6M9 13.5h6M9 17h4" />
          </g>
        </symbol>
        <symbol id="ico-osc" viewBox="0 0 24 24">
          <g {...stroke}>
            <circle cx="12" cy="12" r="8" />
            <path d="M4.5 12c1.6-2.4 3.2-2.4 4.8 0s3.2 2.4 4.8 0 3.2-2.4 4.8 0" />
          </g>
        </symbol>
        <symbol id="ico-mcp" viewBox="0 0 24 24">
          <g {...stroke}>
            <rect x="3" y="7" width="7" height="10" rx="1.5" />
            <rect x="14" y="7" width="7" height="10" rx="1.5" />
            <path d="M10 12h4" />
          </g>
        </symbol>
        <symbol id="ico-midi" viewBox="0 0 24 24">
          <g {...stroke}>
            <circle cx="12" cy="12" r="8" />
            <path d="M9 10h.01M12 10h.01M15 10h.01M10.5 14h.01M13.5 14h.01" />
          </g>
        </symbol>
        <symbol id="ico-dmx" viewBox="0 0 24 24">
          <g {...stroke}>
            <path d="M8 4.5h8v6.2a4 4 0 0 1-8 0V4.5z" />
            <path d="M12 14.7V20M9 20h6" />
          </g>
        </symbol>
        <symbol id="ico-net" viewBox="0 0 24 24">
          <g {...stroke}>
            <circle cx="6" cy="7" r="2" />
            <circle cx="18" cy="7" r="2" />
            <circle cx="12" cy="17" r="2" />
            <path d="M8 8.2 10.6 15.2M16 8.2 13.4 15.2M8 7h8" />
          </g>
        </symbol>
        <symbol id="ico-http" viewBox="0 0 24 24">
          <g {...stroke}>
            <path d="M8 7 4 12l4 5M16 7l4 5-4 5M13 6l-2 12" />
          </g>
        </symbol>
        <symbol id="ico-packet" viewBox="0 0 24 24">
          <g {...stroke}>
            <rect x="3.5" y="6" width="17" height="12" rx="2" />
            <path d="M3.5 10h17M8 14h4" />
          </g>
        </symbol>
        <symbol id="ico-signal" viewBox="0 0 24 24">
          <g {...stroke}>
            <path d="M5 15c2-4 4-4 6 0s4 4 6 0" />
            <path d="M12 5v3M12 16v3" />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}

export default function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} aria-hidden="true" focusable="false">
      <use href={`#ico-${name}`} />
    </svg>
  );
}

export function categoryIcon(category: string) {
  switch (category) {
    case "Show Control": return "show-control";
    case "LED/Video": return "led-video";
    case "Audio": return "audio";
    case "Lighting": return "lighting";
    case "TouchDesigner": return "touchdesigner";
    case "Production Ops": return "production-ops";
    default: return "signal";
  }
}

export function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="8" fill="#141924" />
      <path d="M7 6.5h18l-2.2 6.2H9.2L7 6.5z" fill="#ffb020" />
      <path d="M10.2 12.7h11.6L16 25.2 10.2 12.7z" fill="#ffb020" opacity="0.38" />
      <path d="M6 27.2h20" stroke="#67e3ff" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="22.2" y="21.6" width="5" height="5" rx="1.1" fill="#3ddc84" />
    </svg>
  );
}
