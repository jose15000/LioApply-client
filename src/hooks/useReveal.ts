import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_CONFIG } from "@/motion/motion.config";
import { useReducedMotion } from "@/motion/useReducedMotion";

export function useReveal(scopeRef: RefObject<HTMLElement | null>) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const elements = Array.from(scope.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (elements.length === 0) return;

    if (reducedMotion || !MOTION_CONFIG.enabled.reveal) {
      gsap.set(elements, { opacity: 1, y: 0, clearProps: "transform" });
      return;
    }

    gsap.set(elements, { opacity: 0, y: MOTION_CONFIG.reveal.y });

    const triggers = ScrollTrigger.batch(elements, {
      start: MOTION_CONFIG.reveal.start,
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: MOTION_CONFIG.reveal.duration,
          ease: MOTION_CONFIG.reveal.ease,
          stagger: MOTION_CONFIG.reveal.stagger,
          overwrite: "auto",
          clearProps: "transform",
        });
      },
    });

    return () => {
      triggers.forEach((st) => st.kill());
    };
  }, [scopeRef, reducedMotion]);
}
