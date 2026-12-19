export type PropertyType =
  | "Villa"
  | "Apartment"
  | "Commercial"
  | "Plot";

export type PropertyPurpose = "Buy" | "Rent";

export interface Property {
  id: number;
  slug: string;
  title: string;
  location: string;
  city: string;
  type: PropertyType;
  purpose: PropertyPurpose;
  price: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  image: string;
  featured: boolean;
  description: string;
  amenities: string[];
}