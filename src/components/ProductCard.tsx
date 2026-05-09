import { ArrowRight, type LucideIcon } from "lucide-react";

export type ProductCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
  href: string;
};

export function ProductCard({ icon: Icon, title, description, bullets, href }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-hero">
      <div className="flex w-full items-start gap-4">
        <span
          aria-hidden="true"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-primary to-secondary text-white"
        >
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            {title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
      </div>

      <ul className="mt-6 flex flex-1 flex-col gap-2.5">
        {bullets.map((b) => (
          <li
            key={b}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
            />
            {b}
          </li>
        ))}
      </ul>

      <a
        href={href}
        className="mt-6 flex w-full cursor-pointer items-center justify-between rounded-lg px-4 py-2.5 text-sm font-medium text-foreground transition-all duration-300 group-hover:bg-primary group-hover:text-white"
      >
        Saiba mais
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
      </a>
    </article>
  );
}
