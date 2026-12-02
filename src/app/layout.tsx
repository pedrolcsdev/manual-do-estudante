import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MobileNav } from "@/components/mobile-nav";
import "@fontsource/poppins/latin.css";
import "@fontsource/poppins/latin-ext.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manual de Sobrevivência do Estudante | CEUMA",
  description:
    "Encontre orientações para resolver necessidades no campus Renascença.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body id="inicio">
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <header className="site-header">
          <div className="header-inner mx-auto max-w-6xl px-6 md:px-5">
            <Link href="/" aria-label="Universidade CEUMA — início">
              <Image
                src="/images/ceuma-logo-white.png"
                alt="Universidade CEUMA"
                width={151}
                height={34}
                priority
              />
            </Link>
            <nav className="desktop-nav" aria-label="Navegação principal">
              <Link href="/">Início</Link>
              <Link href="/#necessidades">Explorar serviços</Link>
              <Link href="/mapa">Mapa do campus</Link>
              <Link href="/buscar" className="header-search">
                Buscar orientação <span aria-hidden="true">↗</span>
              </Link>
            </nav>
            <Link href="/entrar" className="hidden min-h-11 items-center justify-center rounded-md border border-white bg-white px-5 text-sm font-semibold text-blue hover:bg-slate-100 lg:inline-flex">
              Entrar
            </Link>
            <MobileNav />
          </div>
        </header>
        <div id="conteudo" tabIndex={-1}>
          {children}
        </div>
        <footer className="site-footer">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center md:px-5">
            <Link href="/#inicio" className="inline-flex min-h-11 items-center rounded-lg bg-blue px-4 text-sm font-semibold text-white hover:bg-blue-light">
              Voltar ao início
            </Link>
            <p>
              Manual de Sobrevivência do Estudante
              <span>Universidade CEUMA · Campus Renascença</span>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
