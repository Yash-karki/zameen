import Link from "next/link";

import {
  ArrowUpRight,
  House,
  KeyRound,
  Handshake,
  ChartNoAxesCombined,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import BuildingBlueprint from "@/components/architectural/BuildingBlueprint";
import ScrollReveal from "@/components/animations/ScrollReveal";

import { services } from "@/data/services";

const icons = {
  buy: House,
  sell: Handshake,
  rent: KeyRound,
  invest: ChartNoAxesCombined,
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      data-pinned-blueprint="building"
      className="zameen-pinned-section zameen-services-section section-padding section-divider"
    >
      <Container>

        {/* Section heading */}

        <SectionHeading
          number="06"
          eyebrow="Our Expertise"
          title="Building possibilities."
          description="Real estate solutions designed around every stage of your property journey."
        />

        <div className="zameen-services-grid mt-14 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">

          {/* Building construction animation */}

          <div className="blueprint-grid blueprint-frame zameen-pinned-drawing p-8">

            <div className="mb-5 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-widest text-white/40">

              <span>Drawing No. 003</span>

              <span>Structural Elevation</span>

            </div>

            <BuildingBlueprint
              floors={6}
              pinSection
              scrollDistance={2000}
            />

            <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/15 pt-4">

              <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                Multi-storey Development
              </span>

              <span className="font-mono text-[10px] text-white/40">
                06 FLOORS
              </span>

            </div>

          </div>

          {/* Services list */}

          <div className="zameen-services-list">

            {services.map((service, index) => {
              const Icon =
                icons[
                  service.icon as keyof typeof icons
                ];

              return (
                <ScrollReveal
                  key={service.id}
                  delay={index * 0.06}
                >

                  <Link
                    href="/#contact"
                    className="zameen-service-row group grid grid-cols-[auto_1fr_auto] items-start gap-5 border-b border-white/15 py-8"
                  >

                    <Icon
                      size={32}
                      strokeWidth={1}
                      className="mt-1"
                    />

                    <div>

                      <span className="architectural-label">
                        Service / {service.id}
                      </span>

                      <h3 className="mt-2 font-serif text-3xl">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-white/50">
                        {service.description}
                      </p>

                    </div>

                    <ArrowUpRight
                      size={22}
                      strokeWidth={1}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />

                  </Link>

                </ScrollReveal>
              );
            })}

          </div>

        </div>

      </Container>
    </section>
  );
}