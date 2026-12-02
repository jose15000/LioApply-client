import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_CONFIG } from "@/motion/motion.config";

export interface ScrollSpySection {
  id: string;
  navKey: string;
}

export function useScrollSpy(
  sections: readonly ScrollSpySection[],
  enabled: boolean
): string | null {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled || !MOTION_CONFIG.enabled.scrollSpy) {
      setActiveKey(null);
      return;
    }

    const triggers: ScrollTrigger[] = [];

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (!el) return;

      const st = ScrollTrigger.create({
        trigger: el,
        start: MOTION_CONFIG.scrollSpy.start,
        end: MOTION_CONFIG.scrollSpy.end,
        onEnter: () => setActiveKey(section.navKey),
        onEnterBack: () => setActiveKey(section.navKey),
        onLeaveBack: () => {
          if (section === sections[0]) {
            setActiveKey(null);
          }
        },
      });
      triggers.push(st);
    });

    return () => {
      triggers.forEach((st) => st.kill());
    };
  }, [sections, enabled]);

  return activeKey;
}
