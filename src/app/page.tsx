import Link from "next/link";
import { CampusMap } from "@/components/campus-map";
import { SearchForm } from "@/components/search-form";
import { ShowMore } from "@/components/show-more";
import { PublicSectorList } from "@/components/public-sector-list";
import { campusMapPoints } from "@/content/campus-directory";
import { categories, services } from "@/content/services";

const shortcuts = [
  ["Salas", "/salas"],
  ["Problemas", "/categorias/ajuda-imprevistos"],
  ["Suporte", "https://wa.me/556140207525"],
  ["Mapa", "/mapa"],
];

function renderCategories(items: typeof categories) {
  return (
          <ul className="category-list">
            {items.map((category) => {
              const count = services.filter(
                (service) => service.category === category.slug,
              ).length;
              return (
                <li key={category.slug}>
                  <Link href={`/categorias/${category.slug}`}>
                    <span>
                      <strong>{category.title}</strong>
                      <small>
                        {count} {count === 1 ? "orientação" : "orientações"}
                      </small>
                    </span>
                    <span aria-hidden="true" className="category-arrow">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
  );
}

export default function Home() {
  return (
    <main>
      <section className="home-hero text-white md:flex md:min-h-[640px] md:flex-col md:justify-center md:pb-16 md:pt-36">
        <div className="home-intro">
          <div className="mx-auto w-full max-w-6xl px-6 md:px-5">
            <p className="hero-eyebrow">Manual de Sobrevivência do Estudante</p>
            <h1 className="hero-title">
              O que você
              <br />
              <span className="hero-title-highlight">precisa resolver?</span>
            </h1>
            <p className="hero-description">
              Encontre orientações para o dia a dia.
            </p>
            <SearchForm variant="hero" />
            <Link
              href="/buscar"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-white underline underline-offset-4"
            >
              Ver todos os serviços <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="home-shortcuts-panel" aria-labelledby="atalhos">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-5">
          <h2 id="atalhos" className="text-xl font-bold text-blue md:sr-only">
            Acesso rápido
          </h2>
          <ul className="home-shortcuts" aria-labelledby="atalhos">
            {shortcuts.map(([label, href]) => (
              <li key={href}>
                <Link href={href}>
                  <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {label === "Salas" && <><path d="M4 21h16M6 21V5l8-2v18M14 8h4v13M10 8h.01M10 12h.01M10 16h.01" /></>}
                    {label === "Problemas" && <><path d="M12 3 2 20h20L12 3Z" /><path d="M12 9v4m0 3h.01" /></>}
                    {label === "Suporte" && <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5Z" /><path d="M8.5 8.5c.5 3 2.5 5 5.5 6l1.3-1.2-2-1-1 .7a7.2 7.2 0 0 1-2.4-2.4l.7-1-1-2-1.1.9Z" /></>}
                    {label === "Mapa" && <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6ZM9 3v15m6-12v15" /></>}
                  </svg>
                  <span>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section
        className="needs-section border-b border-line bg-white"
        aria-labelledby="atalhos-setores"
      >
        <div className="mx-auto max-w-6xl px-6 py-11 md:px-5 md:py-18">
          <h2
            id="atalhos-setores"
            className="text-2xl font-extrabold leading-tight tracking-tight text-blue sm:text-3xl md:text-5xl"
          >
            Setores do campus
          </h2>
          <PublicSectorList />
        </div>
      </section>
      <section
        id="necessidades"
        className="needs-section border-t border-line bg-white"
      >
        <div className="mx-auto max-w-6xl px-6 py-11 md:px-5 md:py-18">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-blue sm:text-3xl md:text-5xl">
              Serviços
            </h2>
          </div>
          {renderCategories(categories.slice(0, 5))}
          {categories.length > 5 && (
            <ShowMore>{renderCategories(categories.slice(5))}</ShowMore>
          )}
        </div>
      </section>
      <section
        id="mapa-do-campus"
        className="bg-white py-12 md:py-20"
        aria-labelledby="mapa-titulo"
      >
        <div className="mx-auto max-w-6xl px-6 md:px-5">
          <h2
            id="mapa-titulo"
            className="text-2xl font-extrabold leading-tight tracking-tight text-blue sm:text-3xl md:text-5xl"
          >
            Mapa do campus
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-ink/80">
            Selecione um setor no mapa ou na lista.
          </p>
          <h3 className="mt-6 text-lg font-bold text-blue">Buscar por setor</h3>
          <SearchForm />
          <CampusMap points={campusMapPoints} lazy />
        </div>
      </section>
    </main>
  );
}
