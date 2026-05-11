import { type LucideIcon } from "lucide-react";
import { cn } from "@/utils";
import { AnimateIn } from "@/components/animate-in";

export type FeatureCardItem = {
  icon: LucideIcon;
  gradient: string;
  title: string;
  description: string;
};

type Props = {
  title: string;
  description: string;
  cards: FeatureCardItem[];
};

export function ProductFeatureCards({ title, description, cards }: Props) {
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto px-6">

        <AnimateIn direction="up">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              {title}
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              {description}
            </p>
          </div>
        </AnimateIn>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ icon: Icon, gradient, title: cardTitle, description: cardDesc }, i) => (
            <AnimateIn key={cardTitle} direction={i % 2 === 0 ? "left" : "right"} delay={i * 80}>
            <div
              className="group rounded-lg border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-card"
            >
              <div className="flex flex-col space-y-1.5 p-6">
                <div className={cn("mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r", gradient)}>
                  <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {cardTitle}
                </h3>
                <p className="text-sm text-muted-foreground">{cardDesc}</p>
              </div>
            </div>
            </AnimateIn>
          ))}
        </div>

      </div>
    </section>
  );
}
