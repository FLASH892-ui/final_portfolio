export default function CreativeComposition() {
  return (
    <div className="creative-composition" aria-hidden="true">
      <svg
        viewBox="0 0 600 600"
        className="creative-composition__svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="creativeSphere" x1="150" y1="120" x2="450" y2="480">
            <stop stopColor="#F9A8D4" />
            <stop offset="0.45" stopColor="#C026D3" />
            <stop offset="1" stopColor="#6B21A8" />
          </linearGradient>

          <linearGradient id="creativeShape" x1="100" y1="100" x2="500" y2="500">
            <stop stopColor="#FB923C" />
            <stop offset="0.5" stopColor="#E879F9" />
            <stop offset="1" stopColor="#8B5CF6" />
          </linearGradient>

          <radialGradient id="creativeGlow">
            <stop stopColor="#F0ABFC" stopOpacity="0.6" />
            <stop offset="1" stopColor="#C026D3" stopOpacity="0" />
          </radialGradient>

          <filter id="creativeBlur" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="22" />
          </filter>

          <filter id="creativeShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feOffset dy="14" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.35" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Atmospheric glow */}
        <circle cx="310" cy="300" r="220" fill="url(#creativeGlow)" filter="url(#creativeBlur)" />

        {/* Large orbital geometry */}
        <g stroke="#E879F9" strokeOpacity="0.35" strokeWidth="1.5">
          <ellipse cx="300" cy="300" rx="230" ry="105" transform="rotate(-32 300 300)" />
          <ellipse cx="300" cy="300" rx="230" ry="105" transform="rotate(55 300 300)" />
          <circle cx="300" cy="300" r="245" strokeDasharray="3 12" />
        </g>

        {/* Floating geometric form */}
        <g filter="url(#creativeShadow)">
          <path
            d="M300 105 L430 180 L410 340 L280 420 L170 325 L185 180 Z"
            fill="url(#creativeSphere)"
            fillOpacity="0.9"
            stroke="#F0ABFC"
            strokeWidth="2"
          />

          <path
            d="M300 105 L280 420 L170 325 L185 180 Z"
            fill="#581C87"
            fillOpacity="0.45"
          />

          <path
            d="M300 105 L430 180 L280 420"
            stroke="#FCE7F3"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
        </g>

        {/* Orange dimensional accent */}
        <path
          d="M390 280 L490 335 L445 445 L350 395 Z"
          fill="url(#creativeShape)"
          fillOpacity="0.9"
          stroke="#FDBA74"
          strokeWidth="1.5"
        />

        {/* Floating ring */}
        <g transform="rotate(-28 180 180)">
          <ellipse
            cx="180"
            cy="180"
            rx="75"
            ry="24"
            stroke="#FDBA74"
            strokeWidth="8"
            strokeOpacity="0.85"
          />
          <ellipse
            cx="180"
            cy="180"
            rx="75"
            ry="24"
            stroke="#FFF7ED"
            strokeWidth="1"
          />
        </g>

        {/* Floating accent shapes */}
        <path
          d="M115 410 L160 365 L205 410 L160 455 Z"
          fill="#F97316"
          stroke="#FDBA74"
          strokeWidth="2"
        />

        <circle cx="465" cy="145" r="26" fill="#E879F9" stroke="#F5D0FE" strokeWidth="2" />
        <circle cx="465" cy="145" r="7" fill="#FFF7ED" />

        {/* Small decorative details */}
        <g fill="#FDBA74">
          <circle cx="105" cy="250" r="4" />
          <circle cx="490" cy="470" r="5" />
          <circle cx="370" cy="80" r="3" />
          <circle cx="90" cy="485" r="3" />
        </g>

        <g stroke="#F0ABFC" strokeOpacity="0.6" strokeWidth="1.5">
          <path d="M80 100 H125 M80 100 V145" />
          <path d="M520 100 H475 M520 100 V145" />
          <path d="M80 500 H125 M80 500 V455" />
          <path d="M520 500 H475 M520 500 V455" />
        </g>
      </svg>
    </div>
  );
}