"use client";

import { useRef, useState } from "react";

import HouseBlueprint from "@/components/architectural/HouseBlueprint";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const stages = [
  {
    id: "foundation",
    label: "Foundation",
    duration: 1.4,
  },
  {
    id: "ground",
    label: "Ground Floor",
    duration: 1.6,
  },
  {
    id: "slab",
    label: "Structural Slab",
    duration: 0.8,
  },
  {
    id: "upper",
    label: "First Floor",
    duration: 1.5,
  },
  {
    id: "roof",
    label: "Roof Structure",
    duration: 1.2,
  },
  {
    id: "openings",
    label: "Windows & Doors",
    duration: 1.8,
  },
  {
    id: "details",
    label: "Architectural Details",
    duration: 1.4,
  },
  {
    id: "measurements",
    label: "Final Measurements",
    duration: 0.8,
  },
];

export default function HeroAnimation() {
  const animationRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);

  const [activeStage, setActiveStage] = useState("Ready to Build");

  useGSAP(
    () => {
      const root = animationRef.current;

      if (!root) return;

      const hero = root.closest<HTMLElement>("[data-hero]");

      if (!hero) return;

      const canvas = root.querySelector<HTMLElement>("[data-blueprint-canvas]");

      const placeholder = root.querySelector<HTMLElement>(
        "[data-blueprint-placeholder]",
      );

      const stageGroups = root.querySelectorAll<SVGGElement>("[data-stage]");

      if (!canvas || !placeholder) return;

      const media = gsap.matchMedia();

      media.add(
        {
          desktop: "(min-width: 1024px) and (min-height: 720px)",

          compact: "(max-width: 1023px), (max-height: 719px)",

          reducedMotion: "(prefers-reduced-motion: reduce)",
        },

        (context) => {
          const conditions = context.conditions;

          if (!conditions) return;

          /*
           * Mobile, short desktop screens
           * and reduced-motion accessibility.
           */

          if (conditions.compact || conditions.reducedMotion) {
            gsap.set(stageGroups, {
              autoAlpha: 1,
            });

            gsap.set(placeholder, {
              autoAlpha: 0,
            });

            setProgress(100);
            setActiveStage("Structure Complete");

            return;
          }

          /*
           * Reset animation state.
           */

          setProgress(0);
          setActiveStage("Ready to Build");

          gsap.set(stageGroups, {
            autoAlpha: 0,
          });

          gsap.set(placeholder, {
            autoAlpha: 1,
          });

          /*
           * Main construction timeline.
           */

          const timeline = gsap.timeline({
            paused: true,

            defaults: {
              ease: "none",
            },

            onUpdate: function () {
              const rawProgress = this.progress();

              const percentage =
                rawProgress >= 1 ? 100 : Math.floor(rawProgress * 100);

              setProgress(percentage);

              if (rawProgress <= 0) {
                setActiveStage("Ready to Build");
                return;
              }

              if (rawProgress >= 1) {
                setActiveStage("Structure Complete");
                return;
              }

              const currentTime = this.time();

              let currentStage = "Initializing";

              for (const stage of stages) {
                const labelTime = this.labels[stage.id];

                if (labelTime !== undefined && currentTime >= labelTime) {
                  currentStage = stage.label;
                }
              }

              setActiveStage(currentStage);
            },
          });

          /*
           * Fade out the initial placeholder
           * before drawing the foundation.
           */

          timeline.to(placeholder, {
            autoAlpha: 0,
            duration: 0.35,
            ease: "power1.out",
          });

          /*
           * Build the house stage by stage.
           */

          stages.forEach((stage) => {
            const group = root.querySelector<SVGGElement>(
              `[data-stage="${stage.id}"]`,
            );

            if (!group) return;

            timeline.addLabel(stage.id);

            /*
             * Measurement labels, crosshairs
             * and dimension lines appear together.
             */

            if (stage.id === "measurements") {
              timeline.to(group, {
                autoAlpha: 1,
                duration: stage.duration,
                ease: "power1.out",
              });

              return;
            }

            const elements = group.querySelectorAll<SVGGeometryElement>(
              "path, line, polyline, polygon, rect, circle, ellipse",
            );

            const drawable: SVGGeometryElement[] = [];

            const fadeElements: SVGGeometryElement[] = [];

            elements.forEach((element) => {
              const length = element.getTotalLength();

              const existingDash = element.getAttribute("stroke-dasharray");

              /*
               * Preserve original dashed lines.
               * Do not animate their dash lengths.
               */

              if (length <= 0 || (existingDash && existingDash !== "none")) {
                gsap.set(element, {
                  visibility: "hidden",
                });

                fadeElements.push(element);

                return;
              }

              /*
               * Hide every drawable path
               * until its individual animation starts.
               */

              gsap.set(element, {
                strokeDasharray: `${length} ${length}`,
                strokeDashoffset: length,
                strokeLinecap: "butt",
                visibility: "hidden",
              });

              drawable.push(element);
            });

            /*
             * Reveal only the current group.
             */

            timeline.set(group, {
              autoAlpha: 1,
            });

            /*
             * Give every stage its own duration.
             * Longer groups do not dominate
             * the entire scroll animation.
             */

            const lineDuration = stage.duration / Math.max(drawable.length, 1);

            drawable.forEach((element) => {
              timeline.set(element, {
                visibility: "visible",
              });

              timeline.to(element, {
                strokeDashoffset: 0,
                duration: lineDuration,
                ease: "none",
              });
            });

            /*
             * Reveal decorative construction lines
             * without replacing their original dashes.
             */

            if (fadeElements.length) {
              timeline.set(fadeElements, {
                visibility: "visible",
              });
            }
          });

          /*
           * Attach the completed timeline
           * to the outer hero scroll area.
           */

          const pinnedSection = hero.querySelector<HTMLElement>(
            ".zameen-hero-sticky",
          );

          if (!pinnedSection) return;

          const trigger = ScrollTrigger.create({
            animation: timeline,

            trigger: hero,

            pin: pinnedSection,

            pinSpacing: true,

            start: () => {
              const navbarHeight =
                parseFloat(
                  getComputedStyle(document.documentElement).getPropertyValue(
                    "--navbar-height",
                  ),
                ) || 88;

              return `top top+=${navbarHeight}`;
            },

            end: () => `+=${Math.max(window.innerHeight*1.5, 2400)}`,

            scrub: true,

            anticipatePin: 1,

            invalidateOnRefresh: true,

            refreshPriority: 30,

            markers: false,
          });

          return () => {
            trigger.kill();
            timeline.kill();
          };
        },
      );

      return () => {
        media.revert();
      };
    },

    {
      scope: animationRef,
    },
  );

  return (
    <div
      ref={animationRef}
      className="zameen-hero-animation relative w-full min-w-0"
    >
      {/* Drawing header */}

      <div className="mb-4 flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-widest text-white/40 sm:text-[10px]">
        <span>Drawing No. 001</span>

        <span>Perspective / 01</span>
      </div>

      {/* Main blueprint canvas */}

      <div data-blueprint-canvas className="zameen-blueprint-canvas relative">
        {/* Existing house geometry */}

        <HouseBlueprint />

        {/* Clean initial placeholder */}

        <div
          data-blueprint-placeholder
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
          aria-hidden="true"
        >
          {/* Minimal architectural crosshair */}

          <div className="relative mb-7 h-12 w-12">
            <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-white/25" />

            <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-white/25" />

            <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white/25" />

            <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white/25" />

            <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 bg-white/40" />

            <span className="absolute left-1/2 top-1/2 h-4 w-px -translate-y-1/2 bg-white/40" />
          </div>

          {/* Initial text */}

          <span className="text-center font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">
            Architectural Study / 001
          </span>

          <span className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
            Scroll to Build
          </span>

          {/* Scroll arrow */}

          <svg
            width="16"
            height="30"
            viewBox="0 0 16 30"
            fill="none"
            className="scroll-indicator mt-6 text-white/35"
          >
            <path
              d="M8 0V27M2 21L8 27L14 21"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>

      {/* Construction progress */}

      <div className="mt-4 border-t border-white/15 pt-5">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">
            {activeStage}
          </span>

          <span className="font-mono text-sm tabular-nums text-white">
            {String(progress).padStart(2, "0")}%
          </span>
        </div>

        {/* Progress bar */}

        <div
          className="mt-4 h-px w-full overflow-hidden bg-white/15"
          role="progressbar"
          aria-label="House drawing progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <div
            className="h-full bg-white"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
