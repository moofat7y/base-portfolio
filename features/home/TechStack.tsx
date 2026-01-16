"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { skills } from "@/data/skills";
import { useGsapScroll } from "@/hooks/useGsapScroll";

export const TechStack = () => {
  const gridRef = useGsapScroll<HTMLDivElement>({
    delay: 0.2,
    stagger: 0.05,
    animation: {
      opacity: 1,
      scale: 1,
      duration: 0.5,
    },
    from: {
      opacity: 0,
      scale: 0.9,
    },
  });

  return (
    <SectionWrapper className="bg-neutral-50 dark:bg-neutral-900/50">
      <div className="text-center mb-12">
        <AnimatedText tag="h2" className="text-3xl md:text-4xl font-bold mb-4">
          Tech Stack
        </AnimatedText>
        <AnimatedText
          tag="p"
          className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto"
          delay={0.2}
        >
          My preferred technologies for building robust applications.
        </AnimatedText>
      </div>

      <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="opacity-0 bg-white dark:bg-neutral-800 p-4 rounded-lg border border-neutral-200 dark:border-neutral-700 flex flex-col items-center justify-center gap-2 hover:border-blue-500 transition-colors"
          >
            <span className="font-medium text-neutral-900 dark:text-neutral-100">
              {skill.name}
            </span>
            <span className="text-xs text-neutral-500">{skill.category}</span>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};
