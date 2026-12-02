"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { campusMapPoints } from "@/content/campus-directory";
import { publishedServices, publicServices } from "@/content/demo-catalog";
import { useDemo } from "@/lib/demo-store";

export function PublishedService({ slug, children }: { slug: string; children?: ReactNode }) {
  const state = useDemo();
  const all = publishedServices(state);
  const current = all.find((service) => service.slug === slug)
    ?? all.find(({ entry }) => entry.id === slug);
  if (!current) {
    if (children && publicServices(state).some((service) => service.slug === slug)) return children;
    return <main className="mx-auto max-w-6xl px-5 py-12"><Link href="/buscar" className="back-link">Voltar</Link><h1 className="mt-6 text-xl font-bold text-blue">Serviço indisponível</h1></main>;
  }
  const { sector, entry } = current;
  const sectorHref = `/setores/${sector.slug}`;
  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-5 py-10 md:py-16">
      <Link href={sectorHref} className="back-link">Voltar</Link>
      <p className="section-eyebrow mt-7">{sector.name}</p>
      <h1 className="mt-2 text-4xl font-bold text-blue">{entry.name}</h1>
      <p className="mt-3 max-w-3xl">{entry.description}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link className="panel-primary" href={`${sectorHref}/como-chegar`}>Como chegar</Link>
        {campusMapPoints.some((point) => point.slug === sector.slug) && <Link className="panel-secondary" href={`/mapa?ponto=${sector.slug}`}>Ver no mapa</Link>}
      </div>
      <section className="mt-6 max-w-3xl space-y-3">
        <h2 className="text-xl font-bold text-blue">Por onde começar</h2>
        <p>{entry.mode === "online" ? "Autoatendimento" : entry.mode === "both" ? "Autoatendimento ou presencial" : "Atendimento presencial"}{entry.channel && ` · ${entry.channel}`}</p>
        {entry.steps && <ol className="list-decimal space-y-2 pl-5">{entry.steps.split("\n").filter((step) => step.trim()).map((step, index) => <li key={index}>{step}</li>)}</ol>}
        {entry.requirements && <p className="whitespace-pre-line"><strong>O que levar</strong> {entry.requirements}</p>}
        {entry.notes && <p className="whitespace-pre-line">{entry.notes}</p>}
      </section>
    </main>
  );
}
