"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Mail, FileText } from "lucide-react";
import { Logo } from "@/components/Logo";
import { whatsappUrl } from "@/utils";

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

function SocialIcon({ href, label, d }: { href: string; label: string; d: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-200 hover:bg-white/10"
    >
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={d} />
      </svg>
    </a>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <footer id="contato" className="bg-secondary text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Cartwave é uma instituição de pagamento que oferece soluções
              completas e seguras para empresas de todos os portes.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {contactItems.map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex items-start gap-2 text-xs text-white/70">
                  <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-200 hover:text-primary"
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold">Produtos</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/70">
              {productLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors duration-200 hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold">Empresa</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/70">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-200 hover:text-primary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold">Newsletter</h3>
            <p className="mt-4 text-sm text-white/70">
              Receba as últimas atualizações sobre nossos produtos e mercado
            </p>
            <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Seu e-mail
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                aria-label="Inscrever na newsletter"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-primary text-white transition-all duration-200 hover:brightness-110"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-2 text-xs text-white/50" role="status" aria-live="polite">
              {submitted
                ? "Inscrição recebida. Obrigado!"
                : "Não enviamos spam. Cancele a qualquer momento."}
            </p>

            <div className="mt-6 flex gap-2">
              <SocialIcon
                href="https://www.linkedin.com/company/cartwave-hub/"
                label="LinkedIn"
                d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 1 1 8.3 6.5a1.78 1.78 0 0 1-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0 0 13 14.19a.66.66 0 0 0 0 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 0 1 2.7-1.4c1.55 0 3.36.86 3.36 3.66z"
              />
              <SocialIcon
                href="https://www.instagram.com/cartwavehub/"
                label="Instagram"
                d="M12 2.16c3.2 0 3.58 0 4.85.07 1.17.05 1.8.25 2.23.42a3.7 3.7 0 0 1 1.38.9 3.7 3.7 0 0 1 .9 1.38c.17.42.37 1.06.42 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.05 1.17-.25 1.8-.42 2.23a3.96 3.96 0 0 1-2.28 2.28c-.42.17-1.06.37-2.23.42-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.42a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.17-.42-.37-1.06-.42-2.23C2.17 15.58 2.16 15.2 2.16 12s0-3.58.07-4.85c.05-1.17.25-1.8.42-2.23a3.7 3.7 0 0 1 .9-1.38 3.7 3.7 0 0 1 1.38-.9c.42-.17 1.06-.37 2.23-.42C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 0 0-2.13 1.38A5.86 5.86 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91a5.86 5.86 0 0 0 1.38 2.13 5.86 5.86 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a6.12 6.12 0 0 0 3.51-3.51c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.13A5.86 5.86 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm6.4-11.84a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/50">
            © 2024 Cartwave Instituição de Pagamento Ltda. Todos os direitos reservados.
          </p>
          <ul className="flex gap-6 text-xs text-white/50">
            <li>
              <a href="#" className="transition-colors duration-200 hover:text-primary">Privacidade</a>
            </li>
            <li>
              <a href="#" className="transition-colors duration-200 hover:text-primary">Termos de Uso</a>
            </li>
            <li>
              <a href="#" className="transition-colors duration-200 hover:text-primary">Política de Cookies</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
