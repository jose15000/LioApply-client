import { Link, useLocation } from "react-router-dom";

interface SidebarGroup {
  title: string;
  items: { label: string; to: string; matchKey: string }[];
}

const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    title: "COMEÇANDO",
    items: [
      { label: "Introdução", to: "/", matchKey: "intro" },
      { label: "Quick Start", to: "/guia", matchKey: "quickstart" },
      { label: "Configuração YAML", to: "/guia#clonar", matchKey: "yaml" },
      { label: "Variáveis .env", to: "/guia#env", matchKey: "env" },
    ],
  },
  {
    title: "PACOTES",
    items: [
      { label: "@lioapply/core", to: "/api#sdk", matchKey: "core" },
      { label: "@lioapply/providers", to: "/api#sdk", matchKey: "providers" },
      { label: "@lioapply/cv", to: "/api#sdk", matchKey: "cv" },
      { label: "@lioapply/mcp", to: "/api#mcp", matchKey: "mcp" },
    ],
  },
  {
    title: "REFERÊNCIA",
    items: [
      { label: "Comandos CLI", to: "/guia#rodar", matchKey: "cli" },
      { label: "HTTP API", to: "/api", matchKey: "http-api" },
      { label: "Webhook Evolution", to: "/api#endpoints", matchKey: "webhook" },
      { label: "Arquitetura & Regras", to: "/#arquitetura", matchKey: "arch" },
    ],
  },
];

interface DocsSidebarProps {
  activeKey: string;
}

export function DocsSidebar({ activeKey }: DocsSidebarProps) {
  const location = useLocation();

  return (
    <aside className="hidden lg:block w-60 shrink-0 border-r border-dash-dark py-10 px-6">
      <div className="sticky top-24 space-y-8">
        {SIDEBAR_GROUPS.map((group) => (
          <div key={group.title}>
            <h4 className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#8DB8FF] mb-3 px-2.5">
              {group.title}
            </h4>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const isActive =
                  item.matchKey === activeKey ||
                  (location.pathname + location.hash === item.to &&
                    item.to.includes("#"));
                return (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className={`block px-2.5 py-2 text-[13px] transition-colors ${
                        isActive
                          ? "bg-[#152B6E] text-white font-semibold border-l-2 border-[#8DB8FF]"
                          : "text-[#9AA8D6] hover:text-white hover:bg-[#0B1F5C]/50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
