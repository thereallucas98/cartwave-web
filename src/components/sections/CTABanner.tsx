import { ArrowRight, MessageCircle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { AnimateIn } from "@/components/AnimateIn";
import { cn, whatsappUrl } from "@/utils";

const features = [
  {
    title: "Implementação gratuita",
    description: "Setup e integração sem custos adicionais",
  },
  {
    title: "Suporte dedicado",
    description: "Time técnico especializado 24/7",
  },
  {
    title: "Sem taxa de setup",
    description: "Pague apenas pelas transações processadas",
  },
];

export function CTABanner() {
  return (
    <section className="bg-gradient-to-br from-primary to-secondary py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <AnimateIn direction="up">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Pronto para revolucionar seus pagamentos?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Junte-se a mais de 1000 empresas que já escolheram a Cartwave para
            simplificar suas operações financeiras
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappUrl("sales", "startNow")}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "whiteSolid", size: "lg" }), "py-4")}
            >
              Começar agora
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={whatsappUrl("sales", "talkToSales")}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "whiteOutline", size: "lg" }), "py-4")}
            >
              <MessageCircle className="h-4 w-4" />
              Falar com vendas
            </a>
          </div>
        </AnimateIn>

        <AnimateIn direction="up" delay={200} className="mt-16">
          <ul className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-3">
            {features.map(({ title, description }) => (
              <li
                key={title}
                className="flex flex-col items-center gap-2 px-6 py-5 text-center"
              >
                <p className="text-base font-semibold">{title}</p>
                <p className="text-sm text-white/70">{description}</p>
              </li>
            ))}
          </ul>
        </AnimateIn>
      </div>
    </section>
  );
}
