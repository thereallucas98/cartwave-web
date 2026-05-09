import { FileText, QrCode, Calendar, Percent, Layers, RefreshCw } from "lucide-react";
import { ProductHero } from "@/components/product/ProductHero";
import { ProductFeatures, type FeatureCard } from "@/components/product/ProductFeatures";
import { ProductCTA } from "@/components/product/ProductCTA";

const cards: FeatureCard[] = [
  {
    icon: FileText,
    title: "Emissão Simplificada",
    description: "Gere boletos bancários via API REST com poucos parâmetros e documentação clara.",
  },
  {
    icon: QrCode,
    title: "QR Code Pix Integrado",
    description: "Cada boleto gerado vem automaticamente com QR Code Pix para pagamento instantâneo.",
  },
  {
    icon: Calendar,
    title: "Vencimento Flexível",
    description: "Defina datas de vencimento personalizadas e configure prazos de tolerância.",
  },
  {
    icon: Percent,
    title: "Juros e Multa Automáticos",
    description: "Configure regras de juros, multa e desconto por pontualidade de forma simples.",
  },
  {
    icon: Layers,
    title: "Emissão em Massa",
    description: "Gere centenas de boletos em lote com um único request via API.",
  },
  {
    icon: RefreshCw,
    title: "Conciliação Automática",
    description: "Acompanhe pagamentos em tempo real e automatize a conciliação financeira.",
  },
];

export default function BoletosPage() {
  return (
    <>
      <ProductHero
        badge="Emissão de Boletos"
        title={
          <>
            Boletos com{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              QR Code Pix
            </span>{" "}
            integrado
          </>
        }
        description="Maximize a conversão de pagamentos combinando boleto bancário e Pix em uma única cobrança. Simples de integrar, poderoso na prática."
      />
      <ProductFeatures
        title="Recursos e Funcionalidades"
        description="Uma solução completa de emissão de boletos com tudo que sua empresa precisa para cobrar com eficiência."
        cards={cards}
      />
      <ProductCTA
        title="Comece a emitir boletos hoje"
        description="Integre em minutos e aumente sua taxa de conversão de pagamentos com Pix e boleto na mesma cobrança."
      />
    </>
  );
}
