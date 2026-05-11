import { buttonVariants } from "@/components/ui/button";
import { cn, whatsappUrl } from "@/utils";
import { AnimateIn } from "@/components/animate-in";

export function ApiPixCTA() {
  return (
    <section className="bg-gradient-to-r from-primary to-secondary py-20">
      <div className="container mx-auto px-6 text-center">
        <AnimateIn direction="up">
        <div className="mx-auto max-w-3xl space-y-6">

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Comece a integrar hoje mesmo
          </h2>

          <p className="text-xl text-white/90">
            Crie sua conta gratuita e comece a processar pagamentos Pix em minutos com
            nossa API robusta e segura.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={whatsappUrl("specialist", "talkToExpert")}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "whiteSolid" }), "px-8")}
            >
              Criar Conta Grátis
            </a>
            <a
              href={whatsappUrl("specialist", "talkToExpert")}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "whiteSolid" }), "px-8")}
            >
              Ver Documentação
            </a>
          </div>

        </div>
        </AnimateIn>
      </div>
    </section>
  );
}
