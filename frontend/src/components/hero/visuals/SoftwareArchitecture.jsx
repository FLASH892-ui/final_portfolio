export default function SoftwareArchitecture() {
  return (
    <div className="software-architecture" aria-hidden="true">
      <svg
        viewBox="0 0 600 600"
        className="software-architecture__svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="softwareLine" x1="100" y1="100" x2="500" y2="500">
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#6366F1" />
          </linearGradient>

          <filter id="softwareGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background architecture grid */}
        <g stroke="#38BDF8" strokeOpacity="0.12" strokeWidth="1">
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`v-${i}`} x1={100 + i * 50} y1="80" x2={100 + i * 50} y2="520" />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`h-${i}`} x1="80" y1={100 + i * 50} x2="520" y2={100 + i * 50} />
          ))}
        </g>

        {/* Connection paths */}
        <g
          stroke="url(#softwareLine)"
          strokeWidth="2"
          strokeLinecap="round"
          filter="url(#softwareGlow)"
        >
          <path d="M300 300 L170 170 L100 170" />
          <path d="M300 300 L430 170 L500 170" />
          <path d="M300 300 L170 430 L100 430" />
          <path d="M300 300 L430 430 L500 430" />
          <path d="M300 300 L300 100" />
          <path d="M300 300 L300 500" />
        </g>

        {/* Module nodes */}
        <g stroke="#38BDF8" strokeWidth="2">
          <rect x="65" y="135" width="70" height="70" rx="12" fill="#101D35" />
          <rect x="465" y="135" width="70" height="70" rx="12" fill="#101D35" />
          <rect x="65" y="395" width="70" height="70" rx="12" fill="#101D35" />
          <rect x="465" y="395" width="70" height="70" rx="12" fill="#101D35" />
          <rect x="265" y="65" width="70" height="70" rx="12" fill="#101D35" />
          <rect x="265" y="465" width="70" height="70" rx="12" fill="#101D35" />
        </g>

        {/* Module details */}
        <g stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round">
          <path d="M85 160 H115 M85 172 H108 M85 184 H115" />
          <path d="M485 160 H515 M485 172 H508 M485 184 H515" />
          <path d="M85 420 H115 M85 432 H108 M85 444 H115" />
          <path d="M485 420 H515 M485 432 H508 M485 444 H515" />
          <path d="M285 90 H315 M285 102 H308 M285 114 H315" />
          <path d="M285 490 H315 M285 502 H308 M285 514 H315" />
        </g>

        {/* Central system core */}
        <circle cx="300" cy="300" r="78" fill="#0C1B31" stroke="#38BDF8" strokeWidth="2" />
        <circle cx="300" cy="300" r="62" stroke="#38BDF8" strokeOpacity="0.3" />
        <circle cx="300" cy="300" r="40" fill="#123B5A" filter="url(#softwareGlow)" />

        <g
          stroke="#BAE6FD"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M285 285 L270 300 L285 315" />
          <path d="M315 285 L330 300 L315 315" />
          <path d="M305 280 L295 320" />
        </g>

        {/* Connection endpoints */}
        <g fill="#7DD3FC" filter="url(#softwareGlow)">
          <circle cx="100" cy="170" r="5" />
          <circle cx="500" cy="170" r="5" />
          <circle cx="100" cy="430" r="5" />
          <circle cx="500" cy="430" r="5" />
          <circle cx="300" cy="100" r="5" />
          <circle cx="300" cy="500" r="5" />
        </g>
      </svg>
    </div>
  );
}