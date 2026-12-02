import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { IMPACT_MODES, MOTION_CONFIG } from "@/motion/motion.config";
import { useReducedMotion } from "@/motion/useReducedMotion";

export function ImpactToggle() {
  const [mode, setMode] = useState<"lio" | "manual">("lio");
  const reducedMotion = useReducedMotion();
  const numberRef = useRef<HTMLSpanElement | null>(null);
  const scoreObjRef = useRef({ value: IMPACT_MODES.lio.score });
  const active = IMPACT_MODES[mode];

  useEffect(() => {
    const el = numberRef.current;
    if (!el) return;

    if (reducedMotion || !MOTION_CONFIG.enabled.impactToggle) {
      scoreObjRef.current.value = active.score;
      el.textContent = String(active.score);
      return;
    }

    const tween = gsap.to(scoreObjRef.current, {
      value: active.score,
      duration: MOTION_CONFIG.impactToggle.duration,
      ease: MOTION_CONFIG.impactToggle.ease,
      overwrite: "auto",
      onUpdate: () => {
        el.textContent = String(Math.round(scoreObjRef.current.value));
      },
    });

    return () => {
      tween.kill();
    };
  }, [active.score, reducedMotion]);

  return (
    <div className="lg:col-span-6 flex flex-col">
      <div className="p-7 md:p-11 flex flex-col items-center justify-center text-center border-b border-dash-dark">
        <div
          role="group"
          aria-label="Comparar fluxo com LioApply ou manual"
          className="inline-flex bg-[#050B1F] border border-[#8DB8FF]/25 p-1 mb-6"
        >
          {(["lio", "manual"] as const).map((key) => {
            const isPressed = mode === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isPressed}
                onClick={() => setMode(key)}
                className={`px-4 py-1.5 font-sans text-xs font-semibold transition-colors cursor-pointer ${
                  isPressed
                    ? "bg-white text-[#050B1F]"
                    : "text-[#9AA8D6] hover:text-white"
                }`}
              >
                {IMPACT_MODES[key].label}
              </button>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className={`font-display font-extrabold text-6xl sm:text-7xl leading-none tracking-[-0.04em] mb-2 transition-colors ${
            active.accentMint ? "text-[#5CF2C4]" : "text-[#9AA8D6]"
          }`}
        >
          <span ref={numberRef}>{active.score}</span>%
        </div>
        <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8DB8FF] mb-6">
          {active.scoreLabel}
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/guia"
            className="btn-lift inline-flex items-center justify-center h-9 px-4 bg-[#2450E6] hover:bg-[#2E5CF5] text-white text-xs font-semibold"
          >
            Começar grátis
          </Link>
          <Link
            to="/guia#rodar"
            className="btn-outline-invert inline-flex items-center justify-center h-9 px-4 border border-[#8DB8FF]/40 text-[#E8EEFF] text-xs font-medium"
          >
            Ver CLI
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 flex-1">
        <div className="p-6 md:p-8 border-r border-dash-dark flex flex-col justify-center">
          <div className="font-display font-extrabold text-2xl md:text-3xl text-white mb-1">
            {active.sub1Value}
          </div>
          <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#9AA8D6]">
            {active.sub1Label}
          </div>
        </div>
        <div className="p-6 md:p-8 flex flex-col justify-center">
          <div className="font-display font-extrabold text-2xl md:text-3xl text-white mb-1">
            {active.sub2Value}
          </div>
          <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#9AA8D6]">
            {active.sub2Label}
          </div>
        </div>
      </div>
    </div>
  );
}
