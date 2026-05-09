import { Zap, Shield, Clock, RefreshCw, ArrowUpDown, QrCode } from "lucide-react";
import { ProductHero } from "@/components/product/ProductHero";
import { ProductFeatures, type FeatureCard } from "@/components/product/ProductFeatures";
import { ProductCTA } from "@/components/product/ProductCTA";

const cards: FeatureCard[] = [
  {
    icon: Zap,
    title: "Processamento em Tempo Real",
    description: "Transações Pix confirmadas em segundos, com notificação imediata via webhook.",
  },
  {
    icon: QrCode,
    title: "QR Code Dinâmico",
    description: "Gere QR Codes com valor, descrição e expiração personalizados para cada cobrança.",
  },
  {
    icon: Clock,
    title: "Disponível 24/7",
    description: "Opere sem interrupções. Nossa infraestrutura garante disponibilidade total, inclusive feriados.",
  },
  {
    icon: ArrowUpDown,
    title: "Cash IN e Cash OUT",
    description: "Receba e envie Pix com uma única integração. Suporte a transferências em lote.",
  },
  {
    icon: RefreshCw,
    title: "Conciliação Automática",
    description: "Reconcilie transações automaticamente e elimine o trabalho manual de conferência.",
  },
  {
    icon: Shield,
    title: "Segurança e Compliance",
    description: "Certificações BACEN, criptografia ponta a ponta e monitoramento antifraude em tempo real.",
  },
];

export default function ApiPixPage() {
  return (
    <>
      <ProductHero
        badge="API de Pix"
        title={
          <>
            A API de{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Pix
            </span>{" "}
            mais robusta do mercado
          </>
        }
        description="Operações de Cash IN e Cash OUT com a API Pix mais completa, documentada e confiável do Brasil. Integre em horas, não em semanas."
      />
      <ProductFeatures
        title="Recursos e Funcionalidades"
        description="Tudo que você precisa para oferecer uma experiência de pagamento Pix completa aos seus clientes."
        cards={cards}
      />
      <ProductCTA
        title="Pronto para integrar o Pix?"
        description="Comece em minutos com nossa documentação completa e suporte técnico dedicado durante toda a integração."
      />
    </>
  );
}
