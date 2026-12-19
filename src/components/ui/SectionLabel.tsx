import { cn } from "@/lib/utils";

interface SectionLabelProps {
  number?: string;
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({
  number,
  children,
  className,
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "architectural-label flex items-center gap-3",
        className
      )}
    >
      <span className="h-px w-7 bg-white/60" />

      {number && <span>{number} /</span>}

      <span>{children}</span>
    </div>
  );
}