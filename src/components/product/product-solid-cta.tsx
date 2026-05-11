import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn, whatsappUrl } from "@/utils";
import { AnimateIn } from "@/components/animate-in";

type Props = {
  title: string;
  description: string;
  btnLabel: string;
};

export function ProductSolidCTA({ title, description, btnLabel }: Props) {
  return (
    <section className="bg-primary py-24 text-white">
      <div className="container mx-auto px-6 text-center">
        <AnimateIn direction="up">
        <h2 className="mb-6 text-3xl font-bold md:text-4xl">{title}</h2>

        <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">{description}</p>

        <a
          href={whatsappUrl("specialist", "talkToExpert")}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "whiteSolid" }), "px-8")}
        >
          {btnLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        </AnimateIn>

      </div>
    </section>
  );
}
