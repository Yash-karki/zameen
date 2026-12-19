import Link from "next/link";

interface LogoProps {
  onClick?: () => void;
}

export default function Logo({ onClick }: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="ZAMEEN homepage"
      className="inline-flex shrink-0 flex-col"
    >
      <span
        className="text-[28px] font-semibold leading-none tracking-[0.16em] sm:text-[34px]"
        style={{
          fontFamily: "var(--font-cinzel), Georgia, serif",
        }}
      >
        ZAMEEN
      </span>

      <span className="mt-2 text-[8px] font-semibold uppercase tracking-[0.27em] sm:text-[10px]">
        Real Estate &amp; Property
      </span>
    </Link>
  );
}