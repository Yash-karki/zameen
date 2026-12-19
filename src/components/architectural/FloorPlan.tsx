import DimensionLine from "./DimensionLine";
import Crosshair from "./Crosshair";

export default function FloorPlan() {
  return (
    <svg
      viewBox="0 0 500 420"
      className="blueprint-svg text-white"
      role="img"
      aria-label="Illustrative architectural floor plan"
    >
      <g
        stroke="currentColor"
        fill="none"
        strokeWidth="1"
      >
        {/* Exterior walls */}
        <path d="M65 55 H435 V350 H65 Z" />

        <path d="M72 62 H428 V343 H72 Z" />

        {/* Interior walls */}
        <path d="M65 190 H435" />

        <path d="M65 196 H435" />

        <path d="M250 55 V150" />

        <path d="M256 55 V150" />

        <path d="M220 196 V350" />

        <path d="M226 196 V350" />

        <path d="M325 196 V275 H435" />

        <path d="M331 196 V269 H435" />

        {/* Door openings */}
        <path d="M250 190 V150" />

        <path d="M210 190 A40 40 0 0 1 250 150" />

        <path d="M220 240 H180" />

        <path d="M180 240 A40 40 0 0 1 220 280" />

        {/* Bedroom furniture */}
        <rect x="90" y="80" width="100" height="75" />

        <rect x="96" y="86" width="42" height="20" />

        <rect x="142" y="86" width="42" height="20" />

        <path d="M90 115 H190" />

        <rect x="90" y="162" width="22" height="16" />

        <rect x="168" y="162" width="22" height="16" />

        {/* Living room */}
        <rect x="280" y="78" width="120" height="35" />

        <rect x="365" y="113" width="35" height="45" />

        <rect x="292" y="132" width="55" height="30" />

        {/* Kitchen */}
        <path d="M85 215 H200 V245 H115 V330 H85 Z" />

        <rect x="93" y="260" width="14" height="30" />

        <circle cx="155" cy="230" r="7" />

        <circle cx="178" cy="230" r="7" />

        {/* Dining table */}
        <rect x="248" y="220" width="60" height="80" />

        {Array.from({ length: 3 }, (_, index) => (
          <g key={index}>
            <rect
              x="235"
              y={225 + index * 25}
              width="12"
              height="17"
            />

            <rect
              x="309"
              y={225 + index * 25}
              width="12"
              height="17"
            />
          </g>
        ))}

        {/* Bathroom */}
        <rect x="345" y="210" width="65" height="35" />

        <rect x="345" y="290" width="25" height="35" />

        <circle cx="400" cy="310" r="15" />

        {/* Windows */}
        <path d="M100 55 H200 M100 58 H200" />

        <path d="M290 55 H390 M290 58 H390" />

        <path d="M65 220 V320 M68 220 V320" />

        <path d="M435 80 V165 M432 80 V165" />
      </g>

      <g
        fill="#aaa"
        fontSize="9"
        fontFamily="monospace"
        textAnchor="middle"
      >
        <text x="155" y="175">BEDROOM</text>

        <text x="345" y="180">LIVING</text>

        <text x="155" y="320">KITCHEN</text>

        <text x="278" y="330">DINING</text>

        <text x="380" y="260">BATH</text>
      </g>

      <DimensionLine
        x1={65}
        y1={32}
        x2={435}
        y2={32}
        label="15.20 M"
      />

      <DimensionLine
        x1={40}
        y1={350}
        x2={40}
        y2={55}
        label="12.40 M"
      />

      <Crosshair x={65} y={55} />
      <Crosshair x={435} y={350} />

      <text
        x="65"
        y="385"
        className="blueprint-measurement"
      >
        FLOOR PLAN / STUDY 002
      </text>

      <text
        x="355"
        y="385"
        className="blueprint-measurement"
      >
        SCALE 1:100
      </text>
    </svg>
  );
}