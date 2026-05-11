import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cartwave.com.br";
const description =
  "Instituição de Pagamento regulamentada. APIs de Pix, emissão de boletos, split de pagamentos e checkout customizável para escalar seu negócio.";

export const metadata: Metadata = {
  title: {
    default: "Cartwave — Soluções de pagamento completas para empresas",
    template: "%s | Cartwave",
  },
  description,
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "Cartwave — Soluções de pagamento completas para empresas",
    description,
    url: siteUrl,
    siteName: "Cartwave",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cartwave — Soluções de pagamento completas para empresas",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body suppressHydrationWarning className="flex min-h-full flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster richColors position="bottom-right" />
      </body>
    </html>
  );
}
