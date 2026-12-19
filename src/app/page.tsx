import Hero from "@/sections/home/Hero";

import PropertySearchSection from "@/sections/home/PropertySearchSection";
import PropertyCategories from "@/sections/home/PropertyCategories";
import FeaturedProperties from "@/sections/home/FeaturedProperties";

import AboutSection from "@/sections/home/AboutSection";
import ServicesSection from "@/sections/home/ServicesSection";
import FeaturedProjects from "@/sections/home/FeaturedProjects";

import StatisticsSection from "@/sections/home/StatisticsSection";
import WhyChooseUs from "@/sections/home/WhyChooseUs";
import TestimonialsSection from "@/sections/home/TestimonialSection";
import ContactCTA from "@/sections/home/ContactCTA";

import SectionConnector from "@/components/architectural/SectionConnector";

export default function HomePage() {
  return (
    <main>
      {/* 01 — Architectural hero */}
      <Hero />

      {/* 02 — Property finder */}
      <PropertySearchSection />

      {/* 03 — Property categories */}
      <PropertyCategories />

      {/* 04 — Featured properties */}
      <FeaturedProperties />

      <SectionConnector />

      {/* 05 — About ZAMEEN */}
      <AboutSection />

      {/* 06 — Floor-by-floor services */}
      <ServicesSection />

      <SectionConnector reverse />

      {/* 07 — Featured projects */}
      <FeaturedProjects />

      {/* Property statistics */}
      <StatisticsSection />

      {/* 08 — Why ZAMEEN */}
      <WhyChooseUs />

      {/* 09 — Client testimonials */}
      <TestimonialsSection />

      <SectionConnector />

      {/* 10 — Contact */}
      <ContactCTA />
    </main>
  );
}