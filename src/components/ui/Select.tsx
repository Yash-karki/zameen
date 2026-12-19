import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: {
    label: string;
    value: string;
  }[];
}

export default function Select({
  label,
  options,
  className,
  ...props
}: SelectProps) {
  return (
    <label className="block">
      {label && (
        <span className="mb-2 block text-xs text-[#b0b0b0]">
          {label}
        </span>
      )}

      <select
        className={cn("form-field", className)}
        {...props}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}