import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { Container } from "./Container";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  containerClassName?: string;
}

export const SectionWrapper = ({
  children,
  className,
  id,
  containerClassName,
}: SectionWrapperProps) => {
  return (
    <section
      id={id}
      className={cn("py-16 md:py-24 overflow-hidden", className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
};
