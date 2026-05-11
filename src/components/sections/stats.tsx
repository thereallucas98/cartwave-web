"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { AnimateIn } from "@/components/animate-in";

type StatData = {
  num: number;
  suffix: string;
  prefix?: string;
  decimals?: number;
  label: string;
};

const stats: StatData[] = [
  { num: 1000, suffix: "+", label: "Empresas ativas" },
  { num: 2, suffix: "B+", prefix: "R$ ", label: "Processados" },
  { num: 99.5, suffix: "%", decimals: 1, label: "Disponibilidade" },
  { num: 24, suffix: "/7", label: "Suporte técnico" },
];

function CountStat({ num, suffix, prefix = "", decimals = 0, label }: StatData) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true });
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;
    if (shouldReduce) {
      if (ref.current) ref.current.textContent = num.toFixed(decimals);
      return;
    }
    animate(0, num, {
      duration: 2.5,
      onUpdate(value) {
        if (!ref.current) return;
        ref.current.textContent = value.toFixed(decimals);
      },
    });
  }, [num, decimals, isInView, shouldReduce]);

  return (
    <div className="flex flex-col items-center px-4 py-8 text-center">
      <p className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-4xl font-bold leading-none text-transparent sm:text-5xl">
        {prefix}
        <span ref={ref}>0</span>
        {suffix}
      </p>
      <span className="mt-3 text-sm text-muted-foreground">{label}</span>
    </div>
  );
}

export function Stats() {
  return (
    <section
      id="metricas"
      aria-label="Métricas da Cartwave"
      className="bg-background py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <li key={s.label}>
              <AnimateIn direction="up" delay={i * 100}>
                <CountStat {...s} />
              </AnimateIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
