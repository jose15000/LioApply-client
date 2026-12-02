import { useEffect, useRef } from "react";
import { MOTION_CONFIG } from "@/motion/motion.config";
import { subscribeRaf } from "@/motion/rafLoop";
import { useReducedMotion } from "@/motion/useReducedMotion";

interface AsciiGalaxyProps {
  className?: string;
}

const PALETTE = ["#162E7A", "#2450E6", "#5E8EFF", "#8DB8FF", "#D5E1FF"];

/**
 * Spiral ASCII Galaxy (Canvas 2D)
 * Two-arm logarithmic spiral galaxy projected onto a wide tilted galactic plane,
 * rendered with crisp rotating & shimmering monospace ASCII characters on #050B1F.
 */
export function AsciiGalaxy({ className = "" }: AsciiGalaxyProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !MOTION_CONFIG.enabled.asciiGalaxy) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cfg = MOTION_CONFIG.asciiGalaxy;
    let dpr = Math.min(window.devicePixelRatio || 1, MOTION_CONFIG.dprMax);
    let cssWidth = 1;
    let cssHeight = 1;

    const draw = (timeSec: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#050B1F";
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      const cw = cfg.cellWidth;
      const ch = cfg.cellHeight;
      const cols = Math.ceil(cssWidth / cw);
      const rows = Math.ceil(cssHeight / ch);

      const cx = cssWidth * 0.5;
      const cy = cssHeight * 0.5;
      // Wide perspective-tilted galactic disk matching Figcraft proportions
      const rx = Math.max(1, cssWidth * 0.44);
      const ry = Math.max(1, cssHeight * 0.34);

      const tilt = -0.14;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      ctx.font = `700 ${Math.round(ch * 0.8)}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const spin = timeSec * cfg.spinSpeed;
      const charPhase = timeSec * cfg.charCycleSpeed;
      const chars = cfg.chars;

      for (let row = 0; row < rows; row++) {
        const y = row * ch + ch * 0.5;
        const dy = y - cy;

        for (let col = 0; col < cols; col++) {
          const x = col * cw + cw * 0.5;
          const dx = x - cx;

          // Rotate screen coords slightly and squash Y to form tilted disk plane
          const gx = (dx * cosT - dy * sinT) / rx;
          const gy = (dx * sinT + dy * cosT) / ry;

          const r = Math.hypot(gx, gy);
          if (r > 1.55) continue;

          const theta = Math.atan2(gy, gx);

          // Crisp, pre-wound 2-arm spiral density wave (visible immediately from frame 0)
          // Constant pattern rotation keeps the spiral shape consistent instead of winding over time
          const spiralWind = r * cfg.twist + Math.log(r + 0.16) * 3.2;
          const phase = theta * cfg.armCount - spiralWind - spin * cfg.armCount;
          const armWave = 0.5 + 0.5 * Math.cos(phase);
          // High exponent carves clean dark abyss gaps between the spiral arms
          const armMask = Math.pow(armWave, 4.0);

          // Subtle galactic bar / core glow (flat thresholded, no gradient!)
          const core = Math.exp(-r * r * 14.0) * 0.72;
          // Radial fade at outer edge
          const outerFade = Math.max(0, Math.min(1, (1.55 - r) / 0.55));
          // Inner hole softens slightly so the 2 arms clearly emerge from the center
          const innerTrim = Math.min(1, r / 0.12);

          // Deterministic star-twinkle so ASCII characters visibly cycle along the arms
          const hash = Math.sin(col * 127.1 + row * 311.7) * 43758.5453;
          const seed = hash - Math.floor(hash);
          const twinkle = 0.5 + 0.5 * Math.sin(charPhase + seed * Math.PI * 2 + r * 5.0);

          const intensity = Math.min(
            1,
            (armMask * innerTrim * 0.95 + core) * outerFade
          );

          // Hard threshold keeps dark space between arms super clean
          if (intensity < 0.18) continue;

          const modulated = Math.min(
            1,
            Math.max(0, intensity + (twinkle - 0.5) * 0.22)
          );

          const charIndex = Math.min(
            chars.length - 1,
            Math.floor(modulated * chars.length)
          );
          const colorIndex = Math.min(
            PALETTE.length - 1,
            Math.floor(modulated * PALETTE.length)
          );

          ctx.fillStyle = PALETTE[colorIndex];
          ctx.fillText(chars[charIndex], x, y);
        }
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, MOTION_CONFIG.dprMax);
      const rect = canvas.getBoundingClientRect();
      cssWidth = Math.max(1, rect.width);
      cssHeight = Math.max(1, rect.height);
      const pxW = Math.floor(cssWidth * dpr);
      const pxH = Math.floor(cssHeight * dpr);
      if (canvas.width !== pxW || canvas.height !== pxH) {
        canvas.width = pxW;
        canvas.height = pxH;
      }
      draw(reducedMotion ? cfg.staticTime : performance.now() * 0.001);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let unsubscribeRaf: (() => void) | null = null;
    const startLoop = () => {
      if (reducedMotion || unsubscribeRaf) return;
      unsubscribeRaf = subscribeRaf((timeSec) => {
        draw(timeSec);
      });
    };
    const stopLoop = () => {
      if (unsubscribeRaf) {
        unsubscribeRaf();
        unsubscribeRaf = null;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          if (reducedMotion) {
            draw(cfg.staticTime);
          } else {
            startLoop();
          }
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full pointer-events-none select-none ${className}`}
    />
  );
}
