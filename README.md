# Cartwave — Landing Page

Site institucional da **Cartwave**, instituição de pagamento regulamentada. Apresenta os produtos e soluções da empresa com foco em performance, SEO e acessibilidade.

**[cartwave-web.vercel.app](https://cartwave-web.vercel.app/)**

![Homepage](public/screenshots/home-page.png)

![API de Pix](public/screenshots/api-page.png)

---

## Stack

| Camada          | Tecnologia                   |
| --------------- | ---------------------------- |
| Framework       | Next.js 16.2.6 (App Router)  |
| Linguagem       | TypeScript 5                 |
| Estilização     | Tailwind CSS v4              |
| Fonte           | Inter via `next/font/google` |
| Animações       | Framer Motion                |
| Formulários     | React Hook Form + Zod        |
| Notificações    | Sonner                       |
| Testes          | Vitest + Testing Library     |
| Package manager | pnpm                         |

---

## Pré-requisitos

- Node.js 18+
- pnpm 9+

---

## Instalação

```bash
git clone https://github.com/thereallucas98/cartwave-web.git
cd cartwave-web
pnpm install
cp .env.example .env.local
```

### Variáveis de ambiente

| Variável               | Descrição           | Obrigatório |
| ---------------------- | ------------------- | ----------- |
| `NEXT_PUBLIC_SITE_URL` | URL pública do site | Não         |

---

## Scripts

```bash
pnpm dev        # Servidor de desenvolvimento — http://localhost:3000
pnpm build      # Build de produção
pnpm start      # Inicia o servidor de produção (após build)
pnpm lint       # ESLint com --max-warnings=0
pnpm test       # Vitest
pnpm test:ui    # Vitest com interface visual
```

---

## Estrutura de pastas

```
src/
├── app/
│   ├── (products)/           # Grupo de rotas dos produtos
│   │   ├── api-pix/
│   │   ├── boletos/
│   │   ├── checkout/
│   │   ├── indica-ganha/
│   │   └── split-pagamentos/
│   ├── privacidade/
│   ├── termos/
│   ├── layout.tsx            # Layout raiz (Navbar, Footer, Toaster)
│   ├── page.tsx              # Homepage
│   ├── loading.tsx           # Suspense fallback global
│   ├── error.tsx             # Error boundary global
│   ├── not-found.tsx         # Página 404
│   ├── sitemap.ts            # /sitemap.xml gerado dinamicamente
│   ├── robots.ts             # /robots.txt gerado dinamicamente
│   └── opengraph-image.tsx   # OG image via next/og
├── components/
│   ├── sections/             # Seções da homepage (Navbar, Footer, Hero…)
│   ├── product/              # Componentes reutilizáveis das páginas de produto
│   └── ui/                   # Primitivos de UI (Button com CVA)
├── lib/
│   ├── schemas.ts            # Schemas Zod
│   └── env.ts                # Validação de variáveis de ambiente
├── constants/                # URLs externas, números WhatsApp, mensagens
├── utils/                    # cn(), whatsappUrl()
└── test/                     # Testes Vitest + Testing Library
```

---

## Rotas

| Rota                | Descrição                           |
| ------------------- | ----------------------------------- |
| `/`                 | Homepage                            |
| `/api-pix`          | API de Pix                          |
| `/boletos`          | Emissão de Boletos                  |
| `/split-pagamentos` | Split de Pagamentos                 |
| `/checkout`         | Checkout Customizável               |
| `/indica-ganha`     | Programa Indique e Ganhe            |
| `/privacidade`      | Política de Privacidade             |
| `/termos`           | Termos de Uso e Política de Cookies |

---

## Decisões técnicas

### Design tokens via CSS variables

A paleta vive em `src/app/globals.css` dentro do bloco `@theme` do Tailwind v4. Isso permite trocar tema (dark mode, white-label) alterando apenas variáveis, enquanto o Tailwind gera os utilitários (`bg-primary`, `text-foreground`, etc.) automaticamente.

### Server Components por padrão

Todas as seções são Server Components, exceto `Navbar` (menu mobile com estado) e `Footer` (formulário com React Hook Form). Isso minimiza o JavaScript enviado ao cliente.

### Validação de formulários

O formulário de newsletter usa React Hook Form com `zodResolver` e feedback via Sonner toast. O atributo `noValidate` no `<form>` garante que a validação do navegador não conflite com a do Zod.

### Acessibilidade

- `lang="pt-BR"` no `<html>`
- Landmarks semânticos (`header`, `main`, `footer`, `nav`)
- `aria-hidden` em ícones decorativos, `aria-label` em botões sem texto visível
- `prefers-reduced-motion` respeitado em todas as animações CSS e Framer Motion

### SEO

- Metadata por página com template `"%s | Cartwave"`
- OG image dinâmica via `next/og`
- `sitemap.xml` e `robots.txt` gerados pelo App Router
- Fonte Inter self-hosted via `next/font/google` (zero layout shift, sem request externo)

---

## Melhorias futuras

Com mais tempo, os seguintes pontos seriam endereçados:

1. **Responsividade do header entre 768 px e 838 px** — o breakpoint do menu hamburguer está em `md` (768 px), mas nessa faixa o item "Início" sobrepõe a logo antes do menu mobile assumir. A solução seria ajustar o breakpoint para `~840 px` ou reduzir o `gap` dos links nessa janela intermediária.

2. **Alinhamento visual da logo na Navbar** — a logo SVG é mais alta que o texto "Cartwave" ao lado, criando a percepção de desalinhamento vertical. Seria corrigido normalizando a altura da logo com `h-5` ou `h-6` para que fique na mesma linha óptica do texto.

3. **Inconsistência nos ícones dos cards de features** — alguns cards envolvem o ícone em uma caixa colorida sem padrão de cor definido. Com mais tempo, seria criado um token de cor por categoria de produto (ex: `icon-bg-primary`, `icon-bg-secondary`) e aplicado consistentemente. Para cards com listas de itens, badges destacadas substituiriam a caixa de ícone, mantendo coerência visual.

4. **Falta de padrão nos blocos de métricas** — em algumas páginas de produto o bloco de estatísticas do lado direito é um card único; em outras são dois cards separados. Seria necessário definir um único padrão de componente (`MetricCard`) e aplicar uniformemente em todas as páginas.

5. **Emojis em Métodos de Pagamento** — o bloco de métodos de pagamento usa emojis (🏦, 💳), quebrando o padrão visual da aplicação, que usa exclusivamente ícones Lucide com fundo transparente. Seriam substituídos por ícones SVG da biblioteca ou assets específicos de bandeiras/métodos de pagamento.

---

## Adaptação para React Native

A arquitetura de componentes foi pensada para facilitar essa portabilidade. A separação entre lógica (hooks, schemas Zod, utilitários) e apresentação significa que a camada de negócio seria reaproveitada integralmente.

### Mapeamento de tecnologias

| Web (este projeto)         | React Native                                  |
| -------------------------- | --------------------------------------------- |
| `div`, `section`, `p`      | `View`, `ScrollView`, `Text`                  |
| Tailwind CSS v4            | NativeWind v4 (mesma sintaxe de classes)      |
| `next/font/google`         | `expo-font` / `@expo-google-fonts/inter`      |
| `next/image`               | `expo-image` (lazy load + blurhash nativo)    |
| `next/navigation`          | `expo-router` (mesma convenção file-based)    |
| React Hook Form + Zod      | Sem mudança — funciona igual no RN            |
| Framer Motion              | `react-native-reanimated` 3                   |
| `IntersectionObserver`     | `onLayout` + `useSharedValue` (Reanimated 2)  |
| Sonner (toast)             | `react-native-toast-message`                  |

### Ponto crítico: animações de scroll

O componente `AnimateIn` usa `IntersectionObserver`, API que não existe no ambiente nativo. A substituição seria:

```tsx
// Web: IntersectionObserver
// RN: onLayout + useAnimatedStyle
const { animatedStyle } = useScrollAnimation(); // hook com useSharedValue
<Animated.View onLayout={measure} style={animatedStyle}>
  {children}
</Animated.View>
```

A lógica de `shouldReduce` via `useReducedMotion` (framer-motion) tem equivalente direto em `AccessibilityInfo.isReduceMotionEnabled()` no React Native.

### Navegação

A Navbar horizontal do topo não faz sentido no mobile. A substituição seria uma **Bottom Tab Bar** com as rotas principais, pelos seguintes motivos:

- O scroll em mobile é feito de cima para baixo, então controles de navegação no topo exigem que o usuário solte o conteúdo para alcançá-los
- A posição natural da mão ao segurar o celular deixa o polegar na região inferior da tela — a Tab Bar fica nessa zona de conforto
- A primeira aba seria configurada como "voltar ao início" quando o usuário estivesse em uma rota aninhada, evitando a necessidade de um botão de back explícito

Caso a equipe optasse por um **menu drawer** (equivalente ao hamburguer atual), ele seria acionado por um botão na Tab Bar inferior — nunca no topo — mantendo a mesma lógica de ergonomia.

### Grids → Carrossel

Os blocos que hoje usam `grid-cols-2` ou `grid-cols-3` (cards de produtos, features, métodos de pagamento) seriam convertidos para listas horizontais com efeito carrossel via `FlatList` com `horizontal` e `pagingEnabled`. Isso preserva a densidade de informação sem comprimir os cards em telas pequenas.
