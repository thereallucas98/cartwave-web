import { AnimateIn } from "@/components/animate-in";

const methods = [
  { emoji: "🏦", title: "Pix", description: "Pagamento instantâneo 24/7" },
  { emoji: "💳", title: "Cartão de Crédito", description: "Visa, Mastercard, Elo, etc." },
  { emoji: "💰", title: "Cartão de Débito", description: "Débito online seguro" },
  { emoji: "📄", title: "Boleto Bancário", description: "Com QR Code Pix integrado" },
];

export function CheckoutPaymentMethods() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">

        <AnimateIn direction="up">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Métodos de Pagamento
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ofereça todas as opções de pagamento que seus clientes preferem
            </p>
          </div>
        </AnimateIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {methods.map((m, i) => (
            <AnimateIn key={m.title} direction="up" delay={i * 80}>
            <div
              className="rounded-lg border bg-card text-card-foreground shadow-sm text-center p-6 hover:shadow-card transition-all duration-300"
            >
              <div className="p-6 pt-0">
                <div className="text-4xl mb-4">{m.emoji}</div>
                <h3 className="font-semibold text-foreground mb-2">{m.title}</h3>
                <p className="text-sm text-muted-foreground">{m.description}</p>
              </div>
            </div>
            </AnimateIn>
          ))}
        </div>

      </div>
    </section>
  );
}
