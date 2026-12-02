# Guia de Animações — LioApply Docs (`MOTION.md`)

Todas as animações da Docs Home respeitam a identidade visual chapada do LioApply (zero degradês, zero blur decorativo, cantos técnicos `0px`), usam apenas `transform`/`opacity` ou `<canvas>` pausado fora da viewport (`IntersectionObserver`) e compartilham um único loop `requestAnimationFrame` ([rafLoop.ts](src/motion/rafLoop.ts)).

---

## 1. Como ajustar parâmetros

Edite [src/motion/motion.config.ts](src/motion/motion.config.ts). Todos os tempos, easings, distâncias e constantes de shader/canvas estão concentrados no objeto `MOTION_CONFIG`:

| Seção em `MOTION_CONFIG` | O que controla |
| --- | --- |
| `dprMax` | Limite máximo de DPR para WebGL/Canvas 2D (padrão `2`). |
| `hero` | Duração, easing, stagger e delay da entrada do título em 2 linhas (A2) e dos itens do hero. |
| `ditherShader` | Tamanho do pixel CSS (`6`), velocidade (`0.05`), suavização do mouse (`0.08`) e raio (`0.28`) (A1). |
| `countUp` | Duração (`1.6s`), easing (`power2.out`) e gatilho (`top 92%`) da faixa de métricas (A3). |
| `halftoneSphere` | Cor dos pontos (`#0B1F5C`), espaçamento mínimo (`6`), proporção da esfera/miolo e velocidade da luz (A4). |
| `asciiGalaxy` | Dimensão da célula ASCII, número de braços da espiral (`3`), velocidade de rotação (`spinSpeed`), cintilação (`charCycleSpeed`) e caracteres (A7). |
| `reveal` | `ScrollTrigger.batch` (`start`, `duration`, `ease`, `y`, `stagger`) dos elementos `[data-reveal]` (A5). |
| `scrubBanner` | Deslocamento horizontal `shiftX` (`60px`) das duas linhas no scroll scrub (A7). |
| `impactToggle` | Duração (`0.9s`) e easing (`power3.out`) do tween de porcentagem (A9). |
| `copyCommand` | Tempo (`1600ms`) do rótulo `copiado` (A8). |
| `scrollSpy` | Intervalo de ativação (`top 50%` → `bottom 50%`) da navegação do topo (A12). |

Para alterar os valores do seletor **Com LioApply / Manual** (A9), edite o objeto `IMPACT_MODES` em [src/components/motion/ImpactToggle.tsx](src/components/motion/ImpactToggle.tsx).

---

## 2. Como desligar uma animação

Em [src/motion/motion.config.ts](src/motion/motion.config.ts), altere qualquer chave dentro de `MOTION_CONFIG.enabled` para `false`:

```ts
enabled: {
  ditherShader: false,   // mantém fundo sólido #0B1F5C no hero
  heroEntrance: false,   // exibe hero imediatamente sem entrada
  countUp: false,        // exibe números finais imediatamente
  halftoneSphere: false, // desliga o canvas 2D da esfera
  reveal: false,         // desliga o reveal por scroll
  asciiGalaxy: false,    // desliga o canvas da galáxia ASCII
  scrubBanner: false,    // desliga o deslocamento horizontal no scrub
  impactToggle: false,   // troca instantânea sem tween
  scrollSpy: false,      // desliga realce por scroll na topbar
}
```

As transições puramente CSS (A6 hovers e A10 acordeão) ficam em [src/index.css](src/index.css).

---

## 3. Como testar `prefers-reduced-motion: reduce`

### Chrome / Edge / Brave (DevTools)
1. Abra o DevTools (`F12`), pressione `Ctrl+Shift+P` (ou `Cmd+Shift+P` no macOS).
2. Digite **Rendering** e abra a aba.
3. Em **Emulate CSS media feature `prefers-reduced-motion`**, selecione **`reduce`**.

### Firefox
1. Acesse `about:config`, crie ou edite `ui.prefersReducedMotion` como número `1`.

### O que verificar no modo reduzido
- `DitherShader`, `HalftoneSphere` e `AsciiGalaxy` renderizam apenas **1 quadro estático** (nenhum loop `requestAnimationFrame` ativo).
- `CountUp` e `ImpactToggle` exibem imediatamente os valores finais sem contagem/tween.
- Hero, `data-reveal` e faixa de título aparecem imediatamente sem deslocamento ou scrub.

### Teste sem JavaScript
- No DevTools → `Ctrl+Shift+P` → **Disable JavaScript** → recarregue a página. Como a classe `html.js` só é adicionada após o carregamento do GSAP, o CSS não oculta nenhum elemento `[data-reveal]` ou `[data-hero-item]`.
