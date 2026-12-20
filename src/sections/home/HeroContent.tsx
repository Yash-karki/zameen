import {
  ArrowDownRight,
  ArrowUpRight,
} from "lucide-react";

import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";

export default function HeroContent() {
  return (
    <div className="relative z-10">
      <SectionLabel number="01">
        Real Estate. Redefined.
      </SectionLabel>

      <h1 className="mt-7 font-serif text-[clamp(58px,6.5vw,108px)] font-medium leading-[0.91] tracking-[-0.045em]">
        From Lines
        <br />

        <span className="text-white/90">
          to Landmarks.
        </span>
      </h1>

      <p className="mt-8 max-w-[440px] text-sm leading-7 text-[#b0b0b0] md:text-base md:leading-8">
        Discover exceptional properties, meaningful
        investments and spaces built for your future.
        Your next address begins with ZAMEEN.
      </p>

      <div className="mt-9 flex flex-wrap gap-3">
        <Button
          href="/properties"
          variant="primary"
        >
          Explore Properties

          <ArrowUpRight
            size={17}
            strokeWidth={1.5}
          />
        </Button>

        <Button
          href="/contact"
          variant="outline"
        >
          Contact Us
        </Button>
      </div>

      <div className="mt-12 hidden items-center gap-4 lg:flex">
        <div className="flex size-10 items-center justify-center border border-white/20">
          <ArrowDownRight
            size={18}
            strokeWidth={1}
            className="scroll-indicator"
          />
        </div>

        <span className="architectural-label">
          Scroll to build
        </span>
      </div>
    </div>
  );
}