import { useEffect, useRef, useState } from "react";
import { MOTION_CONFIG } from "@/motion/motion.config";

interface CopyCommandProps {
  command: string;
  className?: string;
}

export function CopyCommand({ command, className = "" }: CopyCommandProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(command);
      } else {
        return;
      }
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, MOTION_CONFIG.copyCommand.feedbackDurationMs);
    } catch {
      // Clipboard API unavailable or blocked; fail gracefully
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copiar comando ${command}`}
      className={`group/cmd w-full flex items-center justify-between gap-2 bg-[#050B1F] border border-[#8DB8FF]/20 px-3 py-2.5 font-mono text-[11px] text-[#D5E1FF] hover:border-[#8DB8FF]/55 transition-colors text-left cursor-pointer ${className}`}
    >
      <span className="truncate">
        <span className="text-[#8DB8FF] select-none">$ </span>
        {command}
      </span>
      <span
        className={`shrink-0 text-[10px] uppercase tracking-[0.08em] transition-opacity ${
          copied
            ? "opacity-100 text-[#5CF2C4] font-semibold"
            : "opacity-0 group-hover/cmd:opacity-100 group-focus-visible/cmd:opacity-100 text-[#8DB8FF]"
        }`}
      >
        {copied ? "copiado" : "copiar"}
      </span>
    </button>
  );
}
