import { Settings } from "lucide-react";
import { AnimateIn } from "@/components/animate-in";

const items = [
  { title: "Branding Completo", description: "Logo, cores da marca, tipografia personalizada" },
  { title: "Layout Flexível", description: "Escolha entre diferentes layouts e posicionamentos" },
  { title: "Campos Personalizados", description: "Adicione campos extras conforme sua necessidade" },
  { title: "Métodos de Pagamento", description: "Ative/desative métodos específicos por produto" },
  { title: "Validações Customizadas", description: "Regras de validação específicas do seu negócio" },
];

export function CheckoutCustomization() {
  return (
    <section className="bg-gradient-to-b from-background to-accent py-24">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          <AnimateIn direction="left">
          <div className="space-y-8">
            {items.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex-shrink-0">
                  <Settings className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          </AnimateIn>

          <AnimateIn direction="right">
          <div className="relative">
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
              <div className="flex flex-col space-y-1.5 p-6">
                <h3 className="font-semibold tracking-tight text-2xl text-center text-foreground mb-6">
                  Resultados Comprovados
                </h3>
              </div>
              <div className="p-6 pt-0 space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">+35%</div>
                  <div className="text-muted-foreground">Aumento na taxa de conversão</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-secondary mb-2">-45%</div>
                  <div className="text-muted-foreground">Redução no abandono de carrinho</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">2x</div>
                  <div className="text-muted-foreground">Velocidade de carregamento</div>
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
