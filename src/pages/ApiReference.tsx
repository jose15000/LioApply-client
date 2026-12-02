import { ArrowUpRight } from "lucide-react";
import { DocsTopbar } from "@/components/docs/DocsTopbar";
import { DocsSidebar } from "@/components/docs/DocsSidebar";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { CobaltFooter } from "@/components/docs/CobaltFooter";

const ENDPOINTS = [
  {
    method: "GET",
    path: "/",
    desc: "Health check da instância listener (AppService.getHello).",
    highlight: false,
  },
  {
    method: "POST",
    path: "/instance/create",
    desc: "Cria nova instância WhatsApp na Evolution API (CreateInstanceDto).",
    highlight: false,
  },
  {
    method: "GET",
    path: "/instance/connect/:instanceName",
    desc: "Retorna status de conexão e QR Code da instância.",
    highlight: false,
  },
  {
    method: "POST",
    path: "/message/sendText/:instanceName",
    desc: "Envia mensagem de texto formatada para um contato WhatsApp.",
    highlight: false,
  },
  {
    method: "POST",
    path: "/webhook/evolution",
    desc: "Recebe comandos /cv <ID|URL>, compila PDF Typst e devolve no WhatsApp.",
    highlight: true,
  },
];

const SDK_METHODS = [
  {
    tag: "CORE",
    tagColor: "text-[#8DB8FF]",
    name: "createLioApply(options)",
    desc: "Instancia scraper, classificador System-One e otimizador de CV.",
  },
  {
    tag: "CORE",
    tagColor: "text-[#8DB8FF]",
    name: "searchAndClassify(queries)",
    desc: "Busca nos providers, deduplica e retorna apenas vagas aprovadas.",
  },
  {
    tag: "CV",
    tagColor: "text-[#5CF2C4]",
    name: "typstCvEngine(options)",
    desc: "Adapta cv.base.yaml à vaga e compila PDF via Typst em ~50ms.",
  },
];

const SDK_CODE = `import { createLioApply } from '@lioapply/core';
import { linkedin, remotar } from '@lioapply/providers';

const lio = createLioApply({
  providers: [linkedin(), remotar()],
  classifier: { provider: 'auto' },
});

const approved = await lio.searchAndClassify({
  queries: ['Full Stack Júnior', 'Node.js'],
  minScore: 0.5,
});`;

const MCP_CODE = `{
  "mcpServers": {
    "lioapply": {
      "command": "pnpm",
      "args": ["run", "mcp"]
    }
  }
}`;

export default function ApiReference() {
  return (
    <div className="min-h-screen bg-[#060D2B] text-white flex flex-col">
      <DocsTopbar />

      <div className="flex-1 max-w-[1440px] w-full mx-auto flex">
        <DocsSidebar activeKey="http-api" />

        <main className="flex-1 min-w-0 px-5 md:px-12 py-10 md:py-12">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs text-[#8DB8FF] tracking-[0.08em]">
              [ Referência · API &amp; SDK ]
            </span>
            <span className="font-mono text-xs text-[#8DB8FF]">+</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-[54px] leading-none tracking-[-0.03em] text-white mb-5">
            API &amp; SDK Reference
          </h1>

          <p className="font-sans text-[15px] md:text-base leading-[1.65] text-[#D5E1FF] max-w-2xl mb-10">
            Endpoints HTTP do modo listener (pnpm run listen), SDK programático
            TypeScript e servidor MCP oficial.
          </p>

          {/* 01 / HTTP ENDPOINTS */}
          <section id="endpoints" className="mb-12 scroll-mt-24">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8DB8FF] mb-4">
              01 / HTTP ENDPOINTS (NODE DIST/MAIN.JS --LISTEN)
            </h2>

            <div className="border border-dash-dark overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-dash-dark bg-[#0A153D]/60">
                    <th className="py-3.5 px-4 font-mono text-[10px] tracking-[0.14em] uppercase text-[#8DB8FF] w-28 border-r border-dash-dark">
                      MÉTODO
                    </th>
                    <th className="py-3.5 px-5 font-mono text-[10px] tracking-[0.14em] uppercase text-[#8DB8FF] w-72 border-r border-dash-dark">
                      ENDPOINT
                    </th>
                    <th className="py-3.5 px-5 font-mono text-[10px] tracking-[0.14em] uppercase text-[#8DB8FF]">
                      <div className="flex items-center justify-between">
                        <span>DESCRIÇÃO</span>
                        <span>+</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ENDPOINTS.map((ep, idx) => (
                    <tr
                      key={ep.path}
                      className={
                        idx < ENDPOINTS.length - 1
                          ? "border-b border-dash-dark"
                          : ""
                      }
                    >
                      <td className="py-4 px-4 border-r border-dash-dark">
                        <span
                          className={`inline-flex items-center justify-center px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                            ep.method === "GET"
                              ? "bg-[#8DB8FF] text-[#050B1F]"
                              : "bg-[#2450E6] text-white"
                          }`}
                        >
                          {ep.method}
                        </span>
                      </td>
                      <td
                        className={`py-4 px-5 font-mono text-xs border-r border-dash-dark ${
                          ep.highlight
                            ? "text-[#5CF2C4] font-semibold"
                            : "text-[#E8EEFF]"
                        }`}
                      >
                        {ep.path}
                      </td>
                      <td className="py-4 px-5 font-sans text-xs md:text-[13px] text-[#9AA8D6]">
                        {ep.desc}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 02 / SDK PROGRAMÁTICO */}
          <section id="sdk" className="mb-12 scroll-mt-24">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8DB8FF] mb-4">
              02 / SDK PROGRAMÁTICO (@LIOAPPLY/*)
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-5 flex flex-col gap-4">
                {SDK_METHODS.map((m) => (
                  <div
                    key={m.name}
                    className="bg-[#0A153D] border border-[#8DB8FF]/20 p-5 flex-1"
                  >
                    <div
                      className={`font-mono text-[10px] font-semibold tracking-[0.12em] uppercase mb-1.5 ${m.tagColor}`}
                    >
                      {m.tag}
                    </div>
                    <h3 className="font-display font-bold text-base text-white mb-1.5">
                      {m.name}
                    </h3>
                    <p className="font-sans text-xs leading-relaxed text-[#9AA8D6]">
                      {m.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-7 flex">
                <CodeBlock
                  label="TYPESCRIPT — USAGE"
                  code={SDK_CODE}
                  className="w-full"
                />
              </div>
            </div>
          </section>

          {/* 03 / SERVIDOR MCP */}
          <section id="mcp" className="scroll-mt-24">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8DB8FF] mb-4">
              03 / SERVIDOR MCP
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 bg-[#2450E6] p-7 md:p-8 flex flex-col justify-between min-h-[210px]">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-block px-2.5 py-1 bg-[#5CF2C4] text-[#04261D] font-mono text-[11px] font-semibold">
                    @lioapply/mcp · stdio
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-white shrink-0" />
                </div>

                <div className="my-5">
                  <h3 className="font-display font-extrabold text-2xl md:text-3xl tracking-[-0.02em] text-white mb-2">
                    Conecte direto no seu agente.
                  </h3>
                  <p className="font-sans text-xs md:text-sm leading-relaxed text-[#D5E1FF]">
                    Execute o servidor MCP oficial via stdio para buscar vagas,
                    classificar fit semântico e gerar currículos pelo Claude,
                    Cursor ou Antigravity.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 flex">
                <CodeBlock
                  label="MCP_CONFIG.JSON"
                  code={MCP_CODE}
                  className="w-full"
                />
              </div>
            </div>
          </section>
        </main>
      </div>

      <CobaltFooter />
    </div>
  );
}
