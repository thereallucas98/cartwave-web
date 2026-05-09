import { ArrowRight, MessageCircle, QrCode, Zap, CircleCheckBig } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn, whatsappUrl } from "@/utils";
import { EXTERNAL_URLS } from "@/constants";

const bullets = [
  "Pagamentos 24/7 em tempo real",
  "QR Code dinâmico e estático",
  "Webhooks para notificações instantâneas",
  "Conciliação automática",
];

function ApiMock() {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* decorative balls */}
      <div
        aria-hidden="true"
        className="absolute -right-4 -top-4 h-8 w-8 animate-bounce rounded-full bg-primary"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-4 -left-4 h-6 w-6 animate-pulse rounded-full bg-secondary"
      />

      {/* card */}
      <div className="relative rounded-2xl bg-white p-8 shadow-hero">
        <div className="space-y-6">

          {/* title row */}
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-secondary">API Pix Cartwave</h3>
            <div aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          </div>

          {/* rows */}
          <div className="space-y-4">

            {/* QR Code row */}
            <div className="flex items-center justify-between rounded-lg bg-accent p-4">
              <div className="flex items-center space-x-3">
                <QrCode className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-foreground">QR Code gerado</p>
                  <p className="text-xs text-muted-foreground">Método POST</p>
                </div>
              </div>
              <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-white">
                200 OK
              </span>
            </div>

            {/* Webhook row */}
            <div className="flex items-center justify-between rounded-lg bg-accent p-4">
              <div className="flex items-center space-x-3">
                <Zap className="h-8 w-8 shrink-0 text-secondary" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-foreground">Webhook enviado</p>
                  <p className="text-xs text-muted-foreground">Pagamento confirmado</p>
                </div>
              </div>
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-white">
                PAID
              </span>
            </div>

            {/* bottom bar */}
            <div className="rounded-lg bg-gray-100 px-4 py-3">
              <span className="text-sm font-medium text-gray-700">
                Integração em minutos
              </span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export function ApiPixHero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-accent via-background to-muted pt-20">
      {/* overlay texture placeholder */}
      <div aria-hidden="true" className="absolute inset-0 opacity-5" />
      {/* breathing gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 animate-pulse bg-gradient-to-r from-primary/10 to-secondary/10"
      />

      <div className="container relative z-10 mx-auto px-6 py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* left: text */}
          <div>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/20">
              API de Pix
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-[56px]">
              API de Pix com{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                fácil integração
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Feita para desenvolvedores, a API de Pix da Cartwave oferece uma
              solução completa para pagamentos instantâneos, unindo simplicidade
              e segurança para otimizar a operação financeira da sua empresa.
            </p>

            <ul className="mt-8 flex flex-col gap-3">
              {bullets.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm text-foreground">
                  <CircleCheckBig className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={EXTERNAL_URLS.register}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ size: "lg" }), "py-4")}
              >
                Abra sua conta
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={whatsappUrl("sales", "talkToSales")}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "py-4")}
              >
                <MessageCircle className="h-4 w-4" />
                Fale com vendas
              </a>
            </div>
          </div>

          {/* right: mock */}
          <div className="flex justify-center lg:justify-end">
            <ApiMock />
          </div>

        </div>
      </div>
    </section>
  );
}
