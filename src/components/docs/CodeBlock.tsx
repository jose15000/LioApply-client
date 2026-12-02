import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeBlockProps {
  label: string;
  code: string;
  className?: string;
}

export function CodeBlock({ label, code, className = "" }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      className={`border border-[#8DB8FF]/20 bg-[#050B1F] overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0B1F5C] border-b border-[#8DB8FF]/20">
        <span className="font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-[#8DB8FF]">
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#D5E1FF] hover:text-white transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#5CF2C4]" />
              <span className="text-[#5CF2C4]">Copiado</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 opacity-75" />
              <span>Copiar</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-5 overflow-x-auto font-mono text-[13px] leading-[1.75] text-[#D5E1FF]">
        <code>
          {code.split("\n").map((line, i) => {
            const trimmed = line.trim();
            const isComment = trimmed.startsWith("#") || trimmed.startsWith("//");
            const isPrompt = trimmed.startsWith("$ ");
            if (isComment) {
              return (
                <div key={i} className="text-[#5CF2C4]">
                  {line}
                </div>
              );
            }
            if (isPrompt) {
              return (
                <div key={i}>
                  <span className="text-[#8DB8FF] select-none">$ </span>
                  <span className="text-[#8DB8FF]">{line.slice(line.indexOf("$ ") + 2)}</span>
                </div>
              );
            }
            return (
              <div key={i} className="text-[#E8EEFF]">
                {line || " "}
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
