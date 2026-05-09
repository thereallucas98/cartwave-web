import { CircleCheckBig, DollarSign, Shield } from "lucide-react";

const advantages = [
  "Redução de erros em repasses manuais",
  "Escalabilidade para milhares de transações",
  "Conformidade com regulações financeiras",
  "Integração simples via API REST",
  "Suporte a múltiplas moedas",
  "Conciliação automática",
];

const metrics = [
  {
    icon: DollarSign,
    value: "100%",
    label: "Automação nos repasses",
  },
  {
    icon: Shield,
    value: "Zero",
    label: "Erros de conciliação",
  },
];

export function SplitBenefits() {
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          <div>
            <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
              Benefícios do Split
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

          <div className="space-y-6">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-lg border bg-card shadow-sm"
              >
                <div className="p-6 text-center">
                  <m.icon
                    className="mx-auto mb-4 h-12 w-12 text-primary"
                    aria-hidden="true"
                  />
                  <div className="mb-2 text-2xl font-bold text-primary">{m.value}</div>
                  <div className="text-muted-foreground">{m.label}</div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
