import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_CONFIG } from "@/motion/motion.config";
import { useReducedMotion } from "@/motion/useReducedMotion";

interface CountUpProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function CountUp({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: CountUpProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const numberRef = useRef<HTMLSpanElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const numberEl = numberRef.current;
    if (!container || !numberEl) return;

    if (reducedMotion || !MOTION_CONFIG.enabled.countUp) {
      numberEl.textContent = String(value);
      return;
    }

    const state = { current: 0 };
    numberEl.textContent = "0";

    const tween = gsap.to(state, {
      current: value,
      duration: MOTION_CONFIG.countUp.duration,
      ease: MOTION_CONFIG.countUp.ease,
      paused: true,
      onUpdate: () => {
        numberEl.textContent = String(Math.round(state.current));
      },
    });

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: MOTION_CONFIG.countUp.start,
      once: true,
      onEnter: () => tween.play(),
    });

    return () => {
      trigger.kill();
      tween.kill();
    };
  }, [value, reducedMotion]);

  return (
    <span ref={containerRef} data-count={value} className={className}>
      {prefix && <span>{prefix}</span>}
      <span ref={numberRef}>{value}</span>
      {suffix && <span>{suffix}</span>}
    </span>
  );
}
