import { AnimateIn } from "@/components/animate-in";

type Step = {
  number: string;
  title: string;
  description: string;
};

type Props = {
  title: string;
  description: string;
  steps: Step[];
};

export function ProductSteps({ title, description, steps }: Props) {
  return (
    <section className="bg-gradient-to-b from-background to-accent py-24">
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

        <div className="grid gap-8 lg:grid-cols-4">
          {steps.map(({ number, title: stepTitle, description: stepDesc }, i) => (
            <AnimateIn key={number} direction="up" delay={i * 100}>
            <div
              className="rounded-lg border bg-card p-6 text-center text-card-foreground shadow-sm transition-all duration-300 hover:shadow-card"
            >
              <div className="flex flex-col space-y-1.5 p-6">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary">
                  <span className="text-2xl font-bold text-white">{number}</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {stepTitle}
                </h3>
                <p className="text-sm text-muted-foreground">{stepDesc}</p>
              </div>
            </div>
            </AnimateIn>
          ))}
        </div>

      </div>
    </section>
  );
}
