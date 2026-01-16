"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { useGsapScroll } from "@/hooks/useGsapScroll";
import Link from "next/link";

export const Hero = () => {
  const containerRef = useGsapScroll<HTMLDivElement>({
    delay: 0.2,
    animation: {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.2,
    },
    from: {
      opacity: 0,
      y: 40,
    },
    trigger: {
        start: "top bottom", // Trigger immediately on load mostly
    }
  });

  return (
    <SectionWrapper className="min-h-[80vh] flex items-center justify-center pt-32">
      <div ref={containerRef} className="text-center max-w-3xl mx-auto space-y-6">
        <div className="opacity-0">
          <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">
            Senior Full Stack Developer
          </span>
        </div>
        
        <h1 className="opacity-0 text-5xl md:text-7xl font-bold tracking-tight text-neutral-900 dark:text-white">
          Building <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500">Scalable</span> Web Experiences
        </h1>
        
        <p className="opacity-0 text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
          I craft high-performance, accessible, and beautiful web applications using Next.js, React, and modern web technologies.
        </p>
        
        <div className="opacity-0 pt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/projects"
            className="px-8 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3 rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
};
