type FrameSubscriber = (timeSec: number, deltaSec: number) => void;

const subscribers = new Set<FrameSubscriber>();
let rafId: number | null = null;
let lastTime = 0;

function tick(nowMs: number) {
  const nowSec = nowMs * 0.001;
  const deltaSec = lastTime === 0 ? 0.016 : Math.min(nowSec - lastTime, 0.1);
  lastTime = nowSec;

  subscribers.forEach((fn) => {
    fn(nowSec, deltaSec);
  });

  if (subscribers.size > 0) {
    rafId = window.requestAnimationFrame(tick);
  } else {
    rafId = null;
    lastTime = 0;
  }
}

export function subscribeRaf(fn: FrameSubscriber): () => void {
  subscribers.add(fn);
  if (rafId === null) {
    lastTime = 0;
    rafId = window.requestAnimationFrame(tick);
  }

  return () => {
    subscribers.delete(fn);
    if (subscribers.size === 0 && rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
      lastTime = 0;
    }
  };
}
