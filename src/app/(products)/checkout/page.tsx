import { Sliders, CreditCard, Smartphone, TrendingUp, BarChart, Globe } from "lucide-react";
import { ProductHero } from "@/components/product/ProductHero";
import { ProductFeatures, type FeatureCard } from "@/components/product/ProductFeatures";
import { ProductCTA } from "@/components/product/ProductCTA";

const cards: FeatureCard[] = [
  {
    icon: Sliders,
    title: "Design Totalmente Flexível",
    description: "Personalize cores, fontes e layout para que o checkout seja uma extensão da sua marca.",
  },
  {
    icon: CreditCard,
    title: "Múltiplos Métodos de Pagamento",
    description: "Pix, boleto, cartão de crédito e débito em um único checkout integrado.",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description: "Experiência otimizada para dispositivos móveis onde a maioria das compras acontece.",
  },
  {
    icon: TrendingUp,
    title: "Conversão Otimizada",
    description: "Fluxo reduzido de etapas, preenchimento automático e UX validada para maximizar conversões.",
  },
  {
    icon: BarChart,
    title: "Analytics Integrado",
    description: "Acompanhe abandono de carrinho, funil de conversão e métricas de pagamento em tempo real.",
  },
  {
    icon: Globe,
    title: "Alcance Global",
    description: "Suporte a múltiplas moedas e idiomas para expandir seu negócio além das fronteiras.",
  },
];

export default function CheckoutPage() {
  return (
    <>
      <ProductHero
        badge="Checkout Customizável"
        title={
          <>
            Checkout que{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              converte mais
            </span>{" "}
            e reflete sua marca
          </>
        }
        description="Crie experiências de pagamento únicas com nosso checkout totalmente personalizável. Design flexível, múltiplos métodos e mobile first."
      />
      <ProductFeatures
        title="Recursos e Funcionalidades"
        description="Tudo para oferecer uma experiência de checkout de alta conversão, personalizada e confiável."
        cards={cards}
      />
      <ProductCTA
        title="Comece a vender mais hoje"
        description="Configure seu checkout personalizado em minutos e veja sua taxa de conversão crescer."
      />
    </>
  );
}
