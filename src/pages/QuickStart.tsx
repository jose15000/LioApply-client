import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { DocsTopbar } from "@/components/docs/DocsTopbar";
import { DocsSidebar } from "@/components/docs/DocsSidebar";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { CobaltFooter } from "@/components/docs/CobaltFooter";

const CLONE_CODE = `$ git clone https://github.com/LioApply/LioApply.git
$ cd LioApply && pnpm install
$ cp cv.base.example.yaml cv.base.yaml
$ cp .env.example .env`;

const ENV_CODE = `# Opções: auto | openrouter | groq | gemini | ollama | jev
CLASSIFIER_PROVIDER=auto
OPEN_ROUTER_API_KEY=sk-or-v1-...
EVOLUTION_API_URL=http://localhost:8080
WHATSAPP_NUMBER=5511999999999`;

const RUN_CODE = `$ docker compose up -d postgres evolution-api
$ pnpm run build
# Busca one-shot imediata:
$ node dist/main.js --run-now
# Ou gerar currículo ATS sob demanda:
$ pnpm run cv 42`;

export default function QuickStart() {
  return (
    <div className="min-h-screen bg-[#060D2B] text-white flex flex-col">
      <DocsTopbar />

      <div className="flex-1 max-w-[1440px] w-full mx-auto flex">
        <DocsSidebar activeKey="quickstart" />

        {/* Main Article */}
        <main className="flex-1 min-w-0 px-5 md:px-12 py-10 md:py-12">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs text-[#8DB8FF] tracking-[0.08em]">
              [ Começando · Quick Start ]
            </span>
            <span className="font-mono text-xs text-[#8DB8FF]">+</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-[54px] leading-none tracking-[-0.03em] text-white mb-5">
            Quick Start
          </h1>

          <p className="font-sans text-[15px] md:text-base leading-[1.65] text-[#D5E1FF] max-w-2xl mb-8">
            Suba o LioApply localmente em menos de 5 minutos com PostgreSQL,
            Evolution API e classificação gratuita via OpenRouter, Groq ou
            Gemini.
          </p>

          {/* Pré-requisitos */}
          <section
            id="pre-requisitos"
            className="bg-[#0A153D] border border-[#8DB8FF]/20 p-5 md:p-6 mb-10 scroll-mt-24"
          >
            <h2 className="font-display font-bold text-[15px] text-white mb-2">
              Pré-requisitos
            </h2>
            <p className="font-sans text-xs md:text-[13px] text-[#9AA8D6]">
              · Node.js 20+ e pnpm &nbsp;&nbsp;· Docker &amp; Docker Compose
              &nbsp;&nbsp;· Typst CLI instalado no sistema
            </p>
          </section>

          {/* 01 / Clonar e instalar */}
          <section id="clonar" className="mb-10 scroll-mt-24">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8DB8FF] mb-4">
              01 / CLONAR E INSTALAR
            </h2>
            <CodeBlock label="BASH" code={CLONE_CODE} />
          </section>

          {/* 02 / Configurar provedor de IA */}
          <section id="env" className="mb-10 scroll-mt-24">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8DB8FF] mb-4">
              02 / CONFIGURAR PROVEDOR DE IA (.ENV)
            </h2>
            <CodeBlock label=".ENV" code={ENV_CODE} className="mb-5" />

            {/* Dica Callout */}
            <div className="bg-[#0A153D] border border-[#5CF2C4]/70 p-5 md:p-6">
              <span className="inline-block px-2.5 py-1 bg-[#5CF2C4] text-[#04261D] font-mono text-[11px] font-semibold mb-3">
                Dica · CLASSIFIER_PROVIDER=auto
              </span>
              <p className="font-sans text-xs md:text-[13px] leading-relaxed text-[#D5E1FF]">
                Deixando em auto, o LioApply detecta automaticamente a chave
                gratuita configurada (Groq, Gemini, OpenRouter ou Jev) para
                classificar vagas em lote e gerar currículos.
              </p>
            </div>
          </section>

          {/* 03 / Subir serviços e rodar */}
          <section id="rodar" className="mb-12 scroll-mt-24">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8DB8FF] mb-4">
              03 / SUBIR SERVIÇOS E RODAR
            </h2>
            <CodeBlock label="BASH" code={RUN_CODE} />
          </section>

          {/* Prev / Next Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <Link
              to="/"
              className="bg-[#0A153D] border border-[#8DB8FF]/20 hover:border-[#8DB8FF]/50 p-5 transition-colors"
            >
              <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#8DB8FF] mb-1.5">
                ← ANTERIOR
              </div>
              <div className="font-display font-bold text-base text-white">
                Introdução
              </div>
            </Link>

            <Link
              to="/api"
              className="bg-[#0A153D] border border-[#8DB8FF]/20 hover:border-[#8DB8FF]/50 p-5 transition-colors"
            >
              <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#5CF2C4] mb-1.5">
                PRÓXIMO →
              </div>
              <div className="font-display font-bold text-base text-white">
                API &amp; SDK Reference
              </div>
            </Link>
          </div>
        </main>

        {/* Right TOC */}
        <aside className="hidden xl:block w-64 shrink-0 py-12 pr-8 pl-4">
          <div className="sticky top-24 space-y-6">
            <div>
              <h4 className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#8DB8FF] mb-3">
                NESTA PÁGINA
              </h4>
              <ul className="space-y-2.5 font-sans text-xs">
                <li>
                  <a
                    href="#pre-requisitos"
                    className="text-[#9AA8D6] hover:text-white transition-colors"
                  >
                    Pré-requisitos
                  </a>
                </li>
                <li>
                  <a
                    href="#clonar"
                    className="text-[#5CF2C4] font-semibold hover:opacity-90 transition-opacity"
                  >
                    01. Clonar e instalar
                  </a>
                </li>
                <li>
                  <a
                    href="#env"
                    className="text-[#9AA8D6] hover:text-white transition-colors"
                  >
                    02. Configurar .env
                  </a>
                </li>
                <li>
                  <a
                    href="#rodar"
                    className="text-[#9AA8D6] hover:text-white transition-colors"
                  >
                    03. Subir Docker e rodar
                  </a>
                </li>
              </ul>
            </div>

            {/* Cobalt Help Card */}
            <div className="bg-[#2450E6] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#D5E1FF]">
                  OPEN-SOURCE
                </span>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </div>
              <div>
                <h5 className="font-display font-extrabold text-lg text-white mb-1.5">
                  Precisa de ajuda?
                </h5>
                <p className="font-sans text-xs leading-relaxed text-[#D5E1FF]">
                  Abra uma issue no GitHub ou teste direto via MCP.
                </p>
              </div>
              <a
                href="https://github.com/LioApply/LioApply/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2 bg-[#050B1F] hover:bg-[#0B1F5C] text-white font-sans text-xs font-semibold transition-colors"
              >
                Abrir GitHub
              </a>
            </div>
          </div>
        </aside>
      </div>

      <CobaltFooter />
    </div>
  );
}
