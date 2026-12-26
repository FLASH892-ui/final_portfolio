export default function WorkflowSystem() {
  return (
    <div className="workflow-system" aria-hidden="true">
      <svg
        viewBox="0 0 600 600"
        className="workflow-system__svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="workflowLine" x1="100" y1="100" x2="500" y2="500">
            <stop stopColor="#FDE68A" />
            <stop offset="0.5" stopColor="#F59E0B" />
            <stop offset="1" stopColor="#D97706" />
          </linearGradient>

          <filter id="workflowGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background structural grid */}
        <g stroke="#FBBF24" strokeOpacity="0.1" strokeWidth="1">
          <path d="M100 100 H500 V500 H100 Z" />
          <path d="M200 100 V500 M300 100 V500 M400 100 V500" />
          <path d="M100 200 H500 M100 300 H500 M100 400 H500" />
        </g>

        {/* Main workflow connections */}
        <g
          stroke="url(#workflowLine)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#workflowGlow)"
        >
          <path d="M150 170 H300 V300 H450" />
          <path d="M300 300 V450 H450" />
          <path d="M300 300 H150 V450" />
          <path d="M300 170 V100" />
        </g>

        {/* Process nodes */}
        <g stroke="#FBBF24" strokeWidth="2">
          <rect x="105" y="125" width="90" height="90" rx="12" fill="#241B0D" />
          <rect x="255" y="255" width="90" height="90" rx="12" fill="#38250B" />
          <rect x="405" y="125" width="90" height="90" rx="12" fill="#241B0D" />
          <rect x="105" y="405" width="90" height="90" rx="12" fill="#241B0D" />
          <rect x="405" y="405" width="90" height="90" rx="12" fill="#241B0D" />
        </g>

        {/* Process symbols */}
        <g
          stroke="#FDE68A"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Input */}
          <path d="M135 155 H165 M150 140 V170" />

          {/* Central decision */}
          <path d="M300 275 L325 300 L300 325 L275 300 Z" />

          {/* Output */}
          <path d="M435 155 H465 M435 175 H465" />

          {/* Branch */}
          <path d="M135 435 H165 M135 455 H165" />

          {/* Completion */}
          <path d="M430 450 L445 465 L475 435" />
        </g>

        {/* Numbered stage markers */}
        <g fill="#FDE68A" fontSize="13" fontWeight="700" textAnchor="middle">
          <text x="150" y="115">01</text>
          <text x="300" y="245">02</text>
          <text x="450" y="115">03</text>
          <text x="150" y="395">04</text>
          <text x="450" y="395">05</text>
        </g>

        {/* Connection endpoints */}
        <g fill="#FBBF24" filter="url(#workflowGlow)">
          <circle cx="300" cy="100" r="6" />
          <circle cx="450" cy="300" r="6" />
          <circle cx="150" cy="300" r="6" />
          <circle cx="450" cy="450" r="6" />
        </g>

        {/* Outer framing */}
        <g stroke="#FBBF24" strokeOpacity="0.25" strokeWidth="1.5">
          <path d="M75 75 H125 M75 75 V125" />
          <path d="M525 75 H475 M525 75 V125" />
          <path d="M75 525 H125 M75 525 V475" />
          <path d="M525 525 H475 M525 525 V475" />
        </g>
      </svg>
    </div>
  );
}