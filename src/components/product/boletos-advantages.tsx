import { CircleCheckBig } from "lucide-react";
import { AnimateIn } from "@/components/animate-in";

const advantages = [
  "Maior conversão com dupla opção de pagamento",
  "Redução do tempo de recebimento",
  "Gestão automatizada de cobrança",
  "Conciliação bancária simplificada",
  "Compliance com regulamentações bancárias",
];

export function BoletosAdvantages() {
  return (
    <section className="bg-gradient-to-b from-background to-accent py-24">
      <div className="container mx-auto px-6">

        <AnimateIn direction="up">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Vantagens da Nossa Solução
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Maximize suas conversões e simplifique o processo de cobrança
            </p>
          </div>
        </AnimateIn>

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* left: advantage list */}
          <AnimateIn direction="left">
          <div className="space-y-8">
            {advantages.map((text) => (
              <div key={text} className="flex items-start gap-4">
                <CircleCheckBig
                  className="mt-0.5 h-6 w-6 flex-shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="text-lg text-foreground">{text}</span>
              </div>
            ))}
          </div>
          </AnimateIn>

          {/* right: metrics card */}
          <AnimateIn direction="right">
          <div className="relative">
            <div className="rounded-lg border border-primary/20 bg-card bg-gradient-to-br from-primary/5 to-secondary/5 p-8 text-card-foreground shadow-sm">

              <div className="flex flex-col space-y-1.5 p-6">
                <h3 className="mb-6 text-center text-2xl font-semibold tracking-tight text-foreground">
                  Aumente suas Conversões
                </h3>
              </div>

              <div className="space-y-6 p-6 pt-0">
                <div className="text-center">
                  <div className="mb-2 text-4xl font-bold text-primary">+40%</div>
                  <div className="text-muted-foreground">Aumento na conversão de pagamentos</div>
                </div>
                <div className="text-center">
                  <div className="mb-2 text-4xl font-bold text-secondary">-60%</div>
                  <div className="text-muted-foreground">Redução no tempo de recebimento</div>
                </div>
              </div>

            </div>
          </div>
          </AnimateIn>

        </div>
      </div>
    </section>
  );
}
