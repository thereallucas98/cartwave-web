import { AnimateIn } from "@/components/animate-in";
import { ScrollingLogos } from "@/components/scrolling-logos";

export function TrustStrip() {
  return (
    <section
      aria-label="Empresas que confiam na Cartwave"
      className="border-y border-border bg-background py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn direction="up">
          <p className="text-center text-sm text-muted-foreground">
            Mais de{" "}
            <span className="font-semibold text-primary">1000+ empresas</span>{" "}
            confiam na Cartwave
          </p>
        </AnimateIn>
      </div>

      <ScrollingLogos />
    </section>
  );
}
