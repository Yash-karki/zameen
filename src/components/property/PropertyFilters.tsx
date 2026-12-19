"use client";

interface PropertyFiltersProps {
  activeType: string;
  onChange: (type: string) => void;
}

const filters = [
  "All",
  "Villa",
  "Apartment",
  "Commercial",
  "Plot",
];

export default function PropertyFilters({
  activeType,
  onChange,
}: PropertyFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          aria-pressed={activeType === filter}
          onClick={() => onChange(filter)}
          className={`border px-5 py-3 text-xs transition-colors ${
            activeType === filter
              ? "border-white bg-white text-black"
              : "border-white/15 text-white/60 hover:border-white hover:text-white"
          }`}
        >
          {filter === "All"
            ? "All Properties"
            : filter}
        </button>
      ))}
    </div>
  );
}