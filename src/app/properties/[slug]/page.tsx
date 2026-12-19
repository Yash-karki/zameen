import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Bath, BedDouble, MapPin, Maximize } from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import PropertyGrid from "@/components/property/PropertyGrid";
import BlueprintGrid from "@/components/architectural/BlueprintGrid";
import { properties } from "@/data/properties";
import { formatPrice } from "@/lib/formatPrice";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = properties.find((item) => item.slug === slug);

  return property
    ? { title: property.title, description: property.description }
    : { title: "Property Not Found" };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = properties.find((item) => item.slug === slug);

  if (!property) notFound();

  const related = properties
    .filter((item) => item.id !== property.id && item.type === property.type)
    .slice(0, 3);

  return (
    <main>
      <section className="relative border-b border-white/10 py-12 md:py-16">
        <BlueprintGrid />
        <Container className="relative">
          <p className="architectural-label">{property.type} / ZM-{String(property.id).padStart(3, "0")}</p>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-none md:text-7xl">{property.title}</h1>
          <div className="mt-5 flex items-center gap-2 text-sm text-white/55">
            <MapPin size={15} /> {property.location}
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container className="grid gap-10 lg:grid-cols-[1.55fr_0.45fr]">
          <div>
            <div className="architectural-image relative aspect-[16/10] overflow-hidden bg-[#242424]">
              <Image src={property.image} alt={property.title} fill priority sizes="(max-width: 1024px) 100vw, 70vw" className="object-cover" />
            </div>

            <div className="mt-8 grid gap-4 border-y border-white/15 py-6 sm:grid-cols-3">
              {property.bedrooms > 0 && (
                <div className="flex items-center gap-3"><BedDouble size={20} strokeWidth={1.3} /><span>{property.bedrooms} Bedrooms</span></div>
              )}
              {property.bathrooms > 0 && (
                <div className="flex items-center gap-3"><Bath size={20} strokeWidth={1.3} /><span>{property.bathrooms} Bathrooms</span></div>
              )}
              <div className="flex items-center gap-3"><Maximize size={18} strokeWidth={1.3} /><span>{property.area.toLocaleString("en-IN")} sqft</span></div>
            </div>

            <h2 className="mt-10 font-serif text-4xl">About this property</h2>
            <p className="mt-5 max-w-3xl text-sm leading-8 text-white/60 md:text-base">{property.description}</p>

            <h3 className="mt-10 architectural-label">Amenities</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {property.amenities.map((amenity) => (
                <div key={amenity} className="border border-white/12 px-4 py-3 text-sm text-white/65">{amenity}</div>
              ))}
            </div>
          </div>

          <aside className="blueprint-frame h-fit p-6">
            <p className="architectural-label">{property.purpose === "Rent" ? "Monthly Rent" : "Asking Price"}</p>
            <p className="mt-3 text-3xl font-semibold">{formatPrice(property.price)}</p>
            <Button href="/contact" className="mt-7 w-full">Arrange an Enquiry</Button>
          </aside>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="section-padding section-divider">
          <Container>
            <h2 className="font-serif text-4xl md:text-5xl">Related properties</h2>
            <div className="mt-8">
              <PropertyGrid properties={related} />
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}