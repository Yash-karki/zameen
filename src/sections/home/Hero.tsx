import Container from "@/components/ui/Container";
import BlueprintGrid from "@/components/architectural/BlueprintGrid";

import HeroContent from "./HeroContent";
import HeroAnimation from "./HeroAnimation";

export default function Hero() {
  return (
    <section
      data-hero
      id="home"
      className="zameen-hero relative"
    >
      <div className="zameen-hero-sticky relative flex flex-col">

        {/* Architectural background */}
        <BlueprintGrid />

        {/* Main hero content */}
        <Container className="relative z-10 grid flex-1 items-center gap-12 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 lg:py-8">

          {/* Left side */}
          <HeroContent />

          {/* Right side */}
          <HeroAnimation />

        </Container>

        {/* Bottom architectural information */}
        <Container className="relative z-10">

          <div className="flex items-center justify-between gap-4 border-t border-white/10 py-5">

            <span className="architectural-label">
              Buy / Sell / Rent / Invest
            </span>

            <span className="hidden font-mono text-[10px] tracking-widest text-white/40 sm:block">
              ZAMEEN — ESTATE / 001
            </span>

          </div>

        </Container>

      </div>
    </section>
  );
}