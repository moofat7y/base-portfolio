import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch for freelance opportunities or collaborations.",
};

export default function ContactPage() {
  return (
    <SectionWrapper className="pt-32 min-h-[80vh]">
      <div className="max-w-2xl mx-auto text-center">
        <AnimatedText tag="h1" className="text-4xl md:text-5xl font-bold mb-6">
          Get in Touch
        </AnimatedText>
        <AnimatedText
          tag="p"
          className="text-xl text-neutral-600 dark:text-neutral-400 mb-12"
          delay={0.1}
        >
          Interested in working together? Have a question? Send me an email and
          I'll get back to you as soon as possible.
        </AnimatedText>

        <div className="bg-neutral-50 dark:bg-neutral-900 p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800">
          <p className="text-neutral-500 mb-2">Email me at</p>
          <a
            href="mailto:hello@example.com"
            className="text-2xl md:text-3xl font-bold text-blue-600 hover:underline break-all"
          >
            hello@example.com
          </a>

          <div className="mt-8 flex justify-center gap-6">
             <a href="#" className="text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors">Twitter</a>
             <a href="#" className="text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors">LinkedIn</a>
             <a href="#" className="text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
