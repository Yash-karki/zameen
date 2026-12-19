import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectGrid from "@/components/project/ProjectGrid";

import { projects } from "@/data/projects";

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="section-padding section-divider bg-[#191919]"
    >
      <Container>
        <SectionHeading
          number="07"
          eyebrow="Featured Projects"
          title="Vision. Designed."
          description="Explore architectural concepts that bring together contemporary design, functionality and thoughtful living."
        />

        <div className="mt-12">
          <ProjectGrid projects={projects} />
        </div>
      </Container>
    </section>
  );
}