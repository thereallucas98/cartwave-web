import type { Metadata } from "next";
import { Banknote, QrCode, Calendar, TrendingUp, Zap, Shield, CircleCheckBig } from "lucide-react";

export const metadata: Metadata = {
  title: "Emissão de Boletos",
  description:
    "Gere boletos bancários com QR Code Pix integrado, vencimento flexível, juros automáticos e status em tempo real via webhooks. Maximize a conversão dos seus recebimentos.",
};
import { ProductGradientHero } from "@/components/product/product-gradient-hero";
import { ProductFeatureCards, type FeatureCardItem } from "@/components/product/product-feature-cards";
import { BoletosAdvantages } from "@/components/product/boletos-advantages";
import { ProductSolidCTA } from "@/components/product/product-solid-cta";
import { whatsappUrl } from "@/utils";

const cards: FeatureCardItem[] = [
  {
    icon: QrCode,
    gradient: "from-primary to-primary/80",
    title: "QR Code Pix Integrado",
    description: "Cada boleto inclui automaticamente um QR Code Pix para pagamento instantâneo",
  },
  {
    icon: Calendar,
    gradient: "from-secondary to-secondary/80",
    title: "Vencimento Flexível",
    description: "Configure datas de vencimento personalizadas e regras de cobrança automática",
  },
  {
    icon: TrendingUp,
    gradient: "from-primary to-secondary",
    title: "Juros e Multa",
    description: "Aplicação automática de juros e multa após o vencimento conforme configuração",
  },
  {
    icon: Zap,
    gradient: "from-secondary to-primary",
    title: "API REST Completa",
    description: "Integração simples via API REST com documentação completa e SDKs disponíveis",
  },
  {
    icon: Shield,
    gradient: "from-primary/80 to-secondary/80",
    title: "Segurança Garantida",
    description: "Todos os boletos são gerados com máxima segurança e validação bancária",
  },
  {
    icon: CircleCheckBig,
    gradient: "from-secondary/80 to-primary/80",
    title: "Status em Tempo Real",
    description: "Acompanhe o status de pagamento dos boletos em tempo real via webhooks",
  },
];

export default function BoletosPage() {
  return (
    <>
      <ProductGradientHero
        h1Line1="Emissão de Boletos"
        h1Span="com QR Code Pix"
        description="Gere boletos bancários com QR Code Pix integrado para maximizar a conversão de pagamentos. Ofereça aos seus clientes múltiplas formas de pagamento em um só documento."
        primaryBtnLabel="Solicitar Demonstração"
        secondaryBtn={{
          kind: "link",
          href: whatsappUrl("sales", "talkToExpert"),
          label: "Fale com um especialista",
        }}
        cardIcon={Banknote}
        features={[
          { icon: QrCode, label: "QR Code Pix integrado" },
          { icon: Calendar, label: "Vencimento flexível" },
          { icon: TrendingUp, label: "Juros e multa automáticos" },
        ]}
      />
      <ProductFeatureCards
        title="Recursos Completos"
        description="Nossa solução de boletos oferece tudo que você precisa para otimizar seus recebimentos"
        cards={cards}
      />
      <BoletosAdvantages />
      <ProductSolidCTA
        title="Pronto para Otimizar seus Recebimentos?"
        description="Entre em contato conosco e descubra como nossa solução de boletos pode transformar sua gestão financeira."
        btnLabel="Solicitar Demonstração"
      />
    </>
  );
}
