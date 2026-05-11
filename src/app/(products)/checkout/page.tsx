import type { Metadata } from "next";
import { ShoppingCart, Palette, CreditCard, Smartphone, TrendingUp, Shield, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Checkout Customizável",
  description:
    "Crie experiências de pagamento únicas com design flexível, múltiplos métodos de pagamento, mobile first e otimização de conversão. Carregamento em menos de 2 segundos.",
};
import { whatsappUrl } from "@/utils";
import { ProductGradientHero } from "@/components/product/product-gradient-hero";
import { ProductFeatureCards, type FeatureCardItem } from "@/components/product/product-feature-cards";
import { CheckoutCustomization } from "@/components/product/checkout-customization";
import { CheckoutPaymentMethods } from "@/components/product/checkout-payment-methods";
import { SplitBenefits } from "@/components/product/split-benefits";
import { ProductSolidCTA } from "@/components/product/product-solid-cta";

const cards: FeatureCardItem[] = [
  {
    icon: Palette,
    gradient: "from-primary to-primary/80",
    title: "Design Flexível",
    description: "Personalize cores, fontes, layout e elementos visuais para combinar com sua marca",
  },
  {
    icon: CreditCard,
    gradient: "from-secondary to-secondary/80",
    title: "Múltiplos Métodos",
    description: "Pix, cartão de crédito/débito, boleto e carteiras digitais em um só lugar",
  },
  {
    icon: Smartphone,
    gradient: "from-primary to-secondary",
    title: "Mobile First",
    description: "Otimizado para dispositivos móveis com experiência fluida em qualquer tela",
  },
  {
    icon: TrendingUp,
    gradient: "from-secondary to-primary",
    title: "Conversão Otimizada",
    description: "Features especializadas para aumentar a taxa de conversão de pagamentos",
  },
  {
    icon: Shield,
    gradient: "from-primary/80 to-secondary/80",
    title: "Segurança Máxima",
    description: "Proteção contra fraudes e compliance com padrões de segurança internacionais",
  },
  {
    icon: Zap,
    gradient: "from-secondary/80 to-primary/80",
    title: "Loading Rápido",
    description: "Carregamento ultra-rápido para não perder vendas por lentidão",
  },
];

export default function CheckoutPage() {
  return (
    <>
      <ProductGradientHero
        h1Line1="Checkout"
        h1Span="Customizável"
        description="Crie experiências de pagamento únicas com nosso checkout totalmente personalizável. Design flexível, múltiplos métodos de pagamento e otimização para conversão."
        primaryBtnLabel="Criar Checkout"
        secondaryBtn={{ kind: "link", href: whatsappUrl("specialist", "talkToExpert"), label: "Ver exemplos" }}
        cardIcon={ShoppingCart}
        features={[
          { icon: Palette, label: "Design flexível" },
          { icon: CreditCard, label: "Múltiplos métodos" },
          { icon: Smartphone, label: "Mobile first" },
        ]}
      />
      <ProductFeatureCards
        title="Recursos Poderosos"
        description="Tudo que você precisa para criar um checkout que converte mais e oferece a melhor experiência"
        cards={cards}
      />
      <CheckoutCustomization />
      <CheckoutPaymentMethods />
      <SplitBenefits
        title="Por que Escolher Nosso Checkout?"
        advantages={[
          "Interface intuitiva e user-friendly",
          "Integração rápida via API ou SDK",
          "Suporte completo a PWA",
          "Analytics detalhados de conversão",
          "Testes A/B integrados",
          "Suporte técnico especializado",
        ]}
        metrics={[
          { icon: Zap, value: "<2s", label: "Tempo médio de carregamento", colorVariant: "primary" },
          { icon: Shield, value: "99,5%", label: "Disponibilidade garantida", colorVariant: "secondary" },
        ]}
      />
      <ProductSolidCTA
        title="Pronto para Aumentar suas Conversões?"
        description="Crie um checkout personalizado que reflita sua marca e maximize suas vendas online."
        btnLabel="Criar Checkout Agora"
      />
    </>
  );
}
