import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils";

export function BoletosCTA() {
  return (
    <section className="bg-primary py-24 text-white">
      <div className="container mx-auto px-6 text-center">

        <h2 className="mb-6 text-3xl font-bold md:text-4xl">
          Pronto para Otimizar seus Recebimentos?
        </h2>

        <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
          Entre em contato conosco e descubra como nossa solução de boletos pode
          transformar sua gestão financeira.
        </p>

        <button
          type="submit"
          className={cn(buttonVariants({ variant: "whiteSolid" }), "px-8")}
        >
          Solicitar Demonstração
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>

      </div>
    </section>
  );
}
