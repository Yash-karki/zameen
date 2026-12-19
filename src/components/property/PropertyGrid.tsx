import type { Property } from "@/types/property";

import PropertyCard from "./PropertyCard";
import ScrollReveal from "@/components/animations/ScrollReveal";

interface PropertyGridProps {
  properties: Property[];
}

export default function PropertyGrid({
  properties,
}: PropertyGridProps) {
  if (!properties.length) {
    return (
      <div className="blueprint-frame py-20 text-center">
        <h3 className="font-serif text-4xl">
          No properties found.
        </h3>

        <p className="mt-3 text-sm text-white/50">
          Try selecting another location, property
          type or budget.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property, index) => (
        <ScrollReveal
          key={property.id}
          delay={Math.min(index * 0.08, 0.24)}
          className="h-full"
        >
          <PropertyCard property={property} />
        </ScrollReveal>
      ))}
    </div>
  );
}