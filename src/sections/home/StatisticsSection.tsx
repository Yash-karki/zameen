import Container from "@/components/ui/Container";
import Counter from "@/components/animations/Counter";

import { properties } from "@/data/properties";
import { categories } from "@/data/categories";
import { services } from "@/data/services";

export default function StatisticsSection() {
  const statistics = [
    {
      value: properties.length,
      label: "Property Listings",
    },
    {
      value: categories.length,
      label: "Property Categories",
    },
    {
      value: new Set(
        properties.map((property) => property.city)
      ).size,
      label: "Locations",
    },
    {
      value: services.length,
      label: "Real Estate Services",
    },
  ];

  return (
    <section className="blueprint-grid section-divider py-16 md:py-20">
      <Container>
        <div className="grid grid-cols-2 gap-px border border-white/15 bg-white/15 lg:grid-cols-4">
          {statistics.map((statistic, index) => (
            <div
              key={statistic.label}
              className="relative bg-[#141414] px-6 py-10 md:px-10"
            >
              <span className="absolute right-4 top-4 font-mono text-[10px] text-white/30">
                / 0{index + 1}
              </span>

              <Counter
                value={statistic.value}
                className="font-serif text-6xl md:text-7xl"
              />

              <p className="mt-3 text-xs uppercase tracking-widest text-white/50">
                {statistic.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}