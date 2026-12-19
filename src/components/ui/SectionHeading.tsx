import SectionLabel from "./SectionLabel";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number?: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export default function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <SectionLabel number={number}>
        {eyebrow}
      </SectionLabel>

      <h2 className="architectural-heading mt-5">
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-xl text-sm leading-7 text-[#b0b0b0] md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}