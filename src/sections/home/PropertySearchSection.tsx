"use client";

import { useState } from "react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PropertySearch, {
  type SearchFilters,
} from "@/components/property/PropertySearch";

import PropertyGrid from "@/components/property/PropertyGrid";
import { properties } from "@/data/properties";

export default function PropertySearchSection() {
  const [filters, setFilters] =
    useState<SearchFilters | null>(null);

  const results = filters
    ? properties.filter((property) => {
        return (
          property.purpose === filters.purpose &&
          (!filters.city ||
            property.city === filters.city) &&
          (!filters.type ||
            property.type === filters.type) &&
          (!filters.budget ||
            property.price <= Number(filters.budget))
        );
      })
    : [];

  return (
    <section
      id="property-search"
      className="section-padding section-divider"
    >
      <Container>
        <SectionHeading
          number="02"
          eyebrow="Property Finder"
          title="Your next address awaits."
          description="Explore properties that align with your lifestyle, ambitions and future plans."
        />

        <div className="mt-10">
          <PropertySearch onSearch={setFilters} />
        </div>

        {filters && (
          <div className="mt-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <p
                role="status"
                className="text-sm text-white/65"
              >
                {results.length} matching properties
              </p>

              <button
                type="button"
                onClick={() => setFilters(null)}
                className="text-xs underline underline-offset-4"
              >
                Clear results
              </button>
            </div>

            <PropertyGrid properties={results} />
          </div>
        )}
      </Container>
    </section>
  );
}