import { ArrowUpDown, Users, Settings, Clock, ShoppingCart, CheckCircle } from "lucide-react";
import { ProductHero } from "@/components/product/ProductHero";
import { ProductFeatures, type FeatureCard } from "@/components/product/ProductFeatures";
import { ProductCTA } from "@/components/product/ProductCTA";

const cards: FeatureCard[] = [
  {
    icon: ArrowUpDown,
    title: "Divisão Automática",
    description: "Defina regras e divida valores automaticamente no momento do pagamento, sem intervenção manual.",
  },
  {
    icon: Users,
    title: "Múltiplos Destinatários",
    description: "Distribua para quantos recebedores precisar em uma única transação, com valores fixos ou percentuais.",
  },
  {
    icon: Settings,
    title: "Regras Flexíveis",
    description: "Configure divisões por porcentagem, valor fixo ou combinações de ambos por transação.",
  },
  {
    icon: Clock,
    title: "Histórico Completo",
    description: "Acesse o registro detalhado de todas as divisões realizadas, com filtros e exportação.",
  },
  {
    icon: ShoppingCart,
    title: "Pronto para Marketplace",
    description: "Estrutura ideal para plataformas que precisam repassar valores a vendedores e parceiros.",
  },
  {
    icon: CheckCircle,
    title: "Conciliação Simplificada",
    description: "Cada parte recebe um extrato individual, facilitando a conciliação financeira de todos os envolvidos.",
  },
];

export default function SplitPagamentosPage() {
  return (
    <>
      <ProductHero
        badge="Split de Pagamentos"
        title={
          <>
            Divida pagamentos de forma{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              automática
            </span>{" "}
            e inteligente
          </>
        }
        description="Distribua valores entre múltiplos destinatários com regras personalizadas no momento do pagamento. Ideal para marketplaces, franquias e plataformas."
      />
      <ProductFeatures
        title="Recursos e Funcionalidades"
        description="Uma solução robusta de split para negócios que precisam distribuir receita entre múltiplos parceiros."
        cards={cards}
      />
      <ProductCTA
        title="Automatize a divisão dos seus pagamentos"
        description="Configure suas regras de split e elimine o retrabalho de distribuição manual de receitas."
      />
    </>
  );
}
