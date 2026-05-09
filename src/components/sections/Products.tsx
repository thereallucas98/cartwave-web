import {
  CreditCard,
  Wallet,
  Users,
  ArrowUpDown,
  ShoppingCart,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard, type ProductCardProps } from "@/components/ProductCard";
import { AnimateIn } from "@/components/AnimateIn";

const products: ProductCardProps[] = [
  {
    icon: CreditCard,
    title: "API de Pix",
    description:
      "Operações de Cash IN e Cash OUT com a API Pix mais robusta do mercado.",
    bullets: [
      "Pix 24/7",
      "QR Code dinâmico",
      "Webhooks em tempo real",
      "Conciliação automática",
    ],
    href: "/api-pix",
  },
  {
    icon: Wallet,
    title: "Emissão de Boletos",
    description:
      "Gere boletos com QR Code Pix integrado para máxima conversão de pagamentos.",
    bullets: [
      "QR Code Pix",
      "Vencimento flexível",
      "Juros e multa",
      "API REST",
    ],
    href: "/boletos",
  },
  {
    icon: Users,
    title: "Indique e Ganhe",
    description:
      "Programa de indicação completo para crescer sua base de clientes organicamente.",
    bullets: [
      "Dashboard de indicações",
      "Comissões automáticas",
      "Links personalizados",
      "Relatórios detalhados",
    ],
    href: "/indica-ganha",
  },
  {
    icon: ArrowUpDown,
    title: "Split de Pagamentos",
    description:
      "Divida valores automaticamente entre diferentes destinatários com regras personalizadas.",
    bullets: [
      "Divisão automática",
      "Múltiplos destinatários",
      "Regras flexíveis",
      "Histórico completo",
    ],
    href: "/split-pagamentos",
  },
  {
    icon: ShoppingCart,
    title: "Checkout Customizável",
    description:
      "Crie experiências de pagamento únicas com nosso checkout totalmente personalizável.",
    bullets: [
      "Design flexível",
      "Múltiplos métodos",
      "Mobile first",
      "Conversão otimizada",
    ],
    href: "/checkout",
  },
];

export function Products() {
  return (
    <section id="produtos" className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn direction="up">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Produtos e Soluções
            </h2>
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">
              Oferecemos uma gama completa de soluções financeiras para
              impulsionar o crescimento do seu negócio.
            </p>
          </div>
        </AnimateIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <AnimateIn
              key={p.title}
              direction={i % 2 === 0 ? "left" : "right"}
              delay={i * 80}
            >
              <ProductCard {...p} />
            </AnimateIn>
          ))}
        </div>

        <AnimateIn direction="up" className="mt-12 flex justify-center">
          <Button size="lg">
            Ver todas as soluções
            <ArrowRight className="h-4 w-4" />
          </Button>
        </AnimateIn>
      </div>
    </section>
  );
}
