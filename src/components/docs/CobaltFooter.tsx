import { Link } from "react-router-dom";
import { LioLockup } from "./LioBrand";

const FOOTER_COLUMNS = [
  {
    title: "Guia",
    links: [
      { label: "Introdução", to: "/" },
      { label: "Quick Start", to: "/guia" },
      { label: "YAML & .env", to: "/guia#env" },
    ],
  },
  {
    title: "Pacotes",
    links: [
      { label: "@lioapply/core", to: "/api#sdk" },
      { label: "@lioapply/providers", to: "/api#sdk" },
      { label: "@lioapply/cv", to: "/api#sdk" },
    ],
  },
  {
    title: "Referência",
    links: [
      { label: "Comandos CLI", to: "/guia#rodar" },
      { label: "HTTP API", to: "/api" },
      { label: "MCP stdio", to: "/api#mcp" },
    ],
  },
  {
    title: "Projeto",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/LioApply/LioApply",
      },
      {
        label: "Licença MIT",
        href: "https://github.com/LioApply/LioApply/blob/main/LICENSE",
      },
      {
        label: "Contribuir",
        href: "https://github.com/LioApply/LioApply/issues",
      },
    ],
  },
];

export function CobaltFooter() {
  return (
    <footer className="bg-[#2450E6] text-white">
      <div className="max-w-[1440px] mx-auto px-5 md:px-11 pt-8 pb-10">
        {/* Top Install Bar */}
        <div className="bg-[#050B1F] p-1.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 mb-8">
          <div className="flex-1 bg-[#2450E6] px-4 py-3 font-mono text-xs text-[#D5E1FF] truncate">
            github.com/LioApply/LioApply — pnpm install
          </div>
          <Link
            to="/guia"
            className="btn-lift inline-flex items-center justify-center px-6 py-3 bg-[#5CF2C4] text-[#04261D] font-sans text-xs font-bold hover:bg-[#76F7D0] shrink-0"
          >
            Começar agora →
          </Link>
        </div>

        {/* 4-column Links Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-dash-cobalt">
          {FOOTER_COLUMNS.map((col, idx) => (
            <div
              key={col.title}
              className={`py-7 px-4 md:px-6 ${
                idx < FOOTER_COLUMNS.length - 1
                  ? "lg:border-r border-dash-cobalt"
                  : ""
              }`}
            >
              <h3 className="font-display font-bold text-sm text-white mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between text-xs font-mono text-[#D5E1FF]"
                  >
                    {"to" in item ? (
                      <Link
                        to={item.to}
                        className="footer-link-slide hover:text-white"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-link-slide hover:text-white"
                      >
                        {item.label}
                      </a>
                    )}
                    <span className="text-[#8DB8FF] select-none">+</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Brand Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 pt-8 items-center gap-6">
          <div className="md:col-span-2 md:border-r border-dash-cobalt md:pr-8">
            <Link to="/">
              <LioLockup
                iconSize={56}
                variant="white"
                textClassName="text-4xl md:text-5xl"
              />
            </Link>
          </div>
          <div className="md:pl-4 space-y-1.5">
            <p className="font-display font-bold text-sm text-white">
              LioApply Open-Source
            </p>
            <p className="font-mono text-[11px] text-[#D5E1FF]">
              NestJS · Drizzle · System-One · Typst PDF
            </p>
            <p className="font-mono text-[11px] text-[#8DB8FF]">
              Chapado, sem degradê · Claro &amp; Escuro
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
