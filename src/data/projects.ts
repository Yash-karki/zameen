import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: 1,
    slug: "zameen-residences",
    title: "ZAMEEN Residences",
    location: "Gurugram",
    image: "/images/projects/project-placeholder.svg",
    category: "Residential",
    status: "Concept Project",
    description:
      "Contemporary residences that bring together thoughtful architecture and modern living.",
  },
  {
    id: 2,
    slug: "the-urban-axis",
    title: "The Urban Axis",
    location: "Noida",
    image: "/images/projects/project-placeholder.svg",
    category: "Commercial",
    status: "Concept Project",
    description:
      "A modern commercial destination designed for evolving businesses.",
  },
  {
    id: 3,
    slug: "the-terrace-collection",
    title: "The Terrace Collection",
    location: "Dehradun",
    image: "/images/projects/project-placeholder.svg",
    category: "Luxury Villas",
    status: "Concept Project",
    description:
      "An architectural collection of private homes with generous outdoor spaces.",
  },
];