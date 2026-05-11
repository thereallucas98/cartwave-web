import {
  Zap,
  Shield,
  Headphones,
  TrendingUp,
  Code2,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { AnimateIn } from "@/components/animate-in";

type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
  stat: { value: string; label: string };
};

const benefits: Benefit[] = [
  {
    icon: Zap,
    title: "Integração Rápida",
    description: "APIs REST simples e documentação completa para integração em minutos",
    stat: { value: "< 1 hora", label: "para integrar" },
  },
  {
    icon: Shield,
    title: "Segurança Total",
    description: "Certificações de segurança e compliance com as melhores práticas do mercado",
    stat: { value: "99.5%", label: "de uptime" },
  },
  {
    icon: Headphones,
    title: "Suporte Especializado",
    description: "Time técnico dedicado para suporte e consultoria durante toda a jornada",
    stat: { value: "24/7", label: "suporte" },
  },
  {
    icon: TrendingUp,
    title: "Crescimento Escalável",
    description: "Infraestrutura robusta que cresce junto com o seu negócio",
    stat: { value: "1000+", label: "transações/min" },
  },
  {
    icon: Code2,
    title: "Tecnologia Avançada",
    description: "Stack moderno com APIs RESTful, webhooks e SDKs em diversas linguagens",
    stat: { value: "5", label: "linguagens" },
  },
  {
    icon: Clock,
    title: "Processamento Instantâneo",
    description: "Liquidação em tempo real para Pix e processamento otimizado para outros métodos",
    stat: { value: "< 1seg", label: "processamento" },
  },
];

export function Benefits() {
  return (
    <section id="beneficios" className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn direction="up">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Por que escolher a{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Cartwave
              </span>
            </h2>
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">
              Mais de 1000 empresas confiam em nossa tecnologia para processar
              milhões em transações.
            </p>
          </div>
        </AnimateIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description, stat }, i) => (
            <AnimateIn
              key={title}
              direction={i % 2 === 0 ? "left" : "right"}
              delay={i * 80}
            >
              <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] sm:p-8 lg:items-center lg:text-center">
                <div className="flex items-start gap-4 lg:flex-col lg:items-center lg:gap-0">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-white to-primary/30 text-primary transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/30 lg:h-16 lg:w-16"
                  >
                    <Icon className="h-5 w-5 lg:h-7 lg:w-7" />
                  </span>
                  <div className="min-w-0 flex-1 lg:mt-5 lg:flex-none">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary lg:text-xl">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground lg:mt-2">
                      {description}
                    </p>
                  </div>
                </div>

                <hr className="my-5 w-full border-border" />
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
              </article>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
