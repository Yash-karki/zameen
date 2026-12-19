"use client";

import { useRef } from "react";

import {
  gsap,
  ScrollTrigger,
  useGSAP,
} from "@/lib/gsap";

interface BuildingBlueprintProps {
  floors?: number;
  pinSection?: boolean;
  scrollDistance?: number;
}

export default function BuildingBlueprint({
  floors = 6,
  pinSection = false,
  scrollDistance = 2000,
}: BuildingBlueprintProps) {
  const ref = useRef<SVGSVGElement>(null);

  const totalFloors = Math.max(
    1,
    Math.min(floors, 7)
  );

  useGSAP(
    () => {
      const svg = ref.current;

      if (!svg) return;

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

          /*
           * Keep the complete building visible
           * on mobile and reduced-motion screens.
           */

          if (
            conditions.reducedMotion ||
            (pinSection && conditions.compact)
          ) {
            return;
          }

          const foundation =
            svg.querySelector<SVGGElement>(
              "[data-building-foundation]"
            );

          const floorGroups = Array.from(
            svg.querySelectorAll<SVGGElement>(
              "[data-floor]"
            )
          );

          const label =
            svg.querySelector<SVGTextElement>(
              "[data-building-label]"
            );

          const groups = [
            ...(foundation ? [foundation] : []),
            ...floorGroups,
          ];

          if (!groups.length) return;

          /*
           * Hide all construction groups.
           */

          gsap.set(groups, {
            autoAlpha: 0,
          });

          if (label) {
            gsap.set(label, {
              autoAlpha: 0,
            });
          }

          /*
           * Create construction timeline.
           */

          const timeline = gsap.timeline({
            paused: true,

            defaults: {
              ease: "none",
            },
          });

          groups.forEach((group, groupIndex) => {
            const paths = Array.from(
              group.querySelectorAll<SVGGeometryElement>(
                "path, rect, line, polyline, polygon, circle"
              )
            );

            const drawable: SVGGeometryElement[] = [];

            paths.forEach((path) => {
              const length = path.getTotalLength();

              if (length <= 0) return;

              gsap.set(path, {
                strokeDasharray: `${length} ${length}`,
                strokeDashoffset: length,
                strokeLinecap: "butt",
                vectorEffect: "none",
                visibility: "hidden",
              });

              drawable.push(path);
            });

            /*
             * Reveal foundation or current floor.
             */

            timeline.set(group, {
              autoAlpha: 1,
            });

            /*
             * Allocate animation duration
             * to each construction stage.
             */

            const stageDuration =
              groupIndex === 0 ? 0.8 : 1.2;

            const lineDuration =
              stageDuration /
              Math.max(drawable.length, 1);

            drawable.forEach((path) => {
              timeline.set(path, {
                visibility: "visible",
              });

              timeline.to(path, {
                strokeDashoffset: 0,
                duration: lineDuration,
                ease: "none",
              });
            });
          });

          /*
           * Reveal final architectural label.
           */

          if (label) {
            timeline.to(label, {
              autoAlpha: 1,
              duration: 0.6,
              ease: "power1.out",
            });
          }

          /*
           * Locate the entire services section.
           */

          const section =
            svg.closest<HTMLElement>(
              "[data-pinned-blueprint]"
            );

          const navbarHeight =
            parseFloat(
              getComputedStyle(
                document.documentElement
              ).getPropertyValue("--navbar-height")
            ) || 88;

          const shouldPin =
            pinSection &&
            conditions.desktop &&
            section !== null &&
            section.offsetHeight <=
              window.innerHeight -
                navbarHeight +
                2;

          /*
           * Attach scroll-based construction.
           */

          const trigger = ScrollTrigger.create({
            animation: timeline,

            trigger: shouldPin ? section : svg,

            pin: shouldPin ? section : false,

            pinSpacing: shouldPin,

            start: shouldPin
              ? () => {
                  const currentNavbarHeight =
                    parseFloat(
                      getComputedStyle(
                        document.documentElement
                      ).getPropertyValue(
                        "--navbar-height"
                      )
                    ) || 88;

                  return `top top+=${currentNavbarHeight}`;
                }
              : "top 85%",

            end: shouldPin
              ? () =>
                  `+=${Math.max(
                    scrollDistance,
                    window.innerHeight * 2
                  )}`
              : "bottom 30%",

            scrub: true,

            anticipatePin: shouldPin ? 1 : 0,

            invalidateOnRefresh: true,

            refreshPriority: shouldPin ? 10 : 0,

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
      scope: ref,
      dependencies: [
        totalFloors,
        pinSection,
        scrollDistance,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <svg
      ref={ref}
      viewBox="0 0 440 500"
      className="blueprint-svg zameen-building-blueprint"
      role="img"
      aria-label="Architectural drawing of a multi-storey building"
    >
      <g
        fill="none"
        stroke="white"
        strokeWidth="0.9"
        strokeLinejoin="round"
      >

        {/* ==============================
            FOUNDATION
        ============================== */}

        <g data-building-foundation>

          <path d="M60 450 H275 L390 388 H175 Z" />

          <path d="M60 450 V462 H275 L390 400 V388" />

        </g>

        {/* ==============================
            FLOOR-BY-FLOOR CONSTRUCTION
        ============================== */}

        {Array.from(
          { length: totalFloors },
          (_, index) => (
            <g
              key={index}
              data-floor={index}
              transform={`translate(0 ${-index * 49})`}
            >

              {/* Front elevation */}

              <path d="M80 397 H265 V447 H80 Z" />

              {/* Side elevation */}

              <path d="M265 397 L370 340 V390 L265 447 Z" />

              {/* Floor outline */}

              <path d="M80 397 L185 340 H370" />

              {/* Structural slab */}

              <path d="M73 397 H270 L378 338 H181 Z" />

              <path d="M73 397 V403 H270 L378 344 V338" />

              {/* Front-facing windows */}

              {Array.from(
                { length: 6 },
                (_, windowIndex) => (
                  <g key={windowIndex}>

                    <rect
                      x={89 + windowIndex * 28}
                      y="408"
                      width="22"
                      height="30"
                    />

                    <path
                      d={`M${100 + windowIndex * 28} 408 V438`}
                    />

                  </g>
                )
              )}

              {/* Side-facing windows */}

              {Array.from(
                { length: 4 },
                (_, windowIndex) => (
                  <path
                    key={windowIndex}
                    d={`M${275 + windowIndex * 22}
                        ${405 - windowIndex * 12}
                        l16 -9 v28 l-16 9 Z`}
                  />
                )
              )}

            </g>
          )
        )}

      </g>

      {/* ==============================
          FINAL ARCHITECTURAL LABEL
      ============================== */}

      <text
        data-building-label
        x="60"
        y="488"
        className="blueprint-measurement"
      >
        STRUCTURAL ELEVATION / 003
      </text>

    </svg>
  );
}