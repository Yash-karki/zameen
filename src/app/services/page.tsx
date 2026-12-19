import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import BlueprintGrid from "@/components/architectural/BlueprintGrid";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Property buying, selling, rental and investment guidance from ZAMEEN.",
};

export default function ServicesPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-white/10 py-20 md:py-28">
        <BlueprintGrid />
        <Container className="relative">
          <SectionHeading
            number="01"
            eyebrow="Our Services"
            title="Support at every stage."
            description="Clear, practical property guidance from first conversation to final decision."
          />
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <div className="grid gap-px bg-white/10 md:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.id}
                href="/contact"
                className="group min-h-72 bg-[#141414] p-8 transition-colors hover:bg-[#1c1c1c] md:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="architectural-label">Service / {service.id}</span>
                  <ArrowUpRight size={22} strokeWidth={1.2} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                <h2 className="mt-16 font-serif text-4xl">{service.title}</h2>
                <p className="mt-5 max-w-md text-sm leading-7 text-white/55">{service.description}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}