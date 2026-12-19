"use client";

interface MobileMenuProps {
  open: boolean;
  onClick: () => void;
}

export default function MobileMenu({
  open,
  onClick,
}: MobileMenuProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open navigation menu"
      aria-expanded={open}
      aria-controls={open ? "navigation-menu" : undefined}
      className="group flex size-11 flex-col items-center justify-center gap-[6px]"
    >
      <span className="h-px w-7 bg-white transition-all group-hover:w-5" />

      <span className="h-px w-7 bg-white" />

      <span className="h-px w-7 bg-white transition-all group-hover:w-5" />
    </button>
  );
}