"use client";

import { useRef } from "react";
import type { ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
}

export default function ImageReveal({
  children,
  className,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      gsap.fromTo(
        ref.current,
        {
          clipPath: "inset(0 100% 0 0)",
        },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    },
    {
      scope: ref,
    }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}