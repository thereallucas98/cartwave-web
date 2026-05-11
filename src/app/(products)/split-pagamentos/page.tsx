import type { Metadata } from "next";
import { Split, Calculator, Users, Settings, Clock, Shield, ChartColumn, DollarSign } from "lucide-react";

export const metadata: Metadata = {
  title: "Split de Pagamentos",
  description:
    "Distribua valores automaticamente entre múltiplos destinatários com regras personalizadas. Ideal para marketplaces, franquias e plataformas que precisam automatizar repasses.",
};
import { whatsappUrl } from "@/utils";
import { ProductGradientHero } from "@/components/product/product-gradient-hero";
import { ProductFeatureCards, type FeatureCardItem } from "@/components/product/product-feature-cards";
import { SplitUseCases } from "@/components/product/split-use-cases";
import { SplitBenefits } from "@/components/product/split-benefits";
import { ProductSolidCTA } from "@/components/product/product-solid-cta";

const cards: FeatureCardItem[] = [
  {
    icon: Calculator,
    gradient: "from-primary to-primary/80",
    title: "Divisão Automática",
    description: "Defina regras e divida valores automaticamente no momento do pagamento, sem intervenção manual",
  },
  {
    icon: Users,
    gradient: "from-secondary to-secondary/80",
    title: "Múltiplos Destinatários",
    description: "Distribua para quantos recebedores precisar em uma única transação, com valores fixos ou percentuais",
  },
  {
    icon: Settings,
    gradient: "from-primary to-secondary",
    title: "Regras Flexíveis",
    description: "Configure divisões por porcentagem, valor fixo ou combinações de ambos por transação",
  },
  {
    icon: Clock,
    gradient: "from-secondary to-primary",
    title: "Histórico Completo",
    description: "Acesse o registro detalhado de todas as divisões realizadas, com filtros e exportação",
  },
  {
    icon: Shield,
    gradient: "from-primary/80 to-secondary/80",
    title: "Segurança e Compliance",
    description: "Todos os repasses são processados com máxima segurança e em conformidade com regulações",
  },
  {
    icon: ChartColumn,
    gradient: "from-secondary/80 to-primary/80",
    title: "Relatórios Detalhados",
    description: "Dashboards completos de performance, volume de repasses e conciliação financeira",
  },
];

export default function SplitPagamentosPage() {
  return (
    <>
      <ProductGradientHero
        h1Line1="Split de"
        h1Span="Pagamentos"
        description="Distribua valores entre múltiplos destinatários com regras personalizadas no momento do pagamento. Ideal para marketplaces, franquias e plataformas que precisam automatizar repasses."
        primaryBtnLabel="Solicitar Demonstração"
        secondaryBtn={{ kind: "link", href: whatsappUrl("specialist", "talkToExpert"), label: "Ver demonstração" }}
        cardIcon={Split}
        features={[
          { icon: Calculator, label: "Divisão automática" },
          { icon: Users, label: "Múltiplos destinatários" },
          { icon: Settings, label: "Regras flexíveis" },
        ]}
      />
      <ProductFeatureCards
        title="Recursos Avançados"
        description="Uma solução robusta de split para negócios que precisam distribuir receita entre múltiplos parceiros"
        cards={cards}
      />
      <SplitUseCases />
      <SplitBenefits
        title="Benefícios do Split"
        advantages={[
          "Redução de erros em repasses manuais",
          "Escalabilidade para milhares de transações",
          "Conformidade com regulações financeiras",
          "Integração simples via API REST",
          "Suporte a múltiplas moedas",
          "Conciliação automática",
        ]}
        metrics={[
          { icon: DollarSign, value: "100%", label: "Automação nos repasses", colorVariant: "primary" },
          { icon: Shield, value: "Zero", label: "Erros de conciliação", colorVariant: "secondary" },
        ]}
      />
      <ProductSolidCTA
        title="Simplifique seus Repasses Hoje"
        description="Configure suas regras de split e elimine o retrabalho de distribuição manual de receitas."
        btnLabel="Começar Agora"
      />
    </>
  );
}
