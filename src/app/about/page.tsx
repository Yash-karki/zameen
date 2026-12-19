import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import BlueprintGrid from "@/components/architectural/BlueprintGrid";
import FloorPlan from "@/components/architectural/FloorPlan";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about ZAMEEN and our thoughtful approach to real estate.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-white/10 py-20 md:py-28">
        <BlueprintGrid />
        <Container className="relative">
          <SectionHeading
            number="01"
            eyebrow="About ZAMEEN"
            title="Real estate with purpose."
            description="We help people find, understand and act on the right property opportunities."
          />
        </Container>
      </section>

      <section className="section-padding">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="blueprint-frame p-6 md:p-10">
            <div className="mb-5 flex justify-between font-mono text-[10px] uppercase tracking-widest text-white/40">
              <span>Drawing No. 002</span>
              <span>ZAMEEN Approach</span>
            </div>
            <FloorPlan />
          </div>

          <div>
            <p className="architectural-label">Our Story</p>
            <h2 className="mt-5 font-serif text-5xl leading-tight">Every space begins with a clear plan.</h2>
            <div className="mt-7 space-y-5 text-sm leading-8 text-white/60 md:text-base">
              <p>ZAMEEN brings property search, local context and considered advice into one clear experience.</p>
              <p>Our approach is direct: understand the requirement, present relevant options and communicate honestly at every step.</p>
            </div>
            <Button href="/contact" variant="outline" className="mt-8">Start a conversation</Button>
          </div>
        </Container>
      </section>
    </main>
  );
}