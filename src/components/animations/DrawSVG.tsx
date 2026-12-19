"use client";

import { useRef } from "react";
import type { ReactNode } from "react";

import {
  gsap,
  ScrollTrigger,
  useGSAP,
} from "@/lib/gsap";

interface DrawSVGProps {
  children: ReactNode;
  className?: string;
  start?: string;
  end?: string;
  pinSection?: boolean;
  scrollDistance?: number;
}

export default function DrawSVG({
  children,
  className,
  start = "top 85%",
  end = "bottom 40%",
  pinSection = false,
  scrollDistance = 1600,
}: DrawSVGProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = containerRef.current;

      if (!root) return;

      const media = gsap.matchMedia();

      media.add(
        {
          desktop:
            "(min-width: 1024px) and (min-height: 720px)",

          compact:
            "(max-width: 1023px), (max-height: 719px)",

          reducedMotion:
            "(prefers-reduced-motion: reduce)",
        },

        (context) => {
          const conditions = context.conditions;

          if (!conditions) return;

          if (
            conditions.reducedMotion ||
            (pinSection && conditions.compact)
          ) {
            return;
          }

          const paths = Array.from(
            root.querySelectorAll<SVGGeometryElement>(
              "path, line, rect, polyline, polygon, circle, ellipse"
            )
          );

          const labels = Array.from(
            root.querySelectorAll<SVGTextElement>(
              "text"
            )
          );

          if (!paths.length) return;

          const drawable: SVGGeometryElement[] = [];
          const decorative: SVGGeometryElement[] = [];

          paths.forEach((path) => {
            const length = path.getTotalLength();

            const existingDash =
              path.getAttribute("stroke-dasharray");

            if (
              length <= 0 ||
              (existingDash &&
                existingDash !== "none")
            ) {
              gsap.set(path, {
                visibility: "hidden",
              });

              decorative.push(path);
              return;
            }

            gsap.set(path, {
              strokeDasharray: `${length} ${length}`,
              strokeDashoffset: length,
              strokeLinecap: "butt",
              vectorEffect: "none",
              visibility: "hidden",
            });

            drawable.push(path);
          });

          gsap.set(labels, {
            autoAlpha: 0,
          });

          const timeline = gsap.timeline({
            paused: true,
            defaults: {
              ease: "none",
            },
          });

          // Draw each architectural line.
          drawable.forEach((path) => {
            timeline.set(path, {
              visibility: "visible",
            });

            timeline.to(path, {
              strokeDashoffset: 0,
              duration: 0.12,
            });
          });

          // Reveal decorative details.
          if (decorative.length) {
            timeline.set(decorative, {
              visibility: "visible",
            });
          }

          // Reveal room names and measurements.
          if (labels.length) {
            timeline.to(labels, {
              autoAlpha: 1,
              duration: 0.6,
              stagger: 0.04,
            });
          }

          const section =
            root.closest<HTMLElement>(
              "[data-pinned-blueprint]"
            );

          const shouldPin =
            pinSection &&
            conditions.desktop &&
            section !== null &&
            section.offsetHeight <=
              window.innerHeight -
                (parseFloat(
                  getComputedStyle(
                    document.documentElement
                  ).getPropertyValue("--navbar-height")
                ) || 88) +
                2;

          const trigger = ScrollTrigger.create({
            animation: timeline,

            trigger: shouldPin ? section : root,

            pin: shouldPin ? section : false,

            pinSpacing: shouldPin,

            start: shouldPin
              ? () => {
                  const navbarHeight =
                    parseFloat(
                      getComputedStyle(
                        document.documentElement
                      ).getPropertyValue(
                        "--navbar-height"
                      )
                    ) || 88;

                  return `top top+=${navbarHeight}`;
                }
              : start,

            end: shouldPin
              ? () =>
                  `+=${Math.max(
                    scrollDistance,
                    window.innerHeight * 1.8
                  )}`
              : end,

            scrub: true,

            anticipatePin: shouldPin ? 1 : 0,

            invalidateOnRefresh: true,

            refreshPriority: shouldPin ? 20 : 0,

            markers: false,
          });

          return () => {
            trigger.kill();
            timeline.kill();
          };
        }
      );

      return () => media.revert();
    },

    {
      scope: containerRef,
      dependencies: [
        start,
        end,
        pinSection,
        scrollDistance,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={containerRef}
      className={className}
      data-draw-svg
    >
      {children}
    </div>
  );
}