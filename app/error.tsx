"use client";

import { useEffect } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <SectionWrapper className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-4">
        Something went wrong!
      </h2>
      <p className="text-neutral-600 dark:text-neutral-400 mb-8 max-w-md">
        An error occurred while loading this page. Please try again later.
      </p>
      <button
        onClick={() => reset()}
        className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
      >
        Try again
      </button>
    </SectionWrapper>
  );
}
