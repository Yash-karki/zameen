"use client";

import { useState } from "react";
import { Search } from "lucide-react";

import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import Input from "@/components/ui/Input";

import { properties } from "@/data/properties";
import type { PropertyPurpose } from "@/types/property";

export interface SearchFilters {
  purpose: PropertyPurpose;
  city: string;
  type: string;
  budget: string;
}

interface PropertySearchProps {
  onSearch: (filters: SearchFilters) => void;
}

export default function PropertySearch({
  onSearch,
}: PropertySearchProps) {
  const [purpose, setPurpose] =
    useState<PropertyPurpose>("Buy");

  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");

  const cities = [
    ...new Set(properties.map((property) => property.city)),
  ];

  return (
    <div className="border border-white/15 bg-[#191919]">
      <div className="flex border-b border-white/15">
        {(["Buy", "Rent"] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={purpose === item}
            onClick={() => {
              setPurpose(item);
              setBudget("");
            }}
            className={`min-w-28 border-r border-white/15 px-8 py-4 text-sm transition-colors ${
              purpose === item
                ? "bg-white text-[#141414]"
                : "text-white/60 hover:text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <form
        className="grid gap-4 p-5 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end lg:p-7"
        onSubmit={(event) => {
          event.preventDefault();

          onSearch({
            purpose,
            city,
            type,
            budget,
          });
        }}
      >
        <Select
          label="Location"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          options={[
            {
              label: "All locations",
              value: "",
            },
            ...cities.map((item) => ({
              label: item,
              value: item,
            })),
          ]}
        />

        <Select
          label="Property type"
          value={type}
          onChange={(event) => setType(event.target.value)}
          options={[
            {
              label: "All properties",
              value: "",
            },
            {
              label: "Villa",
              value: "Villa",
            },
            {
              label: "Apartment",
              value: "Apartment",
            },
            {
              label: "Commercial",
              value: "Commercial",
            },
            {
              label: "Plot",
              value: "Plot",
            },
          ]}
        />

        <Input
          label={
            purpose === "Rent"
              ? "Maximum monthly rent (₹)"
              : "Maximum budget (₹)"
          }
          type="number"
          min="0"
          value={budget}
          placeholder="Any budget"
          onChange={(event) =>
            setBudget(event.target.value)
          }
        />

        <Button type="submit">
          <Search size={17} strokeWidth={1.5} />

          Search Properties
        </Button>
      </form>
    </div>
  );
}