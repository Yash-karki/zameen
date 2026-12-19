import { cn } from "@/lib/utils";

interface BlueprintGridProps {
  className?: string;
}

export default function BlueprintGrid({
  className,
}: BlueprintGridProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "blueprint-grid pointer-events-none absolute inset-0",
        className
      )}
    />
  );
}