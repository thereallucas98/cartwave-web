import { type LucideIcon } from "lucide-react";
import { cn } from "@/utils";
import { AnimateIn } from "@/components/animate-in";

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
    <section className="bg-background py-20">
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
          {cards.map(({ icon: Icon, title: cardTitle, description: cardDesc }, i) => (
            <AnimateIn key={cardTitle} direction={i % 2 === 0 ? "left" : "right"} delay={i * 80}>
            <div
              className="rounded-lg border bg-card text-center text-card-foreground shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="flex flex-col space-y-1.5 p-6">
                <Icon
                  aria-hidden="true"
                  className={cn(
                    "mx-auto mb-4 h-12 w-12",
                    i % 2 === 0 ? "text-primary" : "text-secondary",
                  )}
                />
                <h3 className="text-2xl font-semibold leading-none tracking-tight">
                  {cardTitle}
                </h3>
              </div>
              <div className="p-6 pt-0">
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
