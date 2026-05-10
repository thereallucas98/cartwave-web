import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="text-7xl font-bold text-primary">404</p>
      <h2 className="text-2xl font-bold text-foreground">Página não encontrada</h2>
      <p className="max-w-md text-muted-foreground">
        A página que você está procurando não existe ou foi movida.
      </p>
      <Link
        href="/"
        className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-white transition-all hover:bg-primary/90"
      >
        Voltar ao início
      </Link>
    </div>
  );
}
