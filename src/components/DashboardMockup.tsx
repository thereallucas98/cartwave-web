import { CircleCheckBig } from "lucide-react";

const transactions = [
  { label: "Pix recebido", time: "Agora mesmo", amount: "+ R$ 1.250,00" },
  { label: "Boleto pago", time: "2 min atrás", amount: "+ R$ 850,00" },
  { label: "Split realizado", time: "5 min atrás", amount: "+ R$ 2.100,00" },
];

export function DashboardMockup() {
  return (
    <div
      className="w-full max-w-lg rounded-2xl border border-border bg-card p-4 shadow-hero sm:p-6 md:p-8"
      role="img"
      aria-label="Visualização do dashboard Cartwave com transações recentes"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">
            Dashboard Cartwave
          </p>
          <p className="mt-1 text-sm font-semibold text-foreground sm:text-base">
            Transações recentes
          </p>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
          <span
            className="h-2 w-2 animate-pulse rounded-full bg-primary"
            aria-hidden="true"
          />
          Ao vivo
        </span>
      </div>

      <ul className="mt-4 flex flex-col gap-2 sm:mt-6 sm:gap-3">
        {transactions.map((t, i) => (
          <li
            key={i}
            className="flex items-center justify-between gap-2 rounded-lg bg-accent p-3 sm:p-4"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-white sm:h-9 sm:w-9">
                <CircleCheckBig className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-sm font-medium text-foreground">
                  {t.label}
                </p>
                <p className="text-xs text-muted-foreground">{t.time}</p>
              </div>
            </div>
            <span className="shrink-0 text-sm font-bold text-primary">
              {t.amount}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
