import { Hero } from "@/components/sections/hero";
import { TrustStrip } from "@/components/sections/trust-strip";
import { Products } from "@/components/sections/products";
import { Benefits } from "@/components/sections/benefits";
import { Stats } from "@/components/sections/stats";
import { CTABanner } from "@/components/sections/cta-banner";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Products />
      <Benefits />
      <Stats />
      <CTABanner />
    </>
  );
}
