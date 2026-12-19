import DrawSVG from "@/components/animations/DrawSVG";

interface SectionConnectorProps {
  reverse?: boolean;
}

export default function SectionConnector({
  reverse = false,
}: SectionConnectorProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14"
    >
      <DrawSVG
        start="top 95%"
        end="bottom 65%"
      >
        <svg
          viewBox="0 0 1200 70"
          className="w-full text-white/35"
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            transform={
              reverse
                ? "translate(1200 0) scale(-1 1)"
                : undefined
            }
          >
            <path d="M0 0 V20 H400 L450 50 H1200 V70" />

            <path d="M400 15 V25" />

            <path d="M445 50 H455" />
          </g>
        </svg>
      </DrawSVG>
    </div>
  );
}