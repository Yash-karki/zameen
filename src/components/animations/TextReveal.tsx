"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

interface TextRevealProps {
  text: string;
  className?: string;
}

export default function TextReveal({
  text,
  className,
}: TextRevealProps) {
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

      const words =
        ref.current?.querySelectorAll("[data-word]");

      if (!words?.length) return;

      gsap.from(words, {
        yPercent: 110,
        opacity: 0,
        stagger: 0.06,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 90%",
          once: true,
        },
      });
    },
    {
      scope: ref,
    }
  );

  return (
    <span
      ref={ref}
      className={className}
      aria-label={text}
    >
      {text.split(" ").map((word, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom"
        >
          <span
            data-word
            className="inline-block"
          >
            {word}
          </span>

          {"\u00A0"}
        </span>
      ))}
    </span>
  );
}