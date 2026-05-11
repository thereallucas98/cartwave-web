import { type LucideIcon, CircleCheckBig } from "lucide-react";
import { cn } from "@/utils";
import { AnimateIn } from "@/components/animate-in";

type Metric = {
  icon: LucideIcon;
  value: string;
  label: string;
  colorVariant: "primary" | "secondary";
};

type Props = {
  title: string;
  advantages: string[];
  metrics: [Metric, Metric];
};

export function SplitBenefits({ title, advantages, metrics }: Props) {
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          <AnimateIn direction="left">
            <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
              {title}
            </h2>
            <div className="space-y-6">
              {advantages.map((text) => (
                <div key={text} className="flex items-start gap-4">
                  <CircleCheckBig
                    className="mt-0.5 h-6 w-6 flex-shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span className="text-lg text-foreground">{text}</span>
                </div>
              ))}
            </div>
          </AnimateIn>

          <AnimateIn direction="right">
          <div className="space-y-6">
            {metrics.map((m) => {
              const isPrimary = m.colorVariant === "primary";
              return (
                <div
                  key={m.label}
                  className={cn(
                    "rounded-lg border bg-card shadow-sm",
                    isPrimary
                      ? "border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5"
                      : "border-secondary/20 bg-gradient-to-br from-secondary/5 to-primary/5",
                  )}
                >
                  <div className="p-6 text-center">
                    <m.icon
                      className={cn(
                        "mx-auto mb-4 h-12 w-12",
                        isPrimary ? "text-primary" : "text-secondary",
                      )}
                      aria-hidden="true"
                    />
                    <div
                      className={cn(
                        "mb-2 text-2xl font-bold",
                        isPrimary ? "text-primary" : "text-secondary",
                      )}
                    >
                      {m.value}
                    </div>
                    <div className="text-muted-foreground">{m.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
          </AnimateIn>

        </div>
      </div>
    </section>
  );
}
