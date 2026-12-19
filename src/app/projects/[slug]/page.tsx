import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { MapPin } from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import BlueprintGrid from "@/components/architectural/BlueprintGrid";
import ProjectGrid from "@/components/project/ProjectGrid";
import { projects } from "@/data/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project
    ? { title: project.title, description: project.description }
    : { title: "Project Not Found" };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const related = projects.filter((item) => item.id !== project.id).slice(0, 2);

  return (
    <main>
      <section className="relative border-b border-white/10 py-12 md:py-16">
        <BlueprintGrid />
        <Container className="relative">
          <p className="architectural-label">{project.category} / ZM-P{String(project.id).padStart(2, "0")}</p>
          <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-none md:text-7xl">{project.title}</h1>
          <div className="mt-5 flex items-center gap-2 text-sm text-white/55"><MapPin size={15} /> {project.location}</div>
        </Container>
      </section>

      <section className="section-padding">
        <Container className="grid gap-10 lg:grid-cols-[1.55fr_0.45fr]">
          <div>
            <div className="architectural-image relative aspect-[16/10] overflow-hidden bg-[#242424]">
              <Image src={project.image} alt={project.title} fill priority sizes="(max-width: 1024px) 100vw, 70vw" className="object-cover" />
            </div>
            <h2 className="mt-10 font-serif text-4xl">Project overview</h2>
            <p className="mt-5 max-w-3xl text-sm leading-8 text-white/60 md:text-base">{project.description}</p>
          </div>

          <aside className="blueprint-frame h-fit p-6">
            <p className="architectural-label">Project Status</p>
            <p className="mt-3 text-2xl">{project.status}</p>
            <Button href="/contact" className="mt-7 w-full">Enquire About Project</Button>
          </aside>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="section-padding section-divider">
          <Container>
            <h2 className="font-serif text-4xl md:text-5xl">Other projects</h2>
            <div className="mt-8"><ProjectGrid projects={related} /></div>
          </Container>
        </section>
      )}
    </main>
  );
}