import { Hero } from "@/features/home/Hero";
import { TechStack } from "@/features/home/TechStack";
import { FeaturedProjects } from "@/features/home/FeaturedProjects";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Hero />
      <TechStack />
      <FeaturedProjects />
      
      {/* Contact CTA Section */}
      <SectionWrapper className="bg-neutral-900 text-white text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to start a project?</h2>
          <p className="text-neutral-400 text-lg">
            I&apos;m currently available for freelance work and open to new opportunities.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-block px-8 py-3 rounded-full bg-white text-black font-bold hover:bg-neutral-200 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
