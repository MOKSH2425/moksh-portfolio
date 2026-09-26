"use client";
import { useEffect, useRef } from "react";

/**
 * Stagger-reveal children of the returned ref on scroll.
 */
export function useReveal({
  from = { opacity: 0, y: 48 },
  stagger = 0.1,
  duration = 0.85,
  start = "top 82%",
} = {}) {
  const ref = useRef(null);
  const options = useRef({ from, stagger, duration, start });

  useEffect(() => {
    let ctx;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      if (!ref.current) return;
      const { from, stagger, duration, start } = options.current;
      ctx = gsap.context(() => {
        gsap.from(ref.current.children, {
          ...from,
          duration,
          stagger,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ref.current,
            start,
            once: true,
            invalidateOnRefresh: true,
          },
        });
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }, ref);
    })();
    return () => ctx?.revert();
  }, []);

  return ref;
}
