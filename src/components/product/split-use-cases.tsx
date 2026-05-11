import { Split, CircleCheckBig } from "lucide-react";
import { AnimateIn } from "@/components/animate-in";

const cases = [
  {
    title: "Marketplaces",
    description: "Distribua automaticamente entre vendedores e plataforma",
    items: [
      "Split automático por vendedor",
      "Taxas da plataforma separadas",
      "Múltiplos vendedores por pedido",
      "Relatórios individuais",
    ],
  },
  {
    title: "Franquias",
    description: "Gerencie repasses entre franqueadora e franqueados",
    items: [
      "Royalties automáticos",
      "Fundo de marketing",
      "Repasse para franqueados",
      "Controle centralizado",
    ],
  },
  {
    title: "Afiliados",
    description: "Automatize comissões para seu programa de afiliados",
    items: [
      "Comissões por venda",
      "Múltiplos níveis",
      "Pagamento automático",
      "Dashboard de afiliados",
    ],
  },
];

export function SplitUseCases() {
  return (
    <section className="bg-gradient-to-b from-background to-accent py-24">
      <div className="container mx-auto px-6">
        <AnimateIn direction="up">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Casos de Uso
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Soluções de split para diferentes modelos de negócio
            </p>
          </div>
        </AnimateIn>

        <div className="grid gap-8 md:grid-cols-3">
          {cases.map((c, i) => (
            <AnimateIn key={c.title} direction="up" delay={i * 100}>
            <div
              className="rounded-lg border bg-card shadow-sm transition-all duration-300 hover:shadow-card"
            >
              <div className="flex flex-col space-y-1.5 p-6">
                <div className="flex items-center space-x-3">
                  <Split className="h-6 w-6 text-primary" aria-hidden="true" />
                  <h3 className="text-xl font-semibold text-foreground">{c.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{c.description}</p>
              </div>
              <div className="p-6 pt-0">
                <ul className="space-y-2">
                  {c.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CircleCheckBig
                        className="h-4 w-4 flex-shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
