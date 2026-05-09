import { ArrowRight, CircleCheckBig, MessageCircle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn, whatsappUrl } from "@/utils";
import { DashboardMockup } from "@/components/DashboardMockup";

const checkpoints = [
  "Integração simples e rápida",
  "APIs de Pix, boletos e mais",
  "Suporte técnico especializado",
  "Compliance e segurança total",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-muted via-background to-muted pt-24 pb-16 sm:pt-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 animate-pulse bg-gradient-to-r from-primary/15 to-secondary/15"
      />
      <div
        aria-hidden="true"
        className="absolute -left-12 top-1/3 -z-10 h-48 w-48 rounded-full bg-primary/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute right-1/3 top-20 -z-10 h-3 w-3 rounded-full bg-primary"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="anim-hero-text">
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[60px]">
            Soluções de{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              pagamento
            </span>{" "}
            completas para empresas
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Simplifique suas operações financeiras com nossa plataforma de
            pagamentos. APIs robustas, processos automatizados e a segurança
            que sua empresa precisa.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {checkpoints.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-foreground"
              >
                <CircleCheckBig
                  className="h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl("sales", "startNow")}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Começar agora
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={whatsappUrl("sales", "talkToSales")}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              <MessageCircle className="h-4 w-4" />
              Falar com vendas
            </a>
          </div>
        </div>

        <div className="anim-hero-visual relative flex justify-center lg:justify-end">
          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}
