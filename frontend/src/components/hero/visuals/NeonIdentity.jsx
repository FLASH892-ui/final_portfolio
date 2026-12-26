export default function NeonIdentity() {
  return (
    <div className="neon-identity" aria-hidden="true">
      <svg
        viewBox="0 0 600 600"
        className="neon-identity__svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="coreGlow">
            <stop offset="0%" stopColor="#FFD6B8" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#FF784F" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#FF784F" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="lightTrail" x1="80" y1="100" x2="520" y2="500">
            <stop stopColor="#FFB36B" />
            <stop offset="0.5" stopColor="#FF684F" />
            <stop offset="1" stopColor="#C44C85" />
          </linearGradient>

          <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Central light source */}
        <circle cx="300" cy="300" r="170" fill="url(#coreGlow)" />

        {/* Main flowing paths */}
        <g
          stroke="url(#lightTrail)"
          strokeWidth="2"
          strokeLinecap="round"
          filter="url(#softGlow)"
        >
          <path d="M70 360 C150 110 310 100 530 250" />
          <path d="M90 440 C210 260 350 210 520 390" />
          <path d="M120 180 C250 330 390 440 490 470" />
        </g>

        {/* Fine secondary paths */}
        <g
          stroke="#FFB58D"
          strokeOpacity="0.45"
          strokeWidth="1"
        >
          <path d="M100 270 C190 170 390 150 500 300" />
          <path d="M150 500 C260 390 370 350 470 180" />
          <path d="M190 80 C250 190 360 270 540 290" />
        </g>

        {/* Light nodes */}
        <g filter="url(#softGlow)">
          <circle cx="70" cy="360" r="5" fill="#FFD6B8" />
          <circle cx="530" cy="250" r="6" fill="#FF784F" />
          <circle cx="520" cy="390" r="4" fill="#FFB36B" />
          <circle cx="490" cy="470" r="5" fill="#FF784F" />
          <circle cx="300" cy="300" r="7" fill="#FFF0E5" />
        </g>

        {/* Orbital geometry */}
        <g stroke="#FFB58D" strokeOpacity="0.2">
          <circle cx="300" cy="300" r="215" />
          <circle cx="300" cy="300" r="245" strokeDasharray="3 12" />
        </g>
      </svg>
    </div>
  );
}