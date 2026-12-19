import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedBorderProps {
  children: ReactNode;
  className?: string;
}

export default function AnimatedBorder({
  children,
  className,
}: AnimatedBorderProps) {
  return (
    <div
      className={cn(
        "group relative border border-white/10",
        className
      )}
    >
      <span className="pointer-events-none absolute left-0 top-0 z-10 h-px w-0 bg-white transition-all duration-500 group-hover:w-full" />

      <span className="pointer-events-none absolute bottom-0 right-0 z-10 h-px w-0 bg-white transition-all duration-500 group-hover:w-full" />

      <span className="pointer-events-none absolute left-0 top-0 z-10 h-0 w-px bg-white transition-all duration-500 group-hover:h-full" />

      <span className="pointer-events-none absolute bottom-0 right-0 z-10 h-0 w-px bg-white transition-all duration-500 group-hover:h-full" />

      {children}
    </div>
  );
}