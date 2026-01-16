import Link from "next/link";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export default function NotFound() {
  return (
    <SectionWrapper className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <h2 className="text-6xl font-bold text-neutral-900 dark:text-white mb-4">404</h2>
      <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-8">
        Could not find requested resource
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
      >
        Return Home
      </Link>
    </SectionWrapper>
  );
}
