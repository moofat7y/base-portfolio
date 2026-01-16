import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { projects } from "@/data/projects";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Showcase of my recent full stack development projects.",
};

export default function ProjectsPage() {
  return (
    <SectionWrapper className="pt-32">
      <div className="mb-12">
        <AnimatedText tag="h1" className="text-4xl md:text-5xl font-bold mb-6">
          Projects
        </AnimatedText>
        <AnimatedText
          tag="p"
          className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl"
          delay={0.1}
        >
          A collection of projects demonstrating my expertise in building scalable,
          performant, and user-friendly applications.
        </AnimatedText>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            className="h-full"
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
