import { ArrowRight, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn, whatsappUrl } from "@/utils";

type Props = {
  badge?: string;
  title: React.ReactNode;
  description: string;
};

export function ProductHero({ badge, title, description }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-muted via-background to-muted pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/10 to-secondary/10"
      />
      <div
        aria-hidden="true"
        className="absolute -left-12 top-1/3 -z-10 h-48 w-48 rounded-full bg-primary/20 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {badge && (
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/20">
              {badge}
            </span>
          )}
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappUrl("sales", "startNow")}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg" }), "py-4")}
            >
              Começar agora
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={whatsappUrl("sales", "talkToSales")}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "py-4")}
            >
              <MessageCircle className="h-4 w-4" />
              Falar com vendas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
