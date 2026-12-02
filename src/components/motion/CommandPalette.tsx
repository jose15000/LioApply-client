import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

export interface PaletteEntry {
  title: string;
  section: string;
  to: string;
}

const DEFAULT_ENTRIES: PaletteEntry[] = [
  { title: "Visão Geral & Arquitetura", section: "Home", to: "/#arquitetura" },
  { title: "Ecossistema @lioapply/*", section: "SDK", to: "/#pacotes" },
  { title: "Impacto Real & CLI", section: "CLI", to: "/#impacto" },
  { title: "Quick Start (em 5 minutos)", section: "Guia", to: "/guia" },
  { title: "Configurar Provedor de IA (.env)", section: "Guia", to: "/guia#env" },
  { title: "Subir Docker e Rodar CLI", section: "Guia", to: "/guia#rodar" },
  { title: "HTTP Endpoints (--listen)", section: "API", to: "/api#endpoints" },
  { title: "SDK Programático @lioapply/*", section: "SDK", to: "/api#sdk" },
  { title: "Servidor MCP (stdio)", section: "MCP", to: "/api#mcp" },
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  entries?: PaletteEntry[];
}

export function CommandPalette({
  open,
  onClose,
  entries = DEFAULT_ENTRIES,
}: CommandPaletteProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filtered = entries.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.section.toLowerCase().includes(query.toLowerCase())
  );

  const safeIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActiveIndex(0);

    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'input, button, a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const selectItem = (item: PaletteEntry) => {
    navigate(item.to);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-[#050B1F]/85 flex items-start justify-center pt-24 px-4"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Buscar na documentação"
        className="w-full max-w-lg bg-[#0A153D] border border-[#8DB8FF]/45"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 h-12 border-b border-[#8DB8FF]/20">
          <Search className="w-4 h-4 text-[#8DB8FF] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                if (filtered.length > 0) {
                  setActiveIndex((prev) => (prev + 1) % filtered.length);
                }
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                if (filtered.length > 0) {
                  setActiveIndex(
                    (prev) => (prev - 1 + filtered.length) % filtered.length
                  );
                }
              } else if (e.key === "Enter" && filtered[safeIndex]) {
                e.preventDefault();
                selectItem(filtered[safeIndex]);
              }
            }}
            placeholder="Buscar guias, endpoints, pacotes @lioapply/*..."
            aria-label="Filtrar páginas da documentação"
            className="flex-1 bg-transparent text-sm text-white placeholder:text-[#9AA8D6] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-[10px] px-1.5 py-0.5 bg-[#050B1F] text-[#8DB8FF] border border-[#8DB8FF]/25 cursor-pointer hover:text-white"
          >
            ESC
          </button>
        </div>

        <div
          role="listbox"
          aria-label="Resultados da busca"
          className="max-h-72 overflow-y-auto divide-y divide-[#8DB8FF]/12"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-6 text-center font-mono text-xs text-[#9AA8D6]">
              Nenhum resultado encontrado para &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={`${item.section}-${item.to}`}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => selectItem(item)}
                  className={`w-full px-4 py-3 flex items-center justify-between text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#2450E6] text-white"
                      : "text-[#D5E1FF] hover:bg-[#0B1F5C]"
                  }`}
                >
                  <span className="text-sm font-medium">{item.title}</span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border ${
                      isSelected
                        ? "bg-[#050B1F] text-[#5CF2C4] border-[#5CF2C4]/40"
                        : "bg-[#050B1F] text-[#8DB8FF] border-[#8DB8FF]/20"
                    }`}
                  >
                    {item.section}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
