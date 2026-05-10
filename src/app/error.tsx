"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6 text-center">
      <h2 className="text-2xl font-bold text-foreground">Algo deu errado</h2>
      <p className="max-w-md text-muted-foreground">
        Ocorreu um erro inesperado. Tente novamente ou volte para a página inicial.
      </p>
      <div className="flex gap-4">
        <button
          onClick={reset}
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-white transition-all hover:bg-primary/90"
        >
          Tentar novamente
        </button>
        <Link
          href="/"
          className="inline-flex h-10 items-center justify-center rounded-md border px-6 text-sm font-medium text-foreground transition-all hover:bg-muted"
        >
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}
