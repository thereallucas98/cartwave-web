# Cartwave Web

Reprodução funcional da landing page da **Cartwave Instituição de Pagamento** ([checkoutcartwave.com.br](https://www.checkoutcartwave.com.br/)) — desafio técnico de Front-end (Web & Mobile).

> SPA single-route com navegação por âncoras, design system baseado em tokens HSL e foco em fidelidade visual, responsividade e acessibilidade.

---

## Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript** estrito
- **Tailwind CSS v4** (configuração via `@theme` em CSS, sem `tailwind.config.js`)
- **lucide-react** para ícones
- **class-variance-authority** + **tailwind-merge** + **clsx** para variantes de componentes
- Fonte: stack `system-ui` (sem custom font para reduzir CLS e payload)

Sem dependências extras: o objetivo foi manter o bundle enxuto, alinhado ao critério "sem dependências excessivas".

---

## Como rodar

Pré-requisitos: Node 18+ e [pnpm](https://pnpm.io/) (ou npm/yarn).

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Build de produção e preview:

```bash
pnpm build
pnpm start
```

Lint e typecheck:

```bash
pnpm lint
pnpm exec tsc --noEmit
```

---

## Estrutura de pastas

```
src/
├── app/
│   ├── globals.css        # design tokens (HSL) + Tailwind v4 @theme
│   ├── layout.tsx         # html lang="pt-BR", metadados SEO
│   └── page.tsx           # composição das seções da landing
├── components/
│   ├── ui/
│   │   └── button.tsx     # variants: primary | outline | ghost | whiteOutline | whiteGhost
│   ├── sections/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── TrustStrip.tsx
│   │   ├── Products.tsx
│   │   ├── Benefits.tsx
│   │   ├── Stats.tsx
│   │   ├── CTABanner.tsx
│   │   └── Footer.tsx
│   ├── DashboardMockup.tsx
│   ├── ProductCard.tsx
│   └── Logo.tsx
└── lib/
    └── utils.ts           # helper cn()
```

---

## Decisões técnicas

### 1. Design tokens em CSS variables HSL
Toda a paleta vive em `src/app/globals.css` dentro do bloco `@theme` do Tailwind v4. Isso permite:
- trocar tema (dark mode, white-label) alterando apenas variáveis;
- Tailwind gerar utilitários (`bg-primary`, `text-foreground`, etc.) diretamente das variáveis;
- consistência total entre cores hardcoded em SVGs e classes utilitárias.

### 2. Tailwind v4 sem `tailwind.config.js`
O Next.js 16 vem com Tailwind v4, que prefere configuração direta no CSS via `@theme`. Mantive essa abordagem para reduzir superfícies de configuração.

### 3. shadcn/ui — pattern, não dependência
A spec original mencionava shadcn/ui como base. Para manter o bundle pequeno em uma landing single-route, repliquei apenas o **pattern** (cva + Radix-style API com `forwardRef` e variantes) no `Button` em vez de instalar a CLI completa. O resultado é equivalente em DX e API, sem o custo das dependências adicionais.

### 4. Componentização por seção
Cada seção da landing é um componente isolado em `components/sections/`. Cards reutilizáveis (`ProductCard`, `DashboardMockup`) ficam em `components/`. Isso facilita reordenar a página, criar variações A/B e testar isoladamente.

### 5. SSR + Server Components por padrão
Todas as seções são Server Components, exceto Navbar (menu mobile com state) e Footer (formulário de newsletter). Isso minimiza o JS enviado ao cliente.

### 6. Acessibilidade
- `lang="pt-BR"` no `<html>`;
- landmarks semânticos (`header`, `main`, `footer`, `section` com `aria-label`);
- `aria-expanded`, `aria-controls`, `aria-label` no menu mobile;
- `sr-only` no label do input de newsletter;
- `aria-hidden` em ícones decorativos;
- `aria-live="polite"` para feedback do form;
- contraste verificado (texto teal #155265 sobre branco e mint).

### 7. Responsividade mobile-first
Breakpoints: `sm` (640px), `md` (768px), `lg` (1024px). Hero passa de 1 coluna (mobile) para 2 colunas (lg). Grids de produtos e benefícios: 1 → 2 → 3 colunas. Navbar tem menu hamburger abaixo de `md`.

---

## Observações sobre responsividade

- Hero: `min-h-screen` no desktop, padding generoso no mobile para evitar texto colado nas bordas.
- Grids: usam `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` consistentemente.
- Tipografia: H1 escala de 36px (mobile) → 60px (desktop) via classes responsivas.
- CTA banner mantém centralização em todos os tamanhos; botões empilham no mobile.

---

## Adaptação para mobile/app (React Native)

Como o desafio destacou Web & Mobile, abaixo está a estratégia para portar essa experiência para um app React Native:

### Stack proposta
- **Expo (managed workflow)** + **TypeScript**
- **NativeWind v4** (Tailwind para RN) — permite reaproveitar 80%+ das classes utilitárias usadas aqui, mantendo a paleta HSL via `@theme`
- **Expo Router** — file-based routing equivalente ao App Router
- **react-native-svg** para o logo
- **lucide-react-native** — biblioteca de ícones já compatível
- **react-native-reanimated** para o `animate-pulse` do indicador "ao vivo"

### Como mapear cada seção
| Web                       | React Native                                          |
| ------------------------- | ----------------------------------------------------- |
| `Navbar` fixa              | `Stack.Screen` com `headerLargeTitle` ou header custom + `BlurView` (iOS) |
| `Hero` 2-col + Dashboard   | `<ScrollView>` vertical: texto + CTAs no topo, card mockup logo abaixo (sem 2-col em telas estreitas) |
| Grids de cards             | `FlatList` com `numColumns={1}` (telefone) ou `{2}` (tablet) |
| `CTABanner` gradiente      | `expo-linear-gradient` envolvendo View com children   |
| Footer com newsletter      | Substituir por uma tela "Conta/Configurações" com link "Newsletter" — typically não há footer em apps |
| Botões com hover           | Substituir por `Pressable` com `pressed` state styling |
| Anchor links (`#produtos`) | Navegação por rotas (`/products`, `/benefits`) ou seções dentro de uma tab |

### Diferenças de UX a respeitar
- **Sem `min-h-screen`**: usar `SafeAreaView` + scroll natural.
- **Sem hover**: priorizar feedback visual no `pressed`/`focused`.
- **Tipografia**: mapear escala web → escala mobile (Hero H1 60px → ~32–36px).
- **Imagens**: usar `expo-image` com `cachePolicy="memory-disk"`.
- **Listas**: `FlatList`/`SectionList` para virtualização caso cresça.
- **Acessibilidade**: `accessibilityLabel`, `accessibilityRole`, `accessibilityState` substituem ARIA.

### Reaproveitamento
Os tokens em `globals.css` viram um arquivo `theme.ts` exportando objetos JS (`colors.primary`, `colors.foreground`...) consumido tanto por NativeWind quanto por componentes nativos. Os componentes de seção (`Hero`, `Products`, etc.) precisam ser reescritos (View/Text em vez de div/p), mas a lógica de dados (`products[]`, `benefits[]`) é 100% reutilizável.

---

## Melhorias futuras (com mais tempo)

- **Testes**: cobrir `Navbar` (toggle mobile), `Footer` (submit do newsletter) e `ProductCard` com Vitest + Testing Library.
- **Storybook**: catalogar Button, ProductCard e DashboardMockup com todas as variantes.
- **Animações**: substituir `animate-pulse` por Framer Motion para fade-in das seções no scroll.
- **Imagens reais**: trocar logos placeholder do TrustStrip por SVGs reais (otimizando com `next/image`).
- **i18n**: extrair strings PT-BR para `messages/pt-BR.json` e preparar EN-US via `next-intl`.
- **Estados de form**: validação client-side com Zod + react-hook-form no newsletter; estados loading/error/success completos.
- **Lighthouse**: rodar audit e otimizar LCP da hero (preconnect, image priority).
- **Deploy preview**: configurar Vercel com domínio de preview por PR.
- **Design system**: extrair cards/inputs em `components/ui/` seguindo padrão shadcn completo.

---

## Critérios do desafio — checklist

- [x] Reprodução fiel da interface (estrutura, cores, tipografia)
- [x] Estrutura responsiva (desktop e mobile)
- [x] Componentização adequada (Navbar, Hero, Products, etc. isolados)
- [x] Código limpo, organizado e reutilizável (Server Components por padrão, `cn()` helper, variants via cva)
- [x] Boas práticas de acessibilidade (lang, landmarks, ARIA, contraste)
- [x] Tratamento de estados (newsletter form com submitted state)
- [x] Simulação de fluxo de interação (menu mobile, anchor nav, newsletter)
- [x] README completo
- [x] Explicação sobre adaptação para React Native
- [ ] Deploy publicado (próximo passo: `vercel deploy`)
- [ ] Testes unitários (planejado em "melhorias futuras")
