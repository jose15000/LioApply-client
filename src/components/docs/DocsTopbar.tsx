import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Search, X } from "lucide-react";
import { LioLockup } from "./LioBrand";
import { CommandPalette } from "@/components/motion/CommandPalette";
import { useScrollSpy, type ScrollSpySection } from "@/hooks/useScrollSpy";

const NAV_ITEMS = [
  { key: "guia", label: "Guia", to: "/guia" },
  { key: "sdk", label: "SDK", to: "/api#sdk" },
  { key: "cli", label: "CLI", to: "/guia#rodar" },
  { key: "api", label: "API", to: "/api" },
  { key: "mcp", label: "MCP", to: "/api#mcp" },
] as const;

const HOME_SPY_SECTIONS: readonly ScrollSpySection[] = [
  { id: "arquitetura", navKey: "guia" },
  { id: "pacotes", navKey: "sdk" },
  { id: "impacto", navKey: "cli" },
];

export function DocsTopbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const isHome = location.pathname === "/";
  const spyActive = useScrollSpy(HOME_SPY_SECTIONS, isHome);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isNavActive = (key: string, to: string) => {
    if (isHome) {
      return spyActive === key;
    }
    const [path, hash] = to.split("#");
    if (hash) {
      return location.pathname === path && location.hash === `#${hash}`;
    }
    return location.pathname === path && !location.hash;
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#050B1F] border-b border-[#8DB8FF]/18">
        <div className="max-w-[1440px] mx-auto px-5 md:px-11 h-16 flex items-center justify-between gap-4">
          {/* Left: Brand + Docs v1.0 */}
          <div className="flex items-center gap-3">
            <Link to="/" className="hover:opacity-90 transition-opacity">
              <LioLockup iconSize={26} textClassName="text-[17px]" />
            </Link>
            <span className="inline-flex items-center px-2 py-0.5 bg-[#5CF2C4] text-[#04261D] font-mono text-[11px] font-semibold tracking-tight">
              Docs v1.0
            </span>
          </div>

          {/* Center: Nav with A12 ScrollSpy cobalt underline */}
          <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7 h-full">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.key, item.to);
              return (
                <Link
                  key={item.key}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`relative h-full inline-flex items-center text-[13px] font-medium transition-colors border-b-2 ${
                    active
                      ? "text-white font-semibold border-[#2450E6]"
                      : "text-[#9AA8D6] hover:text-white border-transparent"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Search + GitHub */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Abrir busca na documentação (Ctrl+K ou Cmd+K)"
              className="flex items-center justify-between w-52 h-9 px-3 bg-[#0A153D] border border-[#8DB8FF]/20 text-[#9AA8D6] hover:border-[#8DB8FF]/55 hover:text-[#D5E1FF] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 text-xs">
                <Search className="w-3.5 h-3.5 text-[#8DB8FF]" aria-hidden="true" />
                Buscar na doc...
              </span>
              <kbd className="px-1.5 py-0.5 bg-[#0B1F5C] text-[#8DB8FF] font-mono text-[10px]">
                ⌘K
              </kbd>
            </button>
            <a
              href="https://github.com/LioApply/LioApply"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-invert inline-flex items-center justify-center h-9 px-4 border border-[#8DB8FF]/45 bg-[#050B1F] text-white text-xs font-medium"
            >
              GitHub
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-[#D5E1FF] hover:text-white border border-[#8DB8FF]/25 cursor-pointer"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#8DB8FF]/20 bg-[#050B1F] px-5 py-4 flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm text-[#D5E1FF] hover:text-white font-medium"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen(true);
                }}
                className="flex-1 h-9 px-3 bg-[#0A153D] border border-[#8DB8FF]/25 text-xs text-[#9AA8D6] text-left cursor-pointer"
              >
                Buscar na doc...
              </button>
              <a
                href="https://github.com/LioApply/LioApply"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-4 inline-flex items-center border border-[#8DB8FF]/45 text-xs text-white"
              >
                GitHub
              </a>
            </div>
          </div>
        )}
      </header>

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
