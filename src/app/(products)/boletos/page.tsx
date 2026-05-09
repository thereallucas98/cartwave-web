import { BoletosHero } from "@/components/product/BoletosHero";
import { BoletosFeatures } from "@/components/product/BoletosFeatures";
import { BoletosAdvantages } from "@/components/product/BoletosAdvantages";
import { BoletosCTA } from "@/components/product/BoletosCTA";

export default function BoletosPage() {
  return (
    <>
      <BoletosHero />
      <BoletosFeatures />
      <BoletosAdvantages />
      <BoletosCTA />
    </>
  );
}
