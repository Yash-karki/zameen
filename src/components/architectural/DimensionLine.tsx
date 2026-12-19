interface DimensionLineProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
}

export default function DimensionLine({
  x1,
  y1,
  x2,
  y2,
  label,
}: DimensionLineProps) {
  const angle = Math.atan2(y2 - y1, x2 - x1);

  const dx = Math.sin(angle) * 5;
  const dy = Math.cos(angle) * 5;

  const middleX = (x1 + x2) / 2;
  const middleY = (y1 + y2) / 2;

  const rotation = (angle * 180) / Math.PI;

  return (
    <g opacity="0.65">
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
      >
        <path d={`M${x1} ${y1}L${x2} ${y2}`} />

        <path
          d={`M${x1 - dx} ${y1 + dy}L${x1 + dx} ${y1 - dy}`}
        />

        <path
          d={`M${x2 - dx} ${y2 + dy}L${x2 + dx} ${y2 - dy}`}
        />
      </g>

      <text
        x={middleX}
        y={middleY - 7}
        textAnchor="middle"
        transform={`rotate(${rotation} ${middleX} ${middleY})`}
        className="blueprint-measurement"
      >
        {label}
      </text>
    </g>
  );
}