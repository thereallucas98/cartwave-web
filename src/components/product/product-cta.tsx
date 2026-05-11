import { ArrowRight, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn, whatsappUrl } from "@/utils";

type Props = {
  title: string;
  description: string;
};

export function ProductCTA({ title, description }: Props) {
  return (
    <section className="bg-gradient-to-br from-primary to-secondary py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
          {description}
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
      </div>
    </section>
  );
}
