import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { DocsTopbar } from "@/components/docs/DocsTopbar";
import { CobaltFooter } from "@/components/docs/CobaltFooter";
import { LioLockup } from "@/components/docs/LioBrand";
import { DitherShader } from "@/components/motion/DitherShader";
import { CountUp } from "@/components/motion/CountUp";
import { HalftoneSphere } from "@/components/motion/HalftoneSphere";
import { AsciiGalaxy } from "@/components/motion/AsciiGalaxy";
import { CopyCommand } from "@/components/motion/CopyCommand";
import { ImpactToggle } from "@/components/motion/ImpactToggle";
import { Accordion } from "@/components/motion/Accordion";
import { useReveal } from "@/hooks/useReveal";
import { MOTION_CONFIG } from "@/motion/motion.config";
import { useReducedMotion } from "@/motion/useReducedMotion";

const STATS = [
  { value: 8, prefix: "", suffix: "+", label: "PROVIDERS DE VAGAS", highlight: false },
  { value: 5, prefix: "", suffix: "", label: "CLASSIFICADORES IA", highlight: false },
  { value: 50, prefix: "~", suffix: "ms", label: "COMPILAÇÃO PDF TYPST", highlight: true },
  { value: 80, prefix: "~", suffix: "%", label: "ECONOMIA DE TOKENS", highlight: false },
];

const SEARCH_STEPS = [
  {
    num: "01",
    title: "Scrapers Multi-Plataforma",
    desc: "LinkedIn, Glassdoor, Remotar, Indeed e RSS via Playwright & Apify.",
  },
  {
    num: "02",
    title: "Deduplicação Persistente",
    desc: "Normaliza título, empresa e URL canônica contra PostgreSQL.",
  },
  {
    num: "03",
    title: "System-One Batch Classifier",
    desc: "Nó probabilístico com OpenRouter, Groq, Gemini, Ollama ou Jev.",
  },
  {
    num: "04",
    title: "WhatsApp Digest com [#ID]",
    desc: "Consolida vagas aprovadas em 1 resumo único via Evolution API.",
  },
];

const CV_STEPS = [
  {
    num: "01",
    title: "Comando /cv 42 no WhatsApp",
    desc: "Webhook Evolution API ou CLI pnpm cv <ID|URL|descrição>.",
  },
  {
    num: "02",
    title: "Reescrita Focada em ATS",
    desc: "CvLlmService adapta resumo, bullets e skills do cv.base.yaml.",
  },
  {
    num: "03",
    title: "Auditoria de Credibilidade",
    desc: "Valida aderência real sem inventar experiência e calcula score.",
  },
  {
    num: "04",
    title: "Compilação Typst (~50ms)",
    desc: "Gera PDF limpo e envia direto como documento no WhatsApp.",
  },
];

const PACKAGES = [
  {
    badge: "SDK + DI",
    badgeStyle: "bg-[#0B1F5C] text-[#8DB8FF]",
    name: "@lioapply/core",
    desc: "createLioApply(), ClassifierService e System-One.",
    cmd: "pnpm add @lioapply/core",
  },
  {
    badge: "8 fontes",
    badgeStyle: "bg-[#0B1F5C] text-[#8DB8FF]",
    name: "@lioapply/providers",
    desc: "linkedin(), glassdoor(), remotar(), indeed(), rssFeed().",
    cmd: "pnpm add @lioapply/providers",
  },
  {
    badge: "ATS + Typst",
    badgeStyle: "bg-[#5CF2C4] text-[#04261D]",
    name: "@lioapply/cv",
    desc: "typstCvEngine() para adaptação ATS e PDF em ~50ms.",
    cmd: "pnpm add @lioapply/cv",
  },
  {
    badge: "MCP stdio",
    badgeStyle: "bg-[#0B1F5C] text-[#8DB8FF]",
    name: "@lioapply/mcp",
    desc: "Servidor JSON-RPC 2.0 para Claude, Cursor e Antigravity.",
    cmd: "pnpm run mcp",
  },
];

const FAQS = [
  {
    q: "O LioApply é 100% gratuito e open-source?",
    a: "Sim. Todo o código-fonte é aberto sob licença MIT. Você roda localmente com Docker (PostgreSQL + Evolution API) e pode usar provedores de IA com tier gratuito como Groq, Gemini, OpenRouter ou Ollama local.",
  },
  {
    q: "Como funciona o comando /cv 42 direto no WhatsApp?",
    a: "Cada vaga entregue no digest recebe um [#ID] único. Ao responder /cv 42 no WhatsApp, o webhook da Evolution API busca a vaga no banco, reescreve seu cv.base.yaml com foco em ATS, compila o PDF via Typst em ~50ms e devolve o arquivo pronto na conversa.",
  },
  {
    q: "Posso rodar com Groq, Gemini, OpenRouter ou Ollama local?",
    a: "Sim. Configurando CLASSIFIER_PROVIDER=auto no .env, o LioApply detecta automaticamente qual chave ou instância local está disponível e aplica classificação em lote (System-One) economizando ~80% de tokens.",
  },
  {
    q: "Por que o LioApply consolida tudo em um único digest?",
    a: "Para evitar spam e fadiga de notificações. Em vez de disparar uma mensagem por vaga encontrada, o pipeline agrupa todas as oportunidades aprovadas naquela execução cron em um único resumo legível e acionável.",
  },
] as const;

export default function Home() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const bannerRef = useRef<HTMLElement | null>(null);
  const bannerLine1Ref = useRef<HTMLHeadingElement | null>(null);
  const bannerLine2Ref = useRef<HTMLHeadingElement | null>(null);
  const reducedMotion = useReducedMotion();

  // A5 — Scroll reveal batch
  useReveal(pageRef);

  // A2 — Hero entrance
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const lines = heroEl.querySelectorAll<HTMLElement>("[data-hero-line]");
    const items = heroEl.querySelectorAll<HTMLElement>("[data-hero-item]");

    if (reducedMotion || !MOTION_CONFIG.enabled.heroEntrance) {
      gsap.set(lines, { yPercent: 0 });
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lines,
        { yPercent: MOTION_CONFIG.hero.titleYPercent },
        {
          yPercent: 0,
          duration: MOTION_CONFIG.hero.titleDuration,
          ease: MOTION_CONFIG.hero.titleEase,
          stagger: MOTION_CONFIG.hero.titleStagger,
          delay: MOTION_CONFIG.hero.titleDelay,
        }
      );

      gsap.fromTo(
        items,
        { opacity: 0, y: MOTION_CONFIG.hero.itemsY },
        {
          opacity: 1,
          y: 0,
          duration: MOTION_CONFIG.hero.itemsDuration,
          ease: MOTION_CONFIG.hero.itemsEase,
          stagger: MOTION_CONFIG.hero.itemsStagger,
          delay: MOTION_CONFIG.hero.itemsDelay,
        }
      );
    }, heroEl);

    return () => ctx.revert();
  }, [reducedMotion]);

  // A7 — Scrub title band over ASCII spiral galaxy (entering from opposite horizontal sides)
  useEffect(() => {
    const banner = bannerRef.current;
    const line1 = bannerLine1Ref.current;
    const line2 = bannerLine2Ref.current;
    if (!banner || !line1 || !line2) return;

    if (reducedMotion || !MOTION_CONFIG.enabled.scrubBanner) {
      gsap.set([line1, line2], { x: 0, opacity: 1 });
      return;
    }

    const offset = MOTION_CONFIG.scrubBanner.enterOffsetX;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line1,
        { x: -offset, opacity: 0.2 },
        {
          x: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: banner,
            start: MOTION_CONFIG.scrubBanner.start,
            end: MOTION_CONFIG.scrubBanner.end,
            scrub: MOTION_CONFIG.scrubBanner.scrub,
          },
        }
      );
      gsap.fromTo(
        line2,
        { x: offset, opacity: 0.2 },
        {
          x: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: banner,
            start: MOTION_CONFIG.scrubBanner.start,
            end: MOTION_CONFIG.scrubBanner.end,
            scrub: MOTION_CONFIG.scrubBanner.scrub,
          },
        }
      );
    }, banner);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [reducedMotion]);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#050B1F] text-white flex flex-col">
      <DocsTopbar />

      <main className="flex-1">
        {/* HERO — A1 DitherShader + A2 Hero Entrance */}
        <section
          ref={heroRef}
          className="relative overflow-hidden bg-[#0B1F5C] border-b border-dash-dark"
        >
          <DitherShader />
          <div className="relative max-w-[1440px] mx-auto px-5 md:px-11 pt-14 pb-16 md:pt-20 md:pb-20">
            <p
              data-hero-item
              className="font-mono text-xs font-medium tracking-[0.12em] text-[#8DB8FF] mb-6"
            >
              [ Documentação oficial · Open-source ]
            </p>

            <div data-hero-item className="mb-6">
              <LioLockup iconSize={48} textClassName="text-3xl md:text-[38px]" />
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-[84px] leading-[0.98] tracking-[-0.04em] text-white max-w-5xl mb-10">
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block will-change-transform">
                  Automação de vagas
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block will-change-transform">
                  direto no WhatsApp.
                </span>
              </span>
            </h1>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div data-hero-item className="flex flex-wrap items-center gap-3">
                <Link
                  to="/guia"
                  className="btn-lift inline-flex items-center justify-center h-12 px-6 bg-[#2450E6] hover:bg-[#2E5CF5] text-white font-sans text-sm font-semibold"
                >
                  Começar em 5 min →
                </Link>
                <Link
                  to="/api#sdk"
                  className="btn-outline-invert inline-flex items-center justify-center h-12 px-6 bg-[#050B1F] border border-[#8DB8FF] text-white font-sans text-sm font-medium"
                >
                  Explorar SDK @lioapply/*
                </Link>
              </div>

              <p
                data-hero-item
                className="font-sans text-[15px] md:text-base leading-[1.6] text-[#D5E1FF] max-w-md"
              >
                Plataforma NestJS que busca vagas em múltiplos portais, filtra
                com IA semântica System-One e gera currículos ATS em PDF via
                Typst sob demanda.
              </p>
            </div>
          </div>
        </section>

        {/* STATS STRIP — A3 CountUp */}
        <section className="bg-[#050B1F] border-b border-dash-dark">
          <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                data-reveal
                className={`relative px-6 md:px-11 py-8 md:py-10 ${
                  idx < STATS.length - 1 ? "border-r border-dash-dark" : ""
                } ${idx < 2 ? "border-b lg:border-b-0 border-dash-dark" : ""}`}
              >
                <span className="absolute top-4 right-5 font-mono text-xs text-[#8DB8FF]/60 select-none">
                  +
                </span>
                <div
                  className={`font-display font-extrabold text-3xl md:text-[44px] leading-none tracking-[-0.03em] mb-3 ${
                    stat.highlight ? "text-[#5CF2C4]" : "text-white"
                  }`}
                >
                  <CountUp
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="font-mono text-[10px] md:text-[11px] tracking-[0.12em] uppercase text-[#8DB8FF]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ARQUITETURA — TEMA CLARO (A4 HalftoneSphere + A5 Reveal + A6 Hover) */}
        <section
          id="arquitetura"
          className="bg-[#F3F6FF] text-[#050B1F] py-14 md:py-20"
        >
          <div className="max-w-[1440px] mx-auto px-5 md:px-11">
            {/* Halftone Light Canvas */}
            <div
              data-reveal
              className="border border-dash-light bg-[#F3F6FF] mb-12 overflow-hidden"
            >
              <HalftoneSphere />
            </div>

            {/* Header Split */}
            <div
              data-reveal
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 mb-12 border-b border-dash-light"
            >
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#2450E6] mb-3">
                  [ 01 / Arquitetura · Tema Claro ]
                </p>
                <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-[56px] leading-[0.98] tracking-[-0.03em] uppercase text-[#050B1F]">
                  DOIS FLUXOS.
                  <br />
                  ZERO ATRITO.
                </h2>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <p className="font-sans text-[15px] leading-[1.6] text-[#0B1F5C]/80">
                  Pipeline one-shot agendado para descoberta contínua e motor
                  sob demanda para candidatura cirúrgica no WhatsApp.
                </p>
                <div className="pt-5 border-t border-dash-light flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#0B1F5C]/60">
                    POR NÚMEROS
                  </span>
                  <div className="space-y-2.5 sm:text-right">
                    <div>
                      <div className="font-display font-extrabold text-lg text-[#050B1F]">
                        1 digest único
                      </div>
                      <div className="font-mono text-[11px] text-[#0B1F5C]/65">
                        anti-spam por execução cron
                      </div>
                    </div>
                    <div>
                      <div className="font-display font-extrabold text-lg text-[#2450E6]">
                        ~50ms PDF
                      </div>
                      <div className="font-mono text-[11px] text-[#0B1F5C]/65">
                        compilação Typst local
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2-column Flows Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 border border-dash-light">
              {/* Left Flow: Busca & Classificação */}
              <div className="p-6 md:p-8 lg:border-r border-b lg:border-b-0 border-dash-light">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="font-mono text-xs text-[#2450E6]">+</span>
                  <span className="px-2.5 py-1 bg-[#D5E1FF] text-[#0B1F5C] font-mono text-[11px] font-semibold">
                    One-Shot Cron
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl text-[#050B1F] mb-6">
                  Busca &amp; Classificação
                </h3>
                <div className="space-y-3">
                  {SEARCH_STEPS.map((step) => (
                    <div
                      key={step.num}
                      data-reveal
                      className="step-card-hover bg-white border border-[#0B1F5C]/12 p-5"
                    >
                      <div className="font-mono text-[11px] font-semibold text-[#2450E6] mb-1">
                        {step.num}
                      </div>
                      <h4 className="font-display font-bold text-[15px] text-[#050B1F] mb-1">
                        {step.title}
                      </h4>
                      <p className="font-sans text-xs leading-relaxed text-[#0B1F5C]/75">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Flow: Currículo ATS em PDF */}
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="font-mono text-xs text-[#2450E6]">+</span>
                  <span className="px-2.5 py-1 bg-[#5CF2C4] text-[#04261D] font-mono text-[11px] font-semibold">
                    Sob demanda /cv
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl text-[#050B1F] mb-6">
                  Currículo ATS em PDF
                </h3>
                <div className="space-y-3">
                  {CV_STEPS.map((step) => (
                    <div
                      key={step.num}
                      data-reveal
                      className="step-card-hover bg-white border border-[#0B1F5C]/12 p-5"
                    >
                      <div className="font-mono text-[11px] font-semibold text-[#2450E6] mb-1">
                        {step.num}
                      </div>
                      <h4 className="font-display font-bold text-[15px] text-[#050B1F] mb-1">
                        {step.title}
                      </h4>
                      <p className="font-sans text-xs leading-relaxed text-[#0B1F5C]/75">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GALÁXIA ASCII EM ESPIRAL + SCRUB TITLE BAND (A7) */}
        <section
          ref={bannerRef}
          className="relative overflow-hidden bg-[#050B1F] border-y border-dash-dark"
        >
          <AsciiGalaxy />
          <div className="relative max-w-[1440px] mx-auto px-5 md:px-11 py-16 md:py-24 flex flex-col justify-between min-h-[240px] md:min-h-[300px] gap-10">
            <h2
              ref={bannerLine1Ref}
              className="font-display font-extrabold text-3xl sm:text-5xl md:text-[54px] leading-none tracking-[-0.03em] uppercase text-white will-change-transform"
            >
              VAGAS NO WHATSAPP,
            </h2>
            <h2
              ref={bannerLine2Ref}
              className="font-display font-extrabold text-3xl sm:text-5xl md:text-[54px] leading-none tracking-[-0.03em] uppercase text-[#8DB8FF] text-right will-change-transform"
            >
              CURRÍCULO EM 50ms.
            </h2>
          </div>
        </section>

        {/* ECOSSISTEMA @LIOAPPLY/* (A5 Reveal + A6 Hover + A8 CopyCommand) */}
        <section
          id="pacotes"
          className="bg-[#070F33] py-16 md:py-20 border-b border-dash-dark"
        >
          <div className="max-w-[1440px] mx-auto px-5 md:px-11">
            <p
              data-reveal
              className="font-mono text-xs font-medium tracking-[0.12em] text-[#8DB8FF] mb-6"
            >
              [ 02 / Ecossistema @lioapply/* ]
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PACKAGES.map((pkg) => (
                <div
                  key={pkg.name}
                  data-reveal
                  className="pkg-card-hover bg-[#0A153D] border border-[#8DB8FF]/20 p-5 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 font-mono text-[10px] font-semibold ${pkg.badgeStyle}`}
                      >
                        {pkg.badge}
                      </span>
                      <span className="font-mono text-xs text-[#8DB8FF]/60">
                        +
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-white mb-2">
                      {pkg.name}
                    </h3>
                    <p className="font-sans text-xs leading-relaxed text-[#9AA8D6]">
                      {pkg.desc}
                    </p>
                  </div>

                  <CopyCommand command={pkg.cmd} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* IMPACTO REAL — A9 ImpactToggle */}
        <section
          id="impacto"
          className="bg-[#050B1F] py-16 md:py-20 border-b border-dash-dark"
        >
          <div className="max-w-[1440px] mx-auto px-5 md:px-11">
            <div
              data-reveal
              className="grid grid-cols-1 lg:grid-cols-12 border border-dash-dark"
            >
              {/* Left */}
              <div className="lg:col-span-6 p-7 md:p-11 flex flex-col justify-between lg:border-r border-b lg:border-b-0 border-dash-dark min-h-[320px]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#8DB8FF]">
                    [ IMPACTO REAL ]
                  </span>
                  <span className="font-mono text-xs text-[#8DB8FF]">+</span>
                </div>

                <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-[52px] leading-[1.02] tracking-[-0.03em] text-white my-8">
                  Agora roda
                  <br />
                  no LioApply.
                </h2>

                <p className="font-sans text-sm leading-relaxed text-[#9AA8D6] max-w-md">
                  Sem abrir 20 abas todo dia nem reescrever o mesmo currículo na
                  mão. O pipeline busca, filtra e entrega pronto no WhatsApp.
                </p>
              </div>

              {/* Right */}
              <ImpactToggle />
            </div>
          </div>
        </section>

        {/* FAQ (A10 Accordion) + COBALT CTA (A6 Flat Hover) */}
        <section id="faq" className="bg-[#070F33] py-16 md:py-20">
          <div className="max-w-[1440px] mx-auto px-5 md:px-11">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left: FAQ */}
              <div data-reveal className="lg:col-span-8">
                <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#8DB8FF] mb-3">
                  [ 03 / Perguntas Frequentes ]
                </p>
                <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-8">
                  Dúvidas comuns.
                </h2>

                <Accordion items={FAQS} />
              </div>

              {/* Right: Corner Cobalt CTA */}
              <Link
                to="/guia"
                data-reveal
                className="lg:col-span-4 bg-[#2450E6] hover:bg-[#2E5CF5] transition-colors duration-200 p-8 md:p-9 flex flex-col justify-between min-h-[280px] group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#D5E1FF]">
                    PRONTO EM 5 MIN
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>

                <div className="my-8">
                  <h3 className="font-display font-extrabold text-3xl md:text-4xl leading-[1.05] tracking-[-0.03em] text-white">
                    Suba seu Lio agora.
                  </h3>
                </div>

                <p className="font-sans text-sm leading-relaxed text-[#D5E1FF]">
                  Clone o repositório, cole sua chave gratuita no .env e receba
                  vagas no WhatsApp.
                </p>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <CobaltFooter />
    </div>
  );
}
