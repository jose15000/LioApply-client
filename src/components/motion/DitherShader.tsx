import { useEffect, useRef } from "react";
import { MOTION_CONFIG } from "@/motion/motion.config";
import { subscribeRaf } from "@/motion/rafLoop";
import { useReducedMotion } from "@/motion/useReducedMotion";

const TRAIL_COUNT = 6;

const VERTEX_SHADER = `
attribute vec2 a;
void main() {
  gl_Position = vec4(a, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;
uniform vec2 r;
uniform float t;
uniform float px;
uniform vec3 m;
uniform vec4 tr[${TRAIL_COUNT}];

float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+vec2(3.1,1.7);a*=.5;}return s;}

void main(){
  vec2 cell=floor(gl_FragCoord.xy/px);
  vec2 uv=(cell*px)/r;
  float asp=r.x/r.y;
  vec2 p=uv*vec2(asp,1.)*2.2;
  float k=t*${MOTION_CONFIG.ditherShader.timeScale.toFixed(2)};
  vec2 q=vec2(fbm(p+k),fbm(p+vec2(5.2,1.3)-k));
  float f=fbm(p+2.5*q+k);
  float d=fract(52.9829189*fract(dot(cell,vec2(.06711056,.00583715))));

  // Direct pointer focus
  float md=length((uv-m.xy)*vec2(asp,1.));
  float spread=smoothstep(${MOTION_CONFIG.ditherShader.mouseRadius.toFixed(2)},0.,md)*m.z*0.34;

  // Expanding ripple trail as the pointer moves
  for(int i=0;i<${TRAIL_COUNT};i++){
    float life=tr[i].z;
    if(life>0.01){
      float dist=length((uv-tr[i].xy)*vec2(asp,1.));
      float rad=(1.0-life)*${MOTION_CONFIG.ditherShader.spreadRadius.toFixed(2)}+0.06;
      float ring=smoothstep(0.16,0.0,abs(dist-rad));
      float core=smoothstep(rad,0.0,dist)*0.55;
      spread=max(spread,(ring*0.85+core)*life*0.42);
    }
  }

  float v=f+(d-.5)*.45+spread;
  vec3 a=vec3(.02,.043,.12), b=vec3(.043,.12,.36), c=vec3(.14,.31,.9);
  vec3 col=v<.42?a:(v<.86?b:c);
  gl_FragColor=vec4(col,1.);
}
`;

interface DitherShaderProps {
  className?: string;
}

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function DitherShader({ className = "" }: DitherShaderProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !MOTION_CONFIG.enabled.ditherShader) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: "low-power",
    });

    if (!gl || gl.isContextLost()) return; // Fallback: solid navy background on parent

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const loc = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uR = gl.getUniformLocation(program, "r");
    const uT = gl.getUniformLocation(program, "t");
    const uP = gl.getUniformLocation(program, "px");
    const uM = gl.getUniformLocation(program, "m");
    const uTr = gl.getUniformLocation(program, "tr");

    let dpr = Math.min(window.devicePixelRatio || 1, MOTION_CONFIG.dprMax);
    let width = 1;
    let height = 1;

    const targetMouse = { x: -2, y: -2, active: 0 };
    const currentMouse = { x: -2, y: -2, active: 0 };
    const trail: TrailPoint[] = Array.from({ length: TRAIL_COUNT }, () => ({
      x: -2,
      y: -2,
      life: 0,
    }));
    const trailBuffer = new Float32Array(TRAIL_COUNT * 4);
    let trailIndex = 0;
    let lastSpawnX = -2;
    let lastSpawnY = -2;

    const draw = (timeSec: number) => {
      if (gl.isContextLost()) return;
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uR, width, height);
      gl.uniform1f(uT, timeSec);
      gl.uniform1f(uP, MOTION_CONFIG.ditherShader.pixelSizeCss * dpr);
      gl.uniform3f(uM, currentMouse.x, currentMouse.y, currentMouse.active);

      for (let i = 0; i < TRAIL_COUNT; i++) {
        trailBuffer[i * 4] = trail[i].x;
        trailBuffer[i * 4 + 1] = trail[i].y;
        trailBuffer[i * 4 + 2] = trail[i].life;
        trailBuffer[i * 4 + 3] = 0;
      }
      gl.uniform4fv(uTr, trailBuffer);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, MOTION_CONFIG.dprMax);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width * dpr));
      height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      draw(
        reducedMotion
          ? MOTION_CONFIG.ditherShader.staticTime
          : performance.now() * 0.001 + MOTION_CONFIG.ditherShader.staticTime
      );
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const parent = canvas.parentElement;
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = 1 - (e.clientY - rect.top) / rect.height;

      if (currentMouse.active < 0.01) {
        currentMouse.x = nx;
        currentMouse.y = ny;
      }
      targetMouse.x = nx;
      targetMouse.y = ny;
      targetMouse.active = 1;

      const moved = Math.hypot(nx - lastSpawnX, ny - lastSpawnY);
      if (moved > 0.045) {
        trail[trailIndex] = { x: nx, y: ny, life: 1 };
        trailIndex = (trailIndex + 1) % TRAIL_COUNT;
        lastSpawnX = nx;
        lastSpawnY = ny;
      }
    };

    const onPointerLeave = () => {
      targetMouse.active = 0;
    };

    if (!reducedMotion && parent) {
      parent.addEventListener("pointermove", onPointerMove, { passive: true });
      parent.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }

    let unsubscribeRaf: (() => void) | null = null;
    const startLoop = () => {
      if (reducedMotion || unsubscribeRaf) return;
      unsubscribeRaf = subscribeRaf((timeSec, deltaSec) => {
        const lerp = MOTION_CONFIG.ditherShader.mouseLerp;
        currentMouse.x += (targetMouse.x - currentMouse.x) * lerp;
        currentMouse.y += (targetMouse.y - currentMouse.y) * lerp;
        currentMouse.active += (targetMouse.active - currentMouse.active) * 0.09;

        const decay = deltaSec * MOTION_CONFIG.ditherShader.spreadDecay;
        for (let i = 0; i < TRAIL_COUNT; i++) {
          if (trail[i].life > 0) {
            trail[i].life = Math.max(0, trail[i].life - decay);
          }
        }

        draw(timeSec + MOTION_CONFIG.ditherShader.staticTime);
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
            draw(MOTION_CONFIG.ditherShader.staticTime);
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

    if (!reducedMotion) {
      startLoop();
    }

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      if (parent) {
        parent.removeEventListener("pointermove", onPointerMove);
        parent.removeEventListener("pointerleave", onPointerLeave);
      }
      if (!gl.isContextLost()) {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        if (!canvas.isConnected) {
          gl.getExtension("WEBGL_lose_context")?.loseContext();
        }
      }
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ imageRendering: "pixelated" }}
      className={`absolute inset-0 w-full h-full pointer-events-none select-none ${className}`}
    />
  );
}
