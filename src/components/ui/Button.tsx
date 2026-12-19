import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "ghost";
}

export default function Button({
  children,
  href,
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  const styles = cn(
    "inline-flex min-h-[50px] items-center justify-center gap-3",
    "border px-6 py-3 text-sm font-medium transition-colors duration-300",
    "disabled:opacity-50",
    {
      "border-white bg-white text-[#141414] hover:bg-[#d9d9d9]":
        variant === "primary",

      "border-white/25 bg-transparent text-white hover:border-white hover:bg-white/5":
        variant === "outline",

      "border-transparent bg-transparent text-white hover:bg-white/5":
        variant === "ghost",
    },
    className
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={styles} {...props}>
      {children}
    </button>
  );
}