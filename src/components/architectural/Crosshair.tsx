interface CrosshairProps {
  x: number;
  y: number;
  size?: number;
}

export default function Crosshair({
  x,
  y,
  size = 6,
}: CrosshairProps) {
  return (
    <g
      stroke="currentColor"
      strokeWidth="0.6"
      opacity="0.5"
    >
      <line
        x1={x - size}
        y1={y}
        x2={x + size}
        y2={y}
      />

      <line
        x1={x}
        y1={y - size}
        x2={x}
        y2={y + size}
      />
    </g>
  );
}