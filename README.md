# NEXAR — Landing Page

Landing page premium para a **NEXAR**, agência de Automação, Inteligência Artificial, Desenvolvimento de Sistemas e Agentes de IA.

Construída com foco em performance, acessibilidade e um visual dark-mode de nível internacional (referências: Linear, Vercel, Stripe, Arc).

## ⚡ Stack

- **Next.js 15** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS 3** — design system customizado (cores, animações, glass)
- **Framer Motion** — reveal, stagger, parallax, microinterações
- **Lenis** — smooth scrolling inercial
- **Lucide Icons**

## 🎨 Identidade

| Token            | Valor                       |
| ---------------- | --------------------------- |
| Brand principal  | `#FF3D2E`                   |
| Brand secundária | `#FF5A3D` · `#FF7A59`       |
| Surfaces         | `#0A0A0A` `#111111` `#161616` |
| Texto            | `#FFFFFF` · `#B8B8B8`       |
| Display font     | Space Grotesk               |
| Body font        | Inter                       |

## 🚀 Como rodar

```bash
npm install
npm run dev      # http://localhost:3000
```

Build de produção:

```bash
npm run build
npm run start
```

## 📁 Estrutura

```
src/
├── app/
│   ├── layout.tsx          # fontes, SEO, providers, background global
│   ├── page.tsx            # composição das seções
│   ├── globals.css         # base, glass, utilitários, scrollbar
│   └── icon.svg            # favicon (logomark NEXAR)
├── components/
│   ├── effects/            # partículas, cursor glow, grid, noise, preloader, scroll progress
│   ├── layout/             # Navbar, Footer
│   ├── providers/          # SmoothScroll (Lenis)
│   ├── sections/           # Hero, SocialProof, Services, Process, About, Cases, Differentials, FinalCTA
│   └── ui/                 # Button, Badge, Logo, SpotlightCard, Marquee, AnimatedCounter, Magnetic, Reveal...
├── hooks/                  # useMousePosition, useScrolled, useMediaQuery
└── lib/
    ├── constants.ts        # conteúdo central (nav, serviços, cases, etc.)
    ├── motion.ts           # variantes Framer Motion reutilizáveis
    └── utils.ts            # cn() (clsx + tailwind-merge)
```

## ✨ Efeitos implementados

Glassmorphism · backdrop blur · glow da marca · gradientes · partículas em canvas · grid futurista ·
mouse parallax · luz acompanhando o cursor · floating elements · scroll progress bar · smooth scrolling ·
reveal/blur/scale/stagger animations · contadores animados · magnetic hover · preloader · marquee.

## ♿ Qualidade

- Responsivo mobile-first (100%)
- `prefers-reduced-motion` respeitado em todos os efeitos
- SEO: metadata, Open Graph, JSON-LD (Organization), favicon
- Acessibilidade: skip link, `aria-*`, foco visível, contraste
- Performance: canvas pausado fora de foco, `optimizePackageImports`, fontes com `display: swap`

---

© NEXAR. Todos os direitos reservados.
