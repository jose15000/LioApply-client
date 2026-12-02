export const MOTION_CONFIG = {
  enabled: {
    ditherShader: true,
    heroEntrance: true,
    countUp: true,
    halftoneSphere: true,
    reveal: true,
    asciiGalaxy: true,
    scrubBanner: true,
    impactToggle: true,
    scrollSpy: true,
  },
  dprMax: 2,
  hero: {
    titleDuration: 1.1,
    titleEase: "power4.out",
    titleStagger: 0.12,
    titleDelay: 0.15,
    titleYPercent: 110,
    itemsDuration: 0.8,
    itemsEase: "power3.out",
    itemsStagger: 0.08,
    itemsDelay: 0.5,
    itemsY: 20,
  },
  ditherShader: {
    pixelSizeCss: 4,
    timeScale: 0.05,
    staticTime: 6,
    mouseLerp: 0.12,
    mouseRadius: 0.24,
    spreadRadius: 0.38,
    spreadDecay: 1.15,
  },
  countUp: {
    duration: 1.6,
    ease: "power2.out",
    start: "top 92%",
  },
  halftoneSphere: {
    dotColor: "#0B1F5C",
    minSpacing: 6,
    spacingDivisor: 150,
    centerXRatio: 0.52,
    centerYRatio: 0.62,
    radiusRatio: 0.62,
    coreEmptyRatio: 0.22,
    lightSpeed: 0.5,
    bandWaveSpeed: 30,
    staticTime: 1.2,
  },
  asciiGalaxy: {
    cellWidth: 10,
    cellHeight: 14,
    armCount: 2,
    twist: 5.8,
    spinSpeed: 0.35,
    charCycleSpeed: 2.2,
    chars: [".", ":", ";", "+", "*", "#", "%", "@"],
    staticTime: 1.5,
  },
  reveal: {
    start: "top 90%",
    duration: 0.8,
    ease: "power3.out",
    y: 36,
    stagger: 0.09,
  },
  scrubBanner: {
    start: "top 95%",
    end: "center 45%",
    enterOffsetX: 180,
    scrub: 0.6,
  },
  impactToggle: {
    duration: 0.9,
    ease: "power3.out",
  },
  copyCommand: {
    feedbackDurationMs: 1600,
  },
  accordion: {
    durationMs: 350,
  },
  scrollSpy: {
    start: "top 50%",
    end: "bottom 50%",
  },
} as const;

export interface ImpactModeData {
  label: string;
  score: number;
  scoreLabel: string;
  sub1Value: string;
  sub1Label: string;
  sub2Value: string;
  sub2Label: string;
  accentMint: boolean;
}

export const IMPACT_MODES: Record<"lio" | "manual", ImpactModeData> = {
  lio: {
    label: "Com LioApply",
    score: 86,
    scoreLabel: "COMPATIBILIDADE MÉDIA ATS",
    sub1Value: "<50ms",
    sub1Label: "COMPILAÇÃO TYPST PDF",
    sub2Value: "1 / hora",
    sub2Label: "DIGEST ANTI-SPAM CRON",
    accentMint: true,
  },
  manual: {
    label: "Manual",
    score: 41,
    scoreLabel: "COMPATIBILIDADE MÉDIA ATS",
    sub1Value: "~20 min",
    sub1Label: "EDIÇÃO MANUAL DE CV",
    sub2Value: "20 abas",
    sub2Label: "BUSCA DIÁRIA EM PORTAIS",
    accentMint: false,
  },
};
