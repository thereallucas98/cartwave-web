import { ArrowRight, type LucideIcon } from "lucide-react";
import { whatsappUrl } from "@/utils";
import { AnimateIn } from "@/components/animate-in";

type Feature = { icon: LucideIcon; label: string };

type SecondaryBtn =
  | { kind: "link"; href: string; label: string }
  | { kind: "button"; label: string };

type Props = {
  h1Line1: string;
  h1Span: string;
  description: string;
  primaryBtnLabel: string;
  secondaryBtn: SecondaryBtn;
  cardIcon: LucideIcon;
  features: Feature[];
};

const softOutlineClass =
  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border bg-background px-8 text-sm font-medium text-foreground transition-all hover:bg-accent hover:text-accent-foreground";

export function ProductGradientHero({
  h1Line1,
  h1Span,
  description,
  primaryBtnLabel,
  secondaryBtn,
  cardIcon: CardIcon,
  features,
}: Props) {
  return (
    <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-24">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* left: text + buttons */}
          <AnimateIn direction="left">
            <h1 className="mb-6 text-4xl font-bold text-foreground md:text-5xl">
              {h1Line1}
              <span className="block text-primary">{h1Span}</span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground">{description}</p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappUrl("specialist", "talkToExpert")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-primary px-8 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
              >
                {primaryBtnLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              {secondaryBtn.kind === "link" ? (
                <a
                  href={secondaryBtn.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={softOutlineClass}
                >
                  {secondaryBtn.label}
                </a>
              ) : (
                <button type="submit" className={softOutlineClass}>
                  {secondaryBtn.label}
                </button>
              )}
            </div>
          </AnimateIn>

          {/* right: gradient card */}
          <AnimateIn direction="right">
            <div className="rounded-2xl bg-gradient-to-r from-primary to-secondary p-8 shadow-card">
              <CardIcon className="mb-4 h-16 w-16 text-white" aria-hidden="true" />
              <div className="space-y-4">
                {features.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>

        </div>
      </div>
    </section>
  );
}
