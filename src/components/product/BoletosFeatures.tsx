import { QrCode, Calendar, TrendingUp, Zap, Shield, CircleCheckBig, type LucideIcon } from "lucide-react";
import { cn } from "@/utils";

type Card = {
  icon: LucideIcon;
  gradient: string;
  title: string;
  description: string;
};

const cards: Card[] = [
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

export function BoletosFeatures() {
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto px-6">

        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Recursos Completos
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Nossa solução de boletos oferece tudo que você precisa para otimizar seus recebimentos
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ icon: Icon, gradient, title, description }) => (
            <div
              key={title}
              className="group rounded-lg border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-card"
            >
              <div className="flex flex-col space-y-1.5 p-6">
                <div className={cn("mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r", gradient)}>
                  <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
