import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export default function Textarea({
  label,
  className,
  ...props
}: TextareaProps) {
  return (
    <label className="block">
      {label && (
        <span className="mb-2 block text-xs text-[#b0b0b0]">
          {label}
        </span>
      )}

      <textarea
        className={cn(
          "form-field min-h-32 resize-y",
          className
        )}
        {...props}
      />
    </label>
  );
}