import Link from "next/link";

import {
  ArrowUpRight,
  Building2,
  House,
  LandPlot,
  Building,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedBorder from "@/components/animations/AnimatedBorder";
import ScrollReveal from "@/components/animations/ScrollReveal";

import { categories } from "@/data/categories";

const icons = {
  building: Building2,
  house: House,
  office: Building,
  land: LandPlot,
};

export default function PropertyCategories() {
  return (
    <section className="blueprint-grid section-padding section-divider">
      <Container>
        <SectionHeading
          number="03"
          eyebrow="Explore by Category"
          title="Spaces for every vision."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = icons[category.icon];

            return (
              <ScrollReveal
                key={category.id}
                delay={index * 0.08}
              >
                <AnimatedBorder className="h-full bg-[#141414]">
                  <Link
                    href={`/?type=${encodeURIComponent(category.type)}#properties`}
                    className="block min-h-[280px] p-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-white/35">
                        / {category.id}
                      </span>

                      <ArrowUpRight
                        size={20}
                        strokeWidth={1.2}
                      />
                    </div>

                    <Icon
                      size={58}
                      strokeWidth={0.8}
                      className="mt-9"
                    />

                    <h3 className="mt-7 font-serif text-3xl">
                      {category.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-white/50">
                      {category.description}
                    </p>
                  </Link>
                </AnimatedBorder>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}