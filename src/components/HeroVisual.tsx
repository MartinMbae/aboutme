export function HeroVisual() {
  return (
    <svg
      className="hero-visual h-full w-full"
      viewBox="0 0 960 720"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="plane" x1="80" y1="40" x2="900" y2="680" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0f6e78" stopOpacity="0.22" />
          <stop offset="0.55" stopColor="#c45c26" stopOpacity="0.18" />
          <stop offset="1" stopColor="#0b1c24" stopOpacity="0.12" />
        </linearGradient>
        <radialGradient id="nodeGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(480 360) rotate(90) scale(280 280)">
          <stop stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="960" height="720" fill="url(#plane)" />
      <circle cx="480" cy="360" r="280" fill="url(#nodeGlow)" />

      <path
        className="flow-path"
        d="M120 520 C220 420, 280 300, 380 280 C500 255, 560 360, 680 340 C780 324, 820 220, 880 180"
        stroke="#0f6e78"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        className="flow-path"
        d="M90 220 C210 250, 260 390, 390 420 C520 450, 600 330, 720 360 C820 385, 860 470, 910 510"
        stroke="#c45c26"
        strokeWidth="2.5"
        strokeLinecap="round"
        style={{ animationDelay: "0.35s" }}
      />
      <path
        className="flow-path"
        d="M160 120 C280 180, 340 240, 420 300 C500 360, 560 500, 700 540 C780 562, 840 580, 900 600"
        stroke="#0b1c24"
        strokeWidth="1.75"
        strokeOpacity="0.55"
        strokeLinecap="round"
        style={{ animationDelay: "0.7s" }}
      />

      {[
        [120, 520],
        [380, 280],
        [680, 340],
        [880, 180],
        [90, 220],
        [390, 420],
        [720, 360],
        [910, 510],
        [420, 300],
        [700, 540],
      ].map(([cx, cy], index) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={index % 3 === 0 ? 8 : 5.5} fill="#0b1c24" fillOpacity="0.85" />
          <circle cx={cx} cy={cy} r={index % 3 === 0 ? 16 : 11} stroke="#0b1c24" strokeOpacity="0.18" />
        </g>
      ))}

    </svg>
  );
}
