# Cartwave — Landing Page

Site institucional da **Cartwave**, instituição de pagamento regulamentada. Apresenta os produtos e soluções da empresa com foco em performance, SEO e acessibilidade.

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
