import { useEffect, useRef } from "react";
import { MOTION_CONFIG } from "@/motion/motion.config";
import { subscribeRaf } from "@/motion/rafLoop";
import { useReducedMotion } from "@/motion/useReducedMotion";

interface HalftoneSphereProps {
  className?: string;
}

/**
 * Halftone Planet with Ring (Canvas 2D)
 * Matches the Figcraft design: crisp square halftone pixels in Navy (#0B1F5C)
 * and Cobalt (#3E6BFF) forming a shaded planet with an empty upper-left highlight
 * and a tilted elliptical orbital ring passing behind and in front of the sphere.
 */
export function HalftoneSphere({ className = "" }: HalftoneSphereProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !MOTION_CONFIG.enabled.halftoneSphere) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cfg = MOTION_CONFIG.halftoneSphere;
    let dpr = Math.min(window.devicePixelRatio || 1, MOTION_CONFIG.dprMax);
    let cssWidth = 1;
    let cssHeight = 1;

    const draw = (timeSec: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssWidth, cssHeight);

      const spacing = Math.max(cfg.minSpacing, Math.round(cssWidth / cfg.spacingDivisor));
      const cx = cssWidth * 0.5;
      const cy = cssHeight * 0.52;
      const planetR = Math.min(cssHeight * 0.44, cssWidth * 0.14);

      // Tilted ring plane geometry (diagonal sweep from bottom-left to top-right, like Figcraft)
      const tilt = -0.52; // ~ -30 deg
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const ringInner = planetR * 1.28;
      const ringOuter = planetR * 3.6;
      const ringSquash = 0.27; // perspective foreshortening of the ring ellipse

      // Slowly oscillating light direction (upper-left highlight, bottom-right deep crescent)
      const lightPhase = Math.sin(timeSec * cfg.lightSpeed) * 0.22;
      const lxRaw = -0.58 + lightPhase;
      const lyRaw = -0.45 + Math.cos(timeSec * cfg.lightSpeed) * 0.1;
      const lzRaw = 0.68;
      const lLen = Math.hypot(lxRaw, lyRaw, lzRaw) || 1;
      const lx = lxRaw / lLen;
      const ly = lyRaw / lLen;
      const lz = lzRaw / lLen;

      // Specular empty core position on upper-left of planet
      const specX = cx - planetR * 0.28 + lightPhase * planetR * 0.25;
      const specY = cy - planetR * 0.22;
      const specR = planetR * 0.28;

      const orbitAngle = timeSec * 0.45;

      // Batch squares by flat color (zero gradients!)
      const navySquares: [number, number, number][] = [];
      const cobaltSquares: [number, number, number][] = [];

      for (let y = spacing * 0.5; y < cssHeight; y += spacing) {
        const dy = y - cy;

        for (let x = spacing * 0.5; x < cssWidth; x += spacing) {
          const dx = x - cx;
          const dist = Math.hypot(dx, dy);

          // Transform into tilted ring coordinates
          const rx = dx * cosT - dy * sinT;
          const ry = dx * sinT + dy * cosT;
          const ringY = ry / ringSquash;
          const ringR = Math.hypot(rx, ringY);
          const inRing = ringR >= ringInner && ringR <= ringOuter;
          // Front half of the tilted ring has ry > 0 (below planet equator), back half has ry <= 0
          const isFrontRing = ry > 0;

          const inPlanet = dist <= planetR;

          // Case 1: Front half of ring occludes the planet
          if (inRing && isFrontRing) {
            const normRing = (ringR - ringInner) / (ringOuter - ringInner);
            const angle = Math.atan2(ringY, rx) - orbitAngle;
            // Concentric Cassini-style ring bands + subtle orbital grain
            const band =
              0.55 +
              0.35 * Math.sin(normRing * Math.PI * 6 + timeSec * 1.1) +
              0.15 * Math.cos(angle * 8);
            const edgeFade = Math.sin(normRing * Math.PI);
            const density = Math.max(0, Math.min(1, band * (0.35 + 0.65 * edgeFade)));
            if (density > 0.14) {
              const size = Math.max(1.4, density * spacing * 0.72);
              navySquares.push([x, y, size]);
            }
            continue;
          }

          // Case 2: Planet body (occludes back half of ring)
          if (inPlanet) {
            const specDist = Math.hypot(x - specX, y - specY);
            if (specDist < specR) {
              // Empty bright highlight hole matching Figcraft
              continue;
            }

            const nx = dx / planetR;
            const ny = dy / planetR;
            const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
            const diffuse = nx * lx + ny * ly + nz * lz;

            if (diffuse < 0.08) {
              // Deep shadow crescent on bottom-right in solid Navy
              const shadowStrength = Math.min(1, (0.22 - diffuse) / 0.85);
              const size = Math.max(2, (0.45 + shadowStrength * 0.58) * spacing);
              navySquares.push([x, y, size]);
            } else {
              // Lit hemisphere in crisp Cobalt squares
              const litShade = 1 - Math.min(1, diffuse);
              const specFade = Math.min(1, (specDist - specR) / (planetR * 0.14));
              const size = Math.max(1.5, (0.28 + litShade * 0.44) * spacing * specFade);
              cobaltSquares.push([x, y, size]);
            }
            continue;
          }

          // Case 3: Back half of ring (outside planet silhouette)
          if (inRing) {
            const normRing = (ringR - ringInner) / (ringOuter - ringInner);
            const angle = Math.atan2(ringY, rx) - orbitAngle;
            const band =
              0.5 +
              0.35 * Math.sin(normRing * Math.PI * 6 + timeSec * 1.1) +
              0.15 * Math.cos(angle * 8);
            const edgeFade = Math.sin(normRing * Math.PI);
            const density = Math.max(0, Math.min(1, band * (0.3 + 0.65 * edgeFade)));
            if (density > 0.14) {
              const size = Math.max(1.3, density * spacing * 0.64);
              navySquares.push([x, y, size]);
            }
          }
        }
      }

      // Draw Cobalt lit-side squares
      ctx.fillStyle = "#3E6BFF";
      for (let i = 0; i < cobaltSquares.length; i++) {
        const [x, y, s] = cobaltSquares[i];
        ctx.fillRect(x - s * 0.5, y - s * 0.5, s, s);
      }

      // Draw Navy shadow crescent & ring squares
      ctx.fillStyle = cfg.dotColor;
      for (let i = 0; i < navySquares.length; i++) {
        const [x, y, s] = navySquares[i];
        ctx.fillRect(x - s * 0.5, y - s * 0.5, s, s);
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
      className={`block w-full h-48 sm:h-64 md:h-72 pointer-events-none select-none ${className}`}
    />
  );
}
