export default function HeroStage() {
  return (
    <svg className="stage-svg" viewBox="0 0 640 560" role="img" aria-label="Stylized stage with a lighting truss, colored beams, and a control console">
      <defs>
        <linearGradient id="beam-amber" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb020" stopOpacity="0.05" />
          <stop offset="0.35" stopColor="#ffb020" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffb020" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="beam-cyan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#67e3ff" stopOpacity="0.05" />
          <stop offset="0.4" stopColor="#67e3ff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#67e3ff" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="beam-mag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff6b9d" stopOpacity="0.04" />
          <stop offset="0.45" stopColor="#ff6b9d" stopOpacity="0.48" />
          <stop offset="1" stopColor="#ff6b9d" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="beam-vio" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c4b5ff" stopOpacity="0.04" />
          <stop offset="0.4" stopColor="#c4b5ff" stopOpacity="0.42" />
          <stop offset="1" stopColor="#c4b5ff" stopOpacity="0.03" />
        </linearGradient>
        <radialGradient id="pool" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffb020" stopOpacity="0.35" />
          <stop offset="0.45" stopColor="#67e3ff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#67e3ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#122033" />
          <stop offset="1" stopColor="#0c141f" />
        </linearGradient>
      </defs>

      <rect width="640" height="560" fill="#0c1018" rx="24" />
      <g opacity="0.45" stroke="rgba(246,243,236,0.16)" strokeWidth="1">
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`d${i}`} x1={40 + i * 80} y1="300" x2={320} y2="430" />
        ))}
        <path d="M40 318h560M70 348h500M110 378h420" />
      </g>
      <ellipse cx="320" cy="392" rx="210" ry="28" fill="url(#pool)" />

      <path className="beam beam-a" d="M78 92 200 390h90L150 92z" fill="url(#beam-amber)" />
      <path className="beam beam-b" d="M210 92 250 390h120L280 92z" fill="url(#beam-cyan)" />
      <path className="beam beam-c" d="M360 92 300 390h130L430 92z" fill="url(#beam-mag)" />
      <path className="beam beam-d" d="M500 92 430 390h120L560 92z" fill="url(#beam-vio)" />

      <g>
        <rect x="36" y="48" width="568" height="12" rx="3" fill="#2a313f" />
        {[92, 248, 392, 528].map((x) => (
          <g key={x}>
            <path d={`M${x} 60v18`} stroke="#9aa3b2" strokeWidth="2" />
            <rect x={x - 18} y="76" width="36" height="16" rx="3" fill="#1a2030" stroke="#f6f3ec" strokeOpacity="0.35" />
            <rect x={x - 8} y="88" width="16" height="6" rx="1" fill="#ffb020" />
          </g>
        ))}
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={58 + i * 40} cy="54" r="2" fill="#0c1018" />
        ))}
      </g>

      <g>
        <rect x="48" y="408" width="544" height="132" rx="16" fill="#161b27" stroke="rgba(246,243,236,0.18)" />
        <rect x="68" y="426" width="176" height="96" rx="8" fill="url(#screen)" stroke="rgba(103,227,255,0.35)" />
        <g fontFamily="ui-monospace,monospace" fontSize="11">
          <text x="80" y="448" fill="#8ea0b5">Q10  PRESET</text>
          <text x="80" y="468" fill="#ffcf70">Q12  WASH</text>
          <text x="80" y="488" fill="#8ea0b5">Q14  BUMP</text>
          <text x="80" y="508" fill="#8ea0b5">Q16  BLACK</text>
        </g>
        <rect className="playhead" x="74" y="456" width="4" height="16" rx="1" fill="#ffb020" />

        { [28, 52, 18, 64, 40, 22, 48].map((h, i) => (
          <g key={i}>
            <rect x={268 + i * 28} y="436" width="6" height="72" rx="3" fill="#0e131c" />
            <rect x={263 + i * 28} y={436 + (72 - h)} width="16" height="7" rx="2" fill={i === 3 ? "#ffb020" : "#f6f3ec"} />
          </g>
        ))}
        <rect x="470" y="436" width="8" height="72" rx="3" fill="#0e131c" />
        <rect x="464" y="470" width="20" height="8" rx="2" fill="#3ddc84" />
        <rect x="508" y="448" width="58" height="48" rx="8" fill="#3ddc84" />
        <text x="537" y="478" textAnchor="middle" fontFamily="ui-monospace,monospace" fontSize="16" fontWeight="700" fill="#052111">GO</text>
      </g>
    </svg>
  );
}

export function StackSketch() {
  const nodes = [
    { x: 16, label: "DESK" },
    { x: 228, label: "SWITCH" },
    { x: 440, label: "AUDIO" },
  ];
  return (
    <svg className="stack-sketch" viewBox="0 0 640 120" aria-hidden="true" focusable="false">
      <path className="signal-dash" d="M150 60h70M362 60h70" stroke="#67e3ff" strokeWidth="2" strokeDasharray="6 6" fill="none" />
      {nodes.map((node) => (
        <g key={node.label}>
          <rect x={node.x} y="28" width="150" height="64" rx="12" fill="#141924" stroke="rgba(246,243,236,0.2)" />
          <circle cx={node.x + 28} cy="60" r="8" fill="#ffb020" />
          <text x={node.x + 48} y="65" fill="#f6f3ec" fontFamily="ui-monospace,monospace" fontSize="14">{node.label}</text>
        </g>
      ))}
    </svg>
  );
}

export function BlackoutMark() {
  return (
    <svg className="blackout" viewBox="0 0 160 120" aria-hidden="true" focusable="false">
      <rect width="160" height="120" rx="16" fill="#10151f" />
      <path d="M50 28h60l-8 22H58L50 28z" fill="#2a313f" />
      <path d="M64 50h32L80 96z" fill="#ffb020" opacity="0.12" />
      <circle cx="112" cy="86" r="6" fill="#3a2a16" stroke="#ffb020" />
    </svg>
  );
}
