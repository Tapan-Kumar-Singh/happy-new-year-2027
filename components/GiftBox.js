export default function GiftBox({ open, shake }) {
  return (
    <svg
      className={`gift ${open ? "open" : ""} ${shake ? "shake" : ""}`}
      viewBox="0 0 240 240"
      overflow="visible"
      role="img"
      aria-label="A New Year gift box"
    >
      <defs>
        <linearGradient id="gBody" x1="0" x2="1">
          <stop offset="0" stopColor="#0b0b0a" />
          <stop offset=".5" stopColor="#24221c" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>
        <linearGradient id="gLid" x1="0" x2="1">
          <stop offset="0" stopColor="#1b1a16" />
          <stop offset=".5" stopColor="#37332a" />
          <stop offset="1" stopColor="#11100d" />
        </linearGradient>
        <linearGradient id="gRibbon" x1="0" x2="1">
          <stop offset="0" stopColor="#e8b13a" />
          <stop offset=".5" stopColor="#ffe08a" />
          <stop offset="1" stopColor="#d99a1e" />
        </linearGradient>
        <linearGradient id="gBeam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity=".85" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </linearGradient>
        <clipPath id="gLogoClip"><circle cx="120" cy="172" r="40" /></clipPath>
        <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0ad" />
          <stop offset=".5" stopColor="#d99a1e" />
          <stop offset="1" stopColor="#ffe08a" />
        </linearGradient>
        <radialGradient id="gGlow">
          <stop offset="0" stopColor="#fff6cf" />
          <stop offset=".45" stopColor="#f6c453" stopOpacity=".7" />
          <stop offset="1" stopColor="#f6c453" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="120" cy="228" rx="90" ry="9" fill="#000000" opacity=".35" />

      <g className="beam">
        <polygon points="120,112 -60,-220 300,-220" fill="url(#gBeam)" />
      </g>

      <rect x="42" y="112" width="156" height="110" rx="6" fill="url(#gBody)" stroke="#d4af37" />
      <rect x="46" y="112" width="148" height="10" fill="#121211" />
      <ellipse className="glow" cx="120" cy="114" rx="86" ry="22" fill="url(#gGlow)" />
      <rect x="106" y="122" width="28" height="100" fill="url(#gRibbon)" />

      {/* TS logo medallion on the front of the box */}
      <circle cx="120" cy="172" r="46" fill="url(#gGold)" />
      <circle cx="120" cy="172" r="42" fill="#ffffff" />
      <image href="/stk-coding-icon.png" x="78" y="130" width="84" height="84" clipPath="url(#gLogoClip)" preserveAspectRatio="xMidYMid slice" />
      <circle cx="120" cy="172" r="42" fill="none" stroke="#c98a14" strokeWidth="1" opacity=".6" />

      <g className="lid">
        <rect x="32" y="84" width="176" height="34" rx="7" fill="url(#gLid)" stroke="#d4af37" />
        <rect x="106" y="84" width="28" height="34" fill="url(#gRibbon)" />
        <path d="M120 82 C 62 12, 26 72, 120 82 Z" fill="url(#gRibbon)" stroke="#c98a14" strokeWidth="2" />
        <path d="M120 82 C 178 12, 214 72, 120 82 Z" fill="url(#gRibbon)" stroke="#c98a14" strokeWidth="2" />
        <circle cx="120" cy="82" r="10" fill="#ffd770" stroke="#c98a14" strokeWidth="2" />
      </g>
    </svg>
  );
}
