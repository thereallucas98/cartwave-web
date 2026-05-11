import { Download, Webhook, ExternalLink } from "lucide-react";
import { AnimateIn } from "@/components/animate-in";
import { buttonVariants } from "@/components/ui/button";
import { cn, whatsappUrl } from "@/utils";
import { EXTERNAL_URLS } from "@/constants";

const cardBtnClass =
  "inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border bg-background px-4 py-2 text-sm font-medium text-foreground transition-all hover:bg-accent hover:text-accent-foreground";

export function ApiPixDocs() {
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-6">

        <AnimateIn direction="up">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Documentação e Recursos
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Tudo que você precisa para integrar nossa API de Pix
            </p>
          </div>
        </AnimateIn>

        <div className="grid gap-8 md:grid-cols-2">

          {/* Card 1 — Manual de Integração */}
          <AnimateIn direction="left">
          <div className="rounded-lg border bg-card text-card-foreground shadow-sm transition-shadow hover:shadow-lg">
            <div className="flex flex-col space-y-1.5 p-6">
              <div className="flex items-center space-x-3">
                <Download className="h-8 w-8 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="text-2xl font-semibold leading-none tracking-tight">
                    Manual de Integração
                  </h3>
                  <p className="text-sm text-muted-foreground">Guia completo passo a passo</p>
                </div>
              </div>
            </div>
            <div className="p-6 pt-0">
              <a
                href={EXTERNAL_URLS.docs}
                target="_blank"
                rel="noopener noreferrer"
                className={cardBtnClass}
              >
                Acessar Manual
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          </AnimateIn>

          {/* Card 2 — Referência da API */}
          <AnimateIn direction="right">
          <div className="rounded-lg border bg-card text-card-foreground shadow-sm transition-shadow hover:shadow-lg">
            <div className="flex flex-col space-y-1.5 p-6">
              <div className="flex items-center space-x-3">
                <Webhook className="h-8 w-8 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="text-2xl font-semibold leading-none tracking-tight">
                    Referência da API
                  </h3>
                  <p className="text-sm text-muted-foreground">Documentação técnica detalhada</p>
                </div>
              </div>
            </div>
            <div className="p-6 pt-0">
              <a
                href={whatsappUrl("specialist", "talkToExpert")}
                target="_blank"
                rel="noopener noreferrer"
                className={cardBtnClass}
              >
                Ver Referência
              </a>
            </div>
          </div>
          </AnimateIn>

        </div>

        {/* Support banner */}
        <AnimateIn direction="up">
        <div className="mt-16 text-center">
          <div className="mx-auto max-w-4xl rounded-lg border bg-card bg-gradient-to-r from-primary/5 to-secondary/5 p-8 text-card-foreground shadow-sm">
            <div className="space-y-6">

              <div>
                <h3 className="mb-4 text-2xl font-bold text-foreground">
                  Precisa de ajuda com a integração?
                </h3>
                <p className="mb-6 text-lg text-muted-foreground">
                  Nossa equipe técnica está pronta para ajudar você a implementar a
                  API de Pix da maneira mais eficiente.
                </p>
              </div>

              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <a
                  href={whatsappUrl("sales", "talkToExpert")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants(), "h-11 px-8")}
                >
                  Falar com Especialista
                </a>
                <a
                  href={whatsappUrl("sales", "scheduleDemo")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border bg-background px-8 text-sm font-medium text-foreground transition-all hover:bg-accent hover:text-accent-foreground"
                >
                  Agendar Demonstração
                </a>
              </div>

            </div>
          </div>
        </div>
        </AnimateIn>

      </div>
    </section>
  );
}
