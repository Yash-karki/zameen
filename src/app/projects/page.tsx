import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import BlueprintGrid from "@/components/architectural/BlueprintGrid";
import ProjectGrid from "@/components/project/ProjectGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore ZAMEEN residential and commercial project concepts.",
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-white/10 py-20 md:py-28">
        <BlueprintGrid />
        <Container className="relative">
          <SectionHeading
            number="01"
            eyebrow="Projects"
            title="Vision, drawn into form."
            description="Architectural concepts for homes, mixed-use spaces and commercial destinations."
          />
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <ProjectGrid projects={projects} />
        </Container>
      </section>
    </main>
  );
}