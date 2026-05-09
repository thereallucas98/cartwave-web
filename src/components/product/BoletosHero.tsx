import { ArrowRight, Banknote, QrCode, Calendar, TrendingUp } from "lucide-react";
import { whatsappUrl } from "@/utils";

const features = [
  { icon: QrCode, label: "QR Code Pix integrado" },
  { icon: Calendar, label: "Vencimento flexível" },
  { icon: TrendingUp, label: "Juros e multa automáticos" },
];

export function BoletosHero() {
  return (
    <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-24">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* left: text + buttons */}
          <div>
            <h1 className="mb-6 text-4xl font-bold text-foreground md:text-5xl">
              Emissão de Boletos
              <span className="block text-primary">com QR Code Pix</span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground">
              Gere boletos bancários com QR Code Pix integrado para maximizar a conversão
              de pagamentos. Ofereça aos seus clientes múltiplas formas de pagamento em
              um só documento.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <button className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-primary px-8 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90">
                Solicitar Demonstração
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={whatsappUrl("sales", "talkToExpert")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border bg-background px-8 text-sm font-medium text-foreground transition-all hover:bg-accent hover:text-accent-foreground"
              >
                Fale com um especialista
              </a>
            </div>
          </div>

          {/* right: gradient card */}
          <div className="relative">
            <div className="rounded-2xl bg-gradient-to-r from-primary to-secondary p-8 shadow-card">
              <Banknote className="mb-4 h-16 w-16 text-white" aria-hidden="true" />
              <div className="space-y-4">
                {features.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
