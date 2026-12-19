"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface CounterProps {
  value: number;
  suffix?: string;
  className?: string;
}

export default function Counter({
  value,
  suffix = "",
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      const counter = { value: 0 };

      gsap.to(counter, {
        value,
        duration: 1.8,
        ease: "power2.out",
        onUpdate: () => {
          if (ref.current) {
            ref.current.textContent =
              Math.round(counter.value).toLocaleString(
                "en-IN"
              ) + suffix;
          }
        },
        scrollTrigger: {
          trigger: ref.current,
          start: "top 90%",
          once: true,
        },
      });
    },
    {
      scope: ref,
      dependencies: [value, suffix],
      revertOnUpdate: true,
    }
  );

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}