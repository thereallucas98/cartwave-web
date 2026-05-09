import { Users, BarChart, Link, DollarSign, Bell, Award } from "lucide-react";
import { ProductHero } from "@/components/product/ProductHero";
import { ProductFeatures, type FeatureCard } from "@/components/product/ProductFeatures";
import { ProductCTA } from "@/components/product/ProductCTA";

const cards: FeatureCard[] = [
  {
    icon: Users,
    title: "Rede de Indicadores",
    description: "Crie uma base de embaixadores da sua marca que indicam ativamente novos clientes.",
  },
  {
    icon: BarChart,
    title: "Dashboard Completo",
    description: "Acompanhe indicações, conversões e comissões em um painel centralizado e intuitivo.",
  },
  {
    icon: Link,
    title: "Links Personalizados",
    description: "Cada indicador recebe um link único e rastreável para compartilhar com sua rede.",
  },
  {
    icon: DollarSign,
    title: "Comissões Automáticas",
    description: "Pagamento automático de comissões assim que a indicação é convertida e validada.",
  },
  {
    icon: Bell,
    title: "Notificações em Tempo Real",
    description: "Indicadores recebem alertas instantâneos sobre o status de cada indicação.",
  },
  {
    icon: Award,
    title: "Programa de Recompensas",
    description: "Configure múltiplos tipos de recompensa: cashback, créditos, brindes e muito mais.",
  },
];

export default function IndicaGanhaPage() {
  return (
    <>
      <ProductHero
        badge="Indique e Ganhe"
        title={
          <>
            Transforme clientes em{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              promotores
            </span>{" "}
            do seu negócio
          </>
        }
        description="Programa de indicação completo para crescer sua base de clientes organicamente. Automatize comissões e acompanhe resultados em tempo real."
      />
      <ProductFeatures
        title="Recursos e Funcionalidades"
        description="Tudo para estruturar, escalar e gerenciar um programa de indicação eficiente e transparente."
        cards={cards}
      />
      <ProductCTA
        title="Ative seu programa de indicação"
        description="Comece a crescer organicamente hoje. Configure em minutos e deixe seus clientes venderem por você."
      />
    </>
  );
}
