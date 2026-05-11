import type { Metadata } from "next";
import {
  Users, UserPlus, DollarSign, ChartColumn,
  Link, Target, Gift, TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Indique e Ganhe",
  description:
    "Cresça sua base de clientes organicamente com nosso programa de indicações completo. Links personalizados, comissões automáticas e dashboard de performance em tempo real.",
};
import { whatsappUrl } from "@/utils";
import { ProductGradientHero } from "@/components/product/product-gradient-hero";
import { ProductFeatureCards, type FeatureCardItem } from "@/components/product/product-feature-cards";
import { ProductSteps } from "@/components/product/product-steps";
import { IndicaGanhaAdvantages } from "@/components/product/indica-ganha-advantages";
import { ProductSolidCTA } from "@/components/product/product-solid-cta";

const cards: FeatureCardItem[] = [
  {
    icon: ChartColumn,
    gradient: "from-primary to-primary/80",
    title: "Dashboard de Indicações",
    description: "Acompanhe todas as indicações, conversões e performance em tempo real",
  },
  {
    icon: DollarSign,
    gradient: "from-secondary to-secondary/80",
    title: "Comissões Automáticas",
    description: "Sistema automatizado de cálculo e pagamento de comissões por indicação",
  },
  {
    icon: Link,
    gradient: "from-primary to-secondary",
    title: "Links Personalizados",
    description: "Gere links únicos de indicação personalizados para cada usuário",
  },
  {
    icon: Target,
    gradient: "from-secondary to-primary",
    title: "Metas e Incentivos",
    description: "Configure metas de indicação com recompensas progressivas",
  },
  {
    icon: Gift,
    gradient: "from-primary/80 to-secondary/80",
    title: "Sistema de Recompensas",
    description: "Múltiplos tipos de recompensas: dinheiro, créditos, bônus e prêmios",
  },
  {
    icon: TrendingUp,
    gradient: "from-secondary/80 to-primary/80",
    title: "Relatórios Detalhados",
    description: "Acesse relatórios completos de performance, ROI e evolução do programa de indicações",
  },
];

export default function IndicaGanhaPage() {
  return (
    <>
      <ProductGradientHero
        h1Line1="Programa"
        h1Span="Indique e Ganhe"
        description="Cresça sua base de clientes organicamente com nosso programa de indicações completo. Transforme seus usuários em embaixadores da sua marca e gere receita através de indicações."
        primaryBtnLabel="Implementar Programa"
        secondaryBtn={{ kind: "link", href: whatsappUrl("specialist", "talkToExpert"), label: "Ver demonstração" }}
        cardIcon={Users}
        features={[
          { icon: UserPlus, label: "Crescimento orgânico" },
          { icon: DollarSign, label: "Comissões automáticas" },
          { icon: ChartColumn, label: "Analytics detalhados" },
        ]}
      />
      <ProductFeatureCards
        title="Funcionalidades Completas"
        description="Tudo que você precisa para criar um programa de indicações eficiente e escalável"
        cards={cards}
      />
      <ProductSteps
        title="Como Funciona"
        description="Processo simples e eficiente em poucos passos"
        steps={[
          { number: "01", title: "Configuração", description: "Configure as regras do programa, comissões e recompensas" },
          { number: "02", title: "Links Únicos", description: "Cada usuário recebe um link personalizado de indicação" },
          { number: "03", title: "Compartilhamento", description: "Usuários compartilham seus links com amigos e contatos" },
          { number: "04", title: "Recompensas", description: "Comissões são calculadas e pagas automaticamente" },
        ]}
      />
      <IndicaGanhaAdvantages />
      <ProductSolidCTA
        title="Pronto para Acelerar seu Crescimento?"
        description="Implemente nosso programa Indique e Ganhe e transforme seus usuários em promotores da sua marca."
        btnLabel="Começar Programa"
      />
    </>
  );
}
