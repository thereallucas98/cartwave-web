import { type LucideIcon } from "lucide-react";
import { AnimateIn } from "@/components/AnimateIn";

export type FeatureCard = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type Props = {
  title: string;
  description: string;
  cards: FeatureCard[];
};

export function ProductFeatures({ title, description, cards }: Props) {
  return (
    <section className="bg-gradient-to-b from-background to-muted py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn direction="up">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">
              {description}
            </p>
          </div>
        </AnimateIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ icon: Icon, title: cardTitle, description: cardDesc }, i) => (
            <AnimateIn
              key={cardTitle}
              direction={i % 2 === 0 ? "left" : "right"}
              delay={i * 80}
            >
              <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] sm:p-8">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-white to-primary/30 text-primary transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/30"
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                  {cardTitle}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {cardDesc}
                </p>
              </article>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
