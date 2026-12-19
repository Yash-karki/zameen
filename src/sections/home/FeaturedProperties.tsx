"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

import PropertyFilters from "@/components/property/PropertyFilters";
import PropertyGrid from "@/components/property/PropertyGrid";

import { properties } from "@/data/properties";

export default function FeaturedProperties() {
  const [activeType, setActiveType] = useState("All");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    function syncCategory() {
      const params = new URLSearchParams(
        window.location.search
      );

      const type = params.get("type");

      if (
        type &&
        ["Villa", "Apartment", "Commercial", "Plot"].includes(
          type
        )
      ) {
        setActiveType(type);
        setShowAll(true);
      } else {
        setActiveType("All");
        setShowAll(false);
      }
    }

    syncCategory();

    window.addEventListener("popstate", syncCategory);
    window.addEventListener("hashchange", syncCategory);

    return () => {
      window.removeEventListener(
        "popstate",
        syncCategory
      );

      window.removeEventListener(
        "hashchange",
        syncCategory
      );
    };
  }, []);

  const filteredProperties = properties.filter(
    (property) => {
      const matchesType =
        activeType === "All" ||
        property.type === activeType;

      const matchesFeatured =
        showAll ||
        activeType !== "All" ||
        property.featured;

      return matchesType && matchesFeatured;
    }
  );

  return (
    <section
      id="properties"
      className="section-padding section-divider"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            number="04"
            eyebrow="Featured Properties"
            title="Beyond the ordinary."
            description="Explore a collection of distinctive spaces designed around the way you want to live and work."
          />

          <Button
            variant="outline"
            onClick={() => {
              setActiveType("All");
              setShowAll(!showAll);
            }}
          >
            {showAll
              ? "Featured Properties"
              : "View All Properties"}

            <ArrowUpRight size={17} strokeWidth={1.3} />
          </Button>
        </div>

        <div className="mb-8 mt-10">
          <PropertyFilters
            activeType={activeType}
            onChange={setActiveType}
          />
        </div>

        <PropertyGrid
          properties={filteredProperties}
        />
      </Container>
    </section>
  );
}