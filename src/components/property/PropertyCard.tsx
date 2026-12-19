"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  Bath,
  BedDouble,
  Heart,
  MapPin,
  Maximize,
  Building2,
} from "lucide-react";

import type { Property } from "@/types/property";

import AnimatedBorder from "@/components/animations/AnimatedBorder";
import { formatPrice } from "@/lib/formatPrice";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({
  property,
}: PropertyCardProps) {
  const [saved, setSaved] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <AnimatedBorder className="h-full bg-[#191919]">
      <article>
        <div className="architectural-image relative aspect-[4/3] bg-[#242424]">
          {!imageError ? (
            <Image
              src={property.image}
              alt={property.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="blueprint-grid flex h-full flex-col items-center justify-center gap-3 text-white/40">
              <Building2
                size={64}
                strokeWidth={0.7}
              />

              <span className="font-mono text-xs">
                Property image
              </span>
            </div>
          )}

          <span className="absolute left-4 top-4 bg-[#141414] px-3 py-2 font-mono text-[10px] uppercase tracking-wider">
            {property.purpose === "Buy"
              ? "For Sale"
              : "For Rent"}
          </span>

          <button
            type="button"
            onClick={() => setSaved(!saved)}
            aria-pressed={saved}
            aria-label={
              saved
                ? "Remove from favourites"
                : "Add to favourites"
            }
            className="absolute right-4 top-4 flex size-10 items-center justify-center bg-[#141414]"
          >
            <Heart
              size={18}
              strokeWidth={1.5}
              fill={saved ? "white" : "none"}
            />
          </button>
        </div>

        <div className="p-6">
          <span className="architectural-label">
            {property.type} / ZM-
            {String(property.id).padStart(3, "0")}
          </span>

          <h3 className="mt-3 font-serif text-3xl font-medium">
            {property.title}
          </h3>

          <div className="mt-3 flex items-center gap-2 text-xs text-white/50">
            <MapPin size={14} strokeWidth={1.5} />

            {property.location}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5 border-y border-white/10 py-4 text-xs text-white/65">
            {property.bedrooms > 0 && (
              <span className="flex items-center gap-2">
                <BedDouble size={17} strokeWidth={1.3} />

                {property.bedrooms} Beds
              </span>
            )}

            {property.bathrooms > 0 && (
              <span className="flex items-center gap-2">
                <Bath size={17} strokeWidth={1.3} />

                {property.bathrooms} Baths
              </span>
            )}

            <span className="flex items-center gap-2">
              <Maximize size={15} strokeWidth={1.3} />

              {property.area.toLocaleString("en-IN")} sqft
            </span>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase text-white/40">
                {property.purpose === "Rent"
                  ? "Monthly Rent"
                  : "Asking Price"}
              </p>

              <p className="mt-1 text-xl font-semibold">
                {formatPrice(property.price)}
              </p>
            </div>

            <Link
              href={`/properties/${property.slug}`}
              aria-label={`View ${property.title}`}
              className="flex size-11 items-center justify-center border border-white/20 transition-colors hover:bg-white hover:text-black"
            >
              <ArrowUpRight
                size={20}
                strokeWidth={1.3}
              />
            </Link>
          </div>
        </div>
      </article>
    </AnimatedBorder>
  );
}