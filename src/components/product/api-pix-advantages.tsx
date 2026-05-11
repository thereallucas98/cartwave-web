import { Clock, Shield, type LucideIcon } from "lucide-react";
import { AnimateIn } from "@/components/animate-in";

type Advantage = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const advantages: Advantage[] = [
  {
    icon: Clock,
    title: "Integração Rápida",
    description:
      "Integre nossa API em minutos com documentação clara e SDKs para principais linguagens de programação.",
  },
  {
    icon: Shield,
    title: "Suporte Especializado",
    description:
      "Equipe técnica dedicada para suporte durante a integração e operação da sua aplicação.",
  },
];

const stats = [
  { value: "99,5%", label: "Uptime" },
  { value: "<100ms", label: "Latência média" },
  { value: "24/7", label: "Disponibilidade" },
  { value: "1000+", label: "TPS suportadas" },
];

export function ApiPixAdvantages() {
  return (
    <section className="bg-muted/30 py-20">
      <div className="container mx-auto px-6">

        <AnimateIn direction="up">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Vantagens de integrar com a API da Cartwave
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Por que desenvolvedores escolhem nossa API de Pix
            </p>
          </div>
        </AnimateIn>

        <div className="grid items-center gap-12 md:grid-cols-2">

          {/* left: advantage list */}
          <AnimateIn direction="left">
          <div className="space-y-8">
            <div className="space-y-6">
              {advantages.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex items-start space-x-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold text-foreground">{title}</h3>
                    <p className="text-muted-foreground">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          </AnimateIn>

          {/* right: stats card */}
          <AnimateIn direction="right">
          <div className="relative">
            <div className="rounded-lg border bg-gradient-to-br from-primary/5 to-secondary/5 bg-card p-8 text-card-foreground shadow-sm">
              <div className="space-y-6">

                <div className="text-center">
                  <h3 className="mb-2 text-2xl font-bold text-foreground">Estatísticas da API</h3>
                  <p className="text-muted-foreground">Performance em números</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {stats.map(({ value, label }, i) => (
                    <div key={label} className="text-center">
                      <div className={`mb-1 text-3xl font-bold ${i % 2 === 0 ? "text-primary" : "text-secondary"}`}>
                        {value}
                      </div>
                      <div className="text-sm text-muted-foreground">{label}</div>
                    </div>
                  ))}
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
