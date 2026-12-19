import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ArchitecturalFrameProps {
  children: ReactNode;
  className?: string;
}

export default function ArchitecturalFrame({
  children,
  className,
}: ArchitecturalFrameProps) {
  return (
    <div
      className={cn(
        "blueprint-frame",
        className
      )}
    >
      {children}
    </div>
  );
}