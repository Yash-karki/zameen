"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight, Building2 } from "lucide-react";

import type { Project } from "@/types/project";

import ImageReveal from "@/components/animations/ImageReveal";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group">
      <ImageReveal className="architectural-image relative aspect-[4/3] bg-[#242424]">
        {!imageError ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="blueprint-grid flex h-full items-center justify-center">
            <Building2
              size={80}
              strokeWidth={0.7}
              className="text-white/40"
            />
          </div>
        )}

        <span className="absolute left-4 top-4 bg-[#141414] px-3 py-2 font-mono text-[10px] uppercase">
          {project.status}
        </span>
      </ImageReveal>

      <div className="border-b border-white/15 py-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="architectural-label">
              {project.category} / {project.location}
            </p>

            <h3 className="mt-3 font-serif text-3xl">
              {project.title}
            </h3>
          </div>

          <Link
            href={`/projects/${project.slug}`}
            aria-label={`View ${project.title}`}
            className="flex size-11 shrink-0 items-center justify-center border border-white/20 transition-colors hover:bg-white hover:text-black"
          >
            <ArrowUpRight size={20} strokeWidth={1.3} />
          </Link>
        </div>

        <p className="mt-4 text-sm leading-7 text-white/50">
          {project.description}
        </p>
      </div>
    </article>
  );
}