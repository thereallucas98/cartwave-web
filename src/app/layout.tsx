import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cartwave — Soluções de pagamento completas para empresas",
  description:
    "Instituição de Pagamento regulamentada. APIs de Pix, emissão de boletos, split de pagamentos e checkout customizável para escalar seu negócio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
