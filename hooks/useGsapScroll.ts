"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useIsomorphicLayoutEffect from "./useIsomorphicLayoutEffect";

export const useGsapScroll = <T extends HTMLElement>(
  options: {
    animation?: gsap.TweenVars; // Target state (to)
    from?: gsap.TweenVars; // Initial state (from)
    trigger?: ScrollTrigger.Vars;
    delay?: number;
    stagger?: number;
  } = {}
) => {
  const ref = useRef<T>(null);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const element = ref.current;
    if (!element) return;

    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(element, { opacity: 1, y: 0, x: 0, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: 30,
          ...options.from,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: options.delay || 0,
          stagger: options.stagger,
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none reverse",
            ...options.trigger,
          },
          ...options.animation,
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
};
