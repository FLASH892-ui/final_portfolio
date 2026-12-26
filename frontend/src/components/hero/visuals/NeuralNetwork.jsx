export default function NeuralNetwork() {
  return (
    <div className="neural-network" aria-hidden="true">
      <svg
        viewBox="0 0 600 600"
        className="neural-network__svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="neuralCore">
            <stop offset="0%" stopColor="#E9FFB0" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#A3E635" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#A3E635" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="neuralPath" x1="100" y1="100" x2="500" y2="500">
            <stop stopColor="#C084FC" />
            <stop offset="0.5" stopColor="#A78BFA" />
            <stop offset="1" stopColor="#A3E635" />
          </linearGradient>

          <filter id="neuralGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Central atmosphere */}
        <circle cx="300" cy="300" r="190" fill="url(#neuralCore)" />

        {/* Neural branches */}
        <g
          stroke="url(#neuralPath)"
          strokeWidth="2"
          strokeLinecap="round"
          filter="url(#neuralGlow)"
        >
          <path d="M300 300 C240 250 220 180 130 130" />
          <path d="M300 300 C360 250 380 180 470 120" />
          <path d="M300 300 C230 350 180 400 100 470" />
          <path d="M300 300 C380 350 430 410 510 470" />
          <path d="M300 300 C290 220 310 150 300 70" />
          <path d="M300 300 C310 390 280 450 300 540" />

          {/* Secondary branches */}
          <path d="M130 130 C90 100 80 80 65 55" />
          <path d="M130 130 C180 110 190 80 210 55" />
          <path d="M470 120 C510 90 520 70 545 50" />
          <path d="M470 120 C430 90 420 65 400 45" />
          <path d="M100 470 C70 500 55 520 40 550" />
          <path d="M510 470 C540 500 555 520 570 550" />
        </g>

        {/* Fine neural connections */}
        <g stroke="#C4B5FD" strokeOpacity="0.35" strokeWidth="1.2">
          <path d="M130 130 L210 55" />
          <path d="M470 120 L400 45" />
          <path d="M100 470 L190 420" />
          <path d="M510 470 L420 410" />
          <path d="M300 70 L210 55" />
          <path d="M300 540 L390 520" />
        </g>

        {/* Central neuron */}
        <circle cx="300" cy="300" r="95" stroke="#A78BFA" strokeOpacity="0.45" />
        <circle cx="300" cy="300" r="70" fill="#21143B" stroke="#C084FC" strokeWidth="2" />
        <circle cx="300" cy="300" r="42" fill="#38215B" />
        <circle cx="300" cy="300" r="105" fill="url(#neuralCore)" opacity="0.45" />

        {/* Central intelligence symbol */}
        <g
          stroke="#ECFCCB"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#neuralGlow)"
        >
          <path d="M280 290 L300 275 L320 290" />
          <path d="M280 310 L300 325 L320 310" />
          <path d="M300 275 V325" />
        </g>

        {/* Neurons */}
        <g filter="url(#neuralGlow)">
          <circle cx="130" cy="130" r="7" fill="#C084FC" />
          <circle cx="470" cy="120" r="7" fill="#A3E635" />
          <circle cx="100" cy="470" r="7" fill="#A78BFA" />
          <circle cx="510" cy="470" r="7" fill="#A3E635" />
          <circle cx="300" cy="70" r="6" fill="#C084FC" />
          <circle cx="300" cy="540" r="6" fill="#A3E635" />
          <circle cx="300" cy="300" r="8" fill="#ECFCCB" />
        </g>

        {/* Small peripheral neurons */}
        <g fill="#C4B5FD">
          <circle cx="65" cy="55" r="3" />
          <circle cx="210" cy="55" r="4" />
          <circle cx="545" cy="50" r="3" />
          <circle cx="400" cy="45" r="4" />
          <circle cx="40" cy="550" r="3" />
          <circle cx="570" cy="550" r="3" />
        </g>
      </svg>
    </div>
  );
}