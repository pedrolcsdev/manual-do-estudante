"use client";

import Link from "next/link";
import { ServiceList } from "./service-list";
import { categories } from "@/content/services";
import { publicSectors, publicServices } from "@/content/demo-catalog";
import { searchSectors, searchServices } from "@/lib/search";
import { useDemo } from "@/lib/demo-store";

export function SearchResults({ query }: { query: string }) {
  const state = useDemo();
  const services = publicServices(state);
  const results = searchServices(services, query);
  const sectors = searchSectors(publicSectors(state), query);
  return <>
      {sectors.length > 0 && (
        <section className="mt-10" aria-labelledby="setores-encontrados">
          <h2 id="setores-encontrados" className="text-xl font-bold text-blue">
            Setores encontrados
          </h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {sectors.map(({ slug, name, reference }) => (
              <li key={slug}>
                <Link
                  href={`/setores/${slug}`}
                  className="block py-4 text-blue hover:underline"
                >
                  <strong>{name}</strong>
                  <span className="mt-1 block text-sm text-ink/75">
                    {reference}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {query && results.length > 0 && (
        <section className="mt-12">
          <p className="mb-5 text-sm text-ink/70">
            {results.length}{" "}
            {results.length === 1 ? "orientação" : "orientações"} para “{query}”
          </p>
          <ServiceList services={results} />
        </section>
      )}
      {query && results.length === 0 && sectors.length === 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-blue">
            Nenhum resultado para “{query}”.
          </h2>
          <p className="mt-2 text-sm">
            Tente buscar por “biblioteca”, “declaração de matrícula” ou
            “cadastro facial”.
          </p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  className="block py-4 font-semibold text-blue"
                  href={`/categorias/${category.slug}`}
                >
                  {category.title} ↗
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {!query && (
        <section className="mt-10" aria-labelledby="todos-servicos">
          <h2 id="todos-servicos" className="mb-5 text-xl font-bold text-blue">
            Todos os serviços
          </h2>
          <ServiceList services={services} />
        </section>
      )}
  </>;
}

export function PublicCategoryServices({ category }: { category: string }) {
  const services = publicServices(useDemo()).filter((service) => service.category === category);
  return services.length ? <ServiceList services={services} /> : <p>Nenhum serviço nesta categoria.</p>;
}
