"use client";

import { useGsapScroll } from "@/hooks/useGsapScroll";
import { cn } from "@/lib/utils";
import { ElementType } from "react";

interface AnimatedTextProps {
  children: string;
  className?: string;
  tag?: ElementType;
  delay?: number;
}

export const AnimatedText = ({
  children,
  className,
  tag: Tag = "p",
  delay = 0,
}: AnimatedTextProps) => {
  const ref = useGsapScroll<HTMLElement>({
    delay,
    animation: {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
    },
    from: {
      opacity: 0,
      y: 20,
    },
  });

  return (
    <Tag ref={ref} className={cn("opacity-0", className)}>
      {children}
    </Tag>
  );
};
