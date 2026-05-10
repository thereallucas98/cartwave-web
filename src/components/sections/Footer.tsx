"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Mail, FileText } from "lucide-react";
import { Logo } from "@/components/Logo";
import { whatsappUrl } from "@/utils";
import { newsletterSchema, type NewsletterFormData } from "@/lib/schemas";

const productLinks = [
  { label: "API de Pix", href: "/api-pix" },
  { label: "Emissão de Boletos", href: "/boletos" },
  { label: "Split de Pagamentos", href: "/split-pagamentos" },
  { label: "Checkout Customizável", href: "/checkout" },
  { label: "Indique e Ganhe", href: "/indica-ganha" },
];

const companyLinks = [
  { label: "Sobre nós", href: "https://www.linkedin.com/company/cartwave-hub/about/" },
  { label: "Carreira", href: "https://www.linkedin.com/company/cartwave-hub/jobs/" },
  { label: "Imprensa", href: "https://www.linkedin.com/company/cartwave-hub/posts/" },
  { label: "Blog", href: "https://www.linkedin.com/company/cartwave-hub/posts/?feedView=articles" },
  { label: "Parceiros", href: "https://www.linkedin.com/company/cartwave-hub/people/" },
  { label: "Contato", href: whatsappUrl("specialist", "talkToExpert") },
];

const contactItems = [
  {
    icon: MapPin,
    text: "Goiânia-GO - Brasil",
    href: "https://maps.google.com/?q=Goi%C3%A2nia,GO,Brasil",
  },
  { icon: Phone, text: "+55 62 92002-8202", href: "tel:+556292002-8202" },
  {
    icon: Mail,
    text: "atendimento@checkoutcartwave.com.br",
    href: "mailto:atendimento@checkoutcartwave.com.br",
  },
  {
    icon: Mail,
    text: "ouvidoria@checkoutcartwave.com.br",
    href: "mailto:ouvidoria@checkoutcartwave.com.br",
  },
  {
    icon: FileText,
    text: "CNPJ: 33.207.641/0001-70",
    href: "https://cnpj.biz/33207641000170",
  },
];

const socialLinks = [
  {
    href: "https://www.linkedin.com/company/cartwave-hub/",
    label: "LinkedIn",
    d: "M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 1 1 8.3 6.5a1.78 1.78 0 0 1-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0 0 13 14.19a.66.66 0 0 0 0 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 0 1 2.7-1.4c1.55 0 3.36.86 3.36 3.66z",
  },
  {
    href: "https://x.com/cartwavehub",
    label: "X (Twitter)",
    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    href: "https://www.instagram.com/cartwavehub/",
    label: "Instagram",
    d: "M12 2.16c3.2 0 3.58 0 4.85.07 1.17.05 1.8.25 2.23.42a3.7 3.7 0 0 1 1.38.9 3.7 3.7 0 0 1 .9 1.38c.17.42.37 1.06.42 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.05 1.17-.25 1.8-.42 2.23a3.96 3.96 0 0 1-2.28 2.28c-.42.17-1.06.37-2.23.42-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.42a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.17-.42-.37-1.06-.42-2.23C2.17 15.58 2.16 15.2 2.16 12s0-3.58.07-4.85c.05-1.17.25-1.8.42-2.23a3.7 3.7 0 0 1 .9-1.38 3.7 3.7 0 0 1 1.38-.9c.42-.17 1.06-.37 2.23-.42C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 0 0-2.13 1.38A5.86 5.86 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91a5.86 5.86 0 0 0 1.38 2.13 5.86 5.86 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a6.12 6.12 0 0 0 3.51-3.51c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.13A5.86 5.86 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm6.4-11.84a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z",
  },
];

export function Footer() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterFormData>({ resolver: zodResolver(newsletterSchema) });

  async function onSubmit() {
    await new Promise((r) => setTimeout(r, 400));
    toast.success("Inscrição confirmada!", {
      description: "Você receberá nossas atualizações em breve.",
    });
    reset();
  }

  return (
    <footer id="contato" className="bg-secondary text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="space-y-6">
            <Logo variant="light" />
            <p className="leading-relaxed text-white/80">
              Cartwave é uma instituição de pagamento que oferece soluções
              completas e seguras para empresas de todos os portes.
            </p>
            <div className="space-y-3">
              {contactItems.map(({ icon: Icon, text, href }) => (
                <div key={text} className="flex items-center space-x-3 text-sm">
                  <Icon className="h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 transition-colors duration-200 hover:text-primary"
                  >
                    {text}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Products */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Produtos</h3>
            <ul className="space-y-3">
              {productLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/80 transition-colors hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Empresa</h3>
            <ul className="space-y-3">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/80 transition-colors hover:text-primary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Newsletter</h3>
            <p className="text-sm text-white/80">
              Receba as últimas atualizações sobre nossos produtos e mercado
            </p>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-2">
              <div className="flex space-x-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Seu e-mail
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Seu e-mail"
                  {...register("email")}
                  className="h-10 w-full rounded-md border border-white/20 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-label="Inscrever na newsletter"
                  className="inline-flex h-9 cursor-pointer items-center justify-center rounded-md bg-primary px-3 text-sm font-medium text-white transition-all hover:bg-primary/90 disabled:opacity-60"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              {errors.email ? (
                <p className="text-xs text-red-400" role="alert">{errors.email.message}</p>
              ) : (
                <p className="text-xs text-white/60">Não enviamos spam. Cancele a qualquer momento.</p>
              )}
            </form>
            <div className="flex space-x-4">
              {socialLinks.map(({ href, label, d }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-all hover:scale-110 hover:bg-primary"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-white/20 pt-8">
          <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
            <p className="text-sm text-white/80">
              © 2024 Cartwave Instituição de Pagamento Ltda. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacidade" className="text-white/80 transition-colors hover:text-primary">
                Privacidade
              </Link>
              <Link href="/termos" className="text-white/80 transition-colors hover:text-primary">
                Termos de Uso
              </Link>
              <a href="#" className="text-white/80 transition-colors hover:text-primary">
                Política de Cookies
              </a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
