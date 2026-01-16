"use client";

import { Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useGsapScroll } from "@/hooks/useGsapScroll";

interface ProjectCardProps {
  project: Project;
  className?: string;
  index?: number;
}

export const ProjectCard = ({ project, className, index = 0 }: ProjectCardProps) => {
  const ref = useGsapScroll<HTMLDivElement>({
    delay: index * 0.1,
    animation: {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: "power2.out",
    },
    from: {
      opacity: 0,
      y: 30,
    },
  });

  return (
    <div
      ref={ref}
      className={cn(
        "group relative overflow-hidden rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 transition-all hover:shadow-lg opacity-0",
        className
      )}
    >
      {/* Image Placeholder - In real app use Next.js Image */}
      <div className="aspect-video w-full bg-neutral-200 dark:bg-neutral-800 relative overflow-hidden">
         <div className="absolute inset-0 flex items-center justify-center text-neutral-400">
            {project.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            ) : (
                <span>No Image</span>
            )}
         </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
          {project.title}
        </h3>
        <p className="text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-3">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs font-medium rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              target="_blank"
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              Live Demo
            </Link>
          )}
          {project.githubUrl && (
            <Link
              href={project.githubUrl}
              target="_blank"
              className="text-sm font-semibold text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white"
            >
              GitHub
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
