import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

import FloorPlan from "@/components/architectural/FloorPlan";
import DrawSVG from "@/components/animations/DrawSVG";
import ScrollReveal from "@/components/animations/ScrollReveal";

export default function AboutSection() {
  return (
    <section
      id="about"
      data-pinned-blueprint="floor-plan"
      className="zameen-pinned-section zameen-about-section blueprint-grid section-padding section-divider"
    >
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

        {/* Architectural floor plan */}

        <div className="blueprint-frame zameen-pinned-drawing p-6 md:p-10">

          <div className="mb-5 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-widest text-white/40">

            <span>Drawing No. 002</span>

            <span>Floor Plan</span>

          </div>

          <DrawSVG
            pinSection
            scrollDistance={1600}
          >
            <FloorPlan />
          </DrawSVG>

          <div className="mt-5 border-t border-white/15 pt-4">

            <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
              Architectural Study / 002
            </span>

          </div>

        </div>

        {/* About ZAMEEN content */}

        <ScrollReveal>
          <SectionHeading
            number="05"
            eyebrow="About ZAMEEN"
            title="More than just property."
          />

          <div className="mt-7 space-y-5 text-sm leading-8 text-white/60 md:text-base">

            <p>
              Every remarkable space begins with a
              vision. At ZAMEEN, we believe real estate
              is about more than buildings, locations
              and transactions.
            </p>

            <p>
              It is about discovering places where
              people belong, businesses grow and
              ambitions take shape.
            </p>

            <p>
              Our approach brings together thoughtful
              property selection, clear communication
              and an understanding of what matters to
              you.
            </p>

          </div>

          <Button
            href="/#contact"
            variant="outline"
            className="mt-8"
          >
            Discover ZAMEEN

            <ArrowUpRight
              size={17}
              strokeWidth={1.3}
            />

          </Button>

        </ScrollReveal>

      </Container>
    </section>
  );
}