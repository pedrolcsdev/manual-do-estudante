"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { publicSectors } from "@/content/demo-catalog";
import { useDemo } from "@/lib/demo-store";
import { categories } from "@/content/services";

const navigation = [
  ["Início", "/"],
  ["Pesquisar", "/buscar"],
  ["Mapa do campus", "/#mapa-do-campus"],
];

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}

export function MobileNav() {
  const sectors = publicSectors(useDemo());
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [expanded, setExpanded] = useState<"services" | "sectors" | null>(null);

  function closeMenu() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      menu.current?.close();
    } else {
      setClosing(true);
    }
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (desktop.matches) menu.current?.close();
    };
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);

  return (
    <div className="mobile-nav">
      <button
        type="button"
        className="mobile-menu-toggle"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls="menu-mobile"
        onClick={() => {
          menu.current?.showModal();
          setOpen(true);
        }}
      >
        Menu <span aria-hidden="true">☰</span>
      </button>
      <dialog
        id="menu-mobile"
        ref={menu}
        aria-label="Menu do Manual do Estudante"
        onClose={() => { setOpen(false); setClosing(false); }}
        onCancel={(event) => { event.preventDefault(); closeMenu(); }}
      >
        <div className="mobile-menu-header">
          <Link
            href="/"
            aria-label="Universidade CEUMA — início"
            onNavigate={() => menu.current?.close()}
          >
            <Image
              src="/images/ceuma-logo-white.png"
              alt="Universidade CEUMA"
              width={151}
              height={34}
            />
          </Link>
          <button
            type="button"
            autoFocus
            className="mobile-menu-close"
            aria-label="Fechar menu"
            onClick={closeMenu}
          >
            Menu
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <nav aria-label="Navegação principal" className={`mobile-menu-content ${closing ? "is-closing" : ""}`}
          onAnimationEnd={() => { if (closing) menu.current?.close(); }}>
          <ul className="mobile-menu-links">
            {navigation.map(([label, href]) => (
              <li key={href}>
                <Link href={href} onNavigate={() => menu.current?.close()}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobile-menu-accordion">
            <button type="button" aria-expanded={expanded === "services"} aria-controls="mobile-services" onClick={() => setExpanded(expanded === "services" ? null : "services")}>
              Explorar serviços <Chevron />
            </button>
            <div id="mobile-services" className="mobile-menu-panel" inert={expanded !== "services"}>
              <ul>
                {categories.map(({ slug, title }) => (
                  <li key={slug}><Link href={`/categorias/${slug}`} onNavigate={() => menu.current?.close()}>{title}</Link></li>
                ))}
                <li><Link href="/buscar" onNavigate={() => menu.current?.close()}>Mostrar todos</Link></li>
              </ul>
            </div>
          </div>
          <div className="mobile-menu-accordion">
            <button type="button" aria-expanded={expanded === "sectors"} aria-controls="mobile-sectors" onClick={() => setExpanded(expanded === "sectors" ? null : "sectors")}>
              Setores do campus <Chevron />
            </button>
            <div id="mobile-sectors" className="mobile-menu-panel" inert={expanded !== "sectors"}>
              <ul>
                {sectors.map(({ slug, name }) => (
                  <li key={slug}><Link href={`/setores/${slug}`} onNavigate={() => menu.current?.close()}>{name}</Link></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-auto pt-6">
            <Link href="/entrar" className="panel-primary min-h-12 w-full" onNavigate={() => menu.current?.close()}>
              Entrar
            </Link>
          </div>
        </nav>
      </dialog>
    </div>
  );
}
