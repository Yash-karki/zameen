import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import BlueprintGrid from "@/components/architectural/BlueprintGrid";
import PropertyGrid from "@/components/property/PropertyGrid";
import { properties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Properties",
  description: "Explore homes, apartments, commercial spaces and land with ZAMEEN.",
};

export default function PropertiesPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-white/10 py-20 md:py-28">
        <BlueprintGrid />
        <Container className="relative">
          <SectionHeading
            number="01"
            eyebrow="Property Collection"
            title="Find your next address."
            description="A focused collection of residential, commercial and investment opportunities."
          />
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <PropertyGrid properties={properties} />
        </Container>
      </section>
    </main>
  );
}