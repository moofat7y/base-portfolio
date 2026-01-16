import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Me",
  description: "Learn more about my background, experience, and philosophy.",
};

export default function AboutPage() {
  return (
    <SectionWrapper className="pt-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <AnimatedText tag="h1" className="text-4xl md:text-5xl font-bold mb-6">
            About Me
          </AnimatedText>
          <AnimatedText
            tag="p"
            className="text-lg text-neutral-600 dark:text-neutral-400 mb-6 leading-relaxed"
            delay={0.1}
          >
            I'm a Senior Full Stack Developer with over 8 years of experience
            building complex web applications. I specialize in the React ecosystem,
            server-side rendering with Next.js, and cloud architecture.
          </AnimatedText>
          <AnimatedText
            tag="p"
            className="text-lg text-neutral-600 dark:text-neutral-400 mb-6 leading-relaxed"
            delay={0.2}
          >
            My philosophy is simple: build things that work well, look good, and
            are easy to maintain. I believe in clean code, strong typing, and
            pragmatic solutions.
          </AnimatedText>
          <AnimatedText
             tag="p"
             className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed"
             delay={0.3}
          >
             When I'm not coding, you can find me contributing to open source, writing technical articles, or exploring the outdoors.
          </AnimatedText>
        </div>
        
        {/* Simple Image Placeholder */}
        <div className="aspect-square bg-neutral-200 dark:bg-neutral-800 rounded-2xl overflow-hidden relative">
            <div className="absolute inset-0 flex items-center justify-center text-neutral-500">
                [Profile Image Placeholder]
            </div>
        </div>
      </div>
      
      {/* Experience Section (Simplified) */}
      <div className="mt-24 max-w-3xl">
          <AnimatedText tag="h2" className="text-3xl font-bold mb-8" delay={0.4}>
              Experience
          </AnimatedText>
          
          <div className="space-y-12">
              {[
                  {
                      role: "Senior Full Stack Engineer",
                      company: "Tech Corp Inc.",
                      period: "2021 - Present",
                      desc: "Leading the frontend architecture migration to Next.js and improving site performance by 40%."
                  },
                  {
                      role: "Frontend Developer",
                      company: "Digital Agency",
                      period: "2018 - 2021",
                      desc: "Developed responsive websites for high-profile clients using React and GSAP."
                  },
                  {
                      role: "Web Developer",
                      company: "Startup Hub",
                      period: "2016 - 2018",
                      desc: "Built MVP products for early-stage startups using the MERN stack."
                  }
              ].map((job, i) => (
                  <div key={i} className="border-l-2 border-neutral-200 dark:border-neutral-800 pl-6 py-2">
                      <h3 className="text-xl font-bold">{job.role}</h3>
                      <p className="text-blue-600 font-medium mb-2">{job.company} • {job.period}</p>
                      <p className="text-neutral-600 dark:text-neutral-400">{job.desc}</p>
                  </div>
              ))}
          </div>
      </div>
    </SectionWrapper>
  );
}
