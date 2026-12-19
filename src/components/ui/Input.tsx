import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export default function Input({
  label,
  className,
  ...props
}: InputProps) {
  return (
    <label className="block">
      {label && (
        <span className="mb-2 block text-xs text-[#b0b0b0]">
          {label}
        </span>
      )}

      <input
        className={cn("form-field", className)}
        {...props}
      />
    </label>
  );
}