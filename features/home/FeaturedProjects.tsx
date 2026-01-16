"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";
import Link from "next/link";

export const FeaturedProjects = () => {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <SectionWrapper>
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <AnimatedText tag="h2" className="text-3xl md:text-4xl font-bold mb-4">
            Featured Projects
          </AnimatedText>
          <AnimatedText
            tag="p"
            className="text-neutral-600 dark:text-neutral-400 max-w-xl"
            delay={0.2}
          >
            A selection of my recent work demonstrating scalable architecture and
            user-centric design.
          </AnimatedText>
        </div>
        <Link
          href="/projects"
          className="text-blue-600 font-medium hover:underline mb-2"
        >
          View All Projects →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
};
