import type { Metadata } from "next";
import { Zap, QrCode, Bell, Shield, BarChart, Code2 } from "lucide-react";

export const metadata: Metadata = {
  title: "API de Pix",
  description:
    "Processe pagamentos Pix em tempo real, 24/7, com QR Code dinâmico, webhooks instantâneos e a API mais robusta do mercado. Integração em minutos.",
};
import { ApiPixHero } from "@/components/product/api-pix-hero";
import { ProductFeatures, type FeatureCard } from "@/components/product/product-features";
import { ApiPixAdvantages } from "@/components/product/api-pix-advantages";
import { ApiPixDocs } from "@/components/product/api-pix-docs";
import { ApiPixCTA } from "@/components/product/api-pix-cta";

const cards: FeatureCard[] = [
  {
    icon: Zap,
    title: "Pagamentos Instantâneos",
    description:
      "Processe pagamentos Pix em tempo real, 24 horas por dia, 7 dias por semana, incluindo finais de semana e feriados.",
  },
  {
    icon: QrCode,
    title: "QR Code Dinâmico",
    description:
      "Gere QR Codes únicos para cada transação com valores específicos e informações personalizadas.",
  },
  {
    icon: Bell,
    title: "Webhooks em Tempo Real",
    description:
      "Receba notificações instantâneas sobre o status dos pagamentos diretamente na sua aplicação.",
  },
  {
    icon: Shield,
    title: "Segurança Avançada",
    description:
      "Criptografia de ponta a ponta e conformidade com os padrões de segurança do Banco Central.",
  },
  {
    icon: BarChart,
    title: "Relatórios Detalhados",
    description:
      "Acompanhe todas as transações com relatórios completos e dados em tempo real para análise.",
  },
  {
    icon: Code2,
    title: "Documentação Completa",
    description:
      "Documentação técnica detalhada com exemplos de código e guias de integração passo a passo.",
  },
];

export default function ApiPixPage() {
  return (
    <>
      <ApiPixHero />
      <ProductFeatures
        title="Recursos da nossa API de Pix"
        description="Uma API completa e robusta para todas as suas necessidades de pagamento via Pix"
        cards={cards}
      />
      <ApiPixAdvantages />
      <ApiPixDocs />
      <ApiPixCTA />
    </>
  );
}
