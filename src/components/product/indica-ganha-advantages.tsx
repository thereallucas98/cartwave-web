import { CircleCheckBig } from "lucide-react";
import { AnimateIn } from "@/components/animate-in";

const advantages = [
  "Redução do CAC (Custo de Aquisição de Clientes)",
  "Crescimento orgânico e sustentável",
  "Maior engajamento dos usuários",
  "ROI mensurável e transparente",
  "Implementação rápida e simples",
  "Escalabilidade automática",
];

export function IndicaGanhaAdvantages() {
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* left: H2 + advantage list — H2 inside the column, left-aligned */}
          <AnimateIn direction="left">
          <div>
            <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
              Vantagens do Programa
            </h2>
            <div className="space-y-6">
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
          </div>

          </AnimateIn>

          {/* right: 2 independent metric cards stacked */}
          <AnimateIn direction="right">
          <div className="grid grid-cols-1 gap-6">
            <div className="rounded-lg border border-primary/20 bg-card bg-gradient-to-br from-primary/5 to-secondary/5 p-6 text-card-foreground shadow-sm">
              <div className="mb-2 text-center text-4xl font-bold text-primary">3x</div>
              <div className="text-center text-muted-foreground">
                Maior taxa de conversão vs. marketing tradicional
              </div>
            </div>
            <div className="rounded-lg border border-secondary/20 bg-card bg-gradient-to-br from-secondary/5 to-primary/5 p-6 text-card-foreground shadow-sm">
              <div className="mb-2 text-center text-4xl font-bold text-secondary">-50%</div>
              <div className="text-center text-muted-foreground">
                Redução no custo de aquisição
              </div>
            </div>
          </div>
          </AnimateIn>

        </div>
      </div>
    </section>
  );
}
