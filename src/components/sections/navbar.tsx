"use client";

import { useState } from "react";
import Link from "next/link";
import { cn, whatsappUrl } from "@/utils";
import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";
import { EXTERNAL_URLS } from "@/constants";
import { AnimatedHamburger } from "@/components/animated-hamburger";

const links = [
  { href: "/", label: "Início" },
  { href: "/#beneficios", label: "Soluções" },
  { href: "/#produtos", label: "Produtos" },
  { href: "#contato", label: "Contato" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Cartwave - Página inicial">
          <Logo />
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Navegação principal"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-foreground transition-colors duration-200 hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={EXTERNAL_URLS.login}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            Entrar
          </a>
          <a
            href={whatsappUrl("specialist", "talkToExpert")}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "sm" }))}
          >
            Fale com um especialista
          </a>
        </div>

        <div className="md:hidden">
          <AnimatedHamburger
            active={open}
            onClick={() => setOpen((v) => !v)}
            aria-controls="mobile-nav"
          />
        </div>
      </div>

      <div
        id="mobile-nav"
        aria-hidden={!open}
        className={cn(
          "overflow-hidden border-border bg-white transition-all duration-300 ease-in-out md:hidden",
          open ? "max-h-96 border-t opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav
          className="flex flex-col gap-1 px-4 py-3"
          aria-label="Navegação móvel"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm text-foreground transition-colors duration-200 hover:bg-muted hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
            <a
              href={EXTERNAL_URLS.login}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              Entrar
            </a>
            <a
              href={whatsappUrl("specialist", "talkToExpert")}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "sm" }))}
            >
              Fale com um especialista
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
