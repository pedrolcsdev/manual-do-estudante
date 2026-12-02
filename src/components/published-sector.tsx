"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ServiceList } from "./service-list";
import { originalSectors } from "@/content/demo-catalog";
import { campusDirectory, campusMapPoints } from "@/content/campus-directory";
import { useDemo } from "@/lib/demo-store";

export function PublishedSector({ slug, directions, children }: {
  slug: string; directions?: boolean; children?: ReactNode;
}) {
  const state = useDemo();
  const published = state.published[slug];
  const sector = published ?? (!directions ? originalSectors.find((item) => item.slug === slug) : undefined);
  if (state.deleted.includes(slug) || (!sector && !children)) {
    return <main className="mx-auto max-w-6xl px-5 py-12"><Link href="/" className="back-link">Voltar</Link><h1 className="mt-6 text-xl font-bold text-blue">Setor indisponível</h1></main>;
  }
  if (!sector) return children;
  const href = `/setores/${slug}`;
  const location = [sector.building, sector.floor, sector.reference].filter(Boolean).join(" · ");
  const hasPin = campusMapPoints.some((point) => point.slug === slug);
  const locationPending = !published && campusDirectory.find((item) => item.slug === slug)?.locationPending;
  const services = (directions ? sector.services.slice(0, 3) : sector.services).map((service) => ({
    slug: published ? `${slug}--${service.id}` : service.id,
    title: service.name,
    channel: service.channel,
    sector: sector.name,
  }));
  const website = /^https?:\/\//i.test(sector.website) ? sector.website : "";
  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-5 py-10 md:py-16">
      <Link href={directions ? href : "/"} className="back-link">Voltar</Link>
      <p className="section-eyebrow mt-7">Setor do campus</p>
      <h1 className="sector-title mt-2 text-4xl font-extrabold tracking-tight text-blue">{directions ? `Como chegar: ${sector.name}` : sector.name}</h1>
      {directions ? (
        <section className="mt-6 max-w-3xl space-y-4">
          <h2 className="text-lg font-bold text-blue">Localização</h2>
          <p>{location || "Localização a confirmar."}</p>
          {sector.route && <ol className="list-decimal space-y-2 pl-5">{sector.route.split("\n").filter((step) => step.trim()).map((step, index) => <li key={index}>{step}</li>)}</ol>}
          {sector.photos.length > 0 && <div className="grid gap-4 sm:grid-cols-2">{sector.photos.map((photo, index) => (
            <figure key={index}>
              <Image unoptimized src={photo.src} alt={photo.caption || "Foto do percurso"} width={400} height={240} className="h-auto w-full rounded-lg" />
              {photo.caption && <figcaption className="mt-1 text-sm">{photo.caption}</figcaption>}
            </figure>
          ))}</div>}
        </section>
      ) : (
        <div className="mt-7 max-w-3xl divide-y divide-line border-y border-line">
          <section className="space-y-2 py-5">
            <h2 className="text-lg font-bold text-blue">Sobre o setor</h2>
            <p className="whitespace-pre-line text-sm leading-6 text-ink/80">{sector.description || "Descrição ainda não cadastrada."}</p>
          </section>
          <section className="space-y-2 py-5">
            <h2 className="text-lg font-bold text-blue">Onde fica</h2>
            {(sector.building || sector.floor) && (
              <dl className="flex flex-wrap gap-x-8 gap-y-2 text-sm leading-6">
                {sector.building && <div><dt className="font-semibold text-blue">Prédio</dt><dd>{sector.building}</dd></div>}
                {sector.floor && <div><dt className="font-semibold text-blue">Andar</dt><dd>{sector.floor}</dd></div>}
              </dl>
            )}
            {sector.reference && <p className="whitespace-pre-line text-sm leading-6 text-ink/80">{sector.reference}</p>}
            {(!location || (locationPending && !sector.reference.toLowerCase().includes("a confirmar"))) && (
              <p className="text-sm text-amber-800">Localização a confirmar.</p>
            )}
            <div className="flex flex-wrap gap-2 pt-2">
              <Link className="panel-primary" href={`${href}/como-chegar`}>Como chegar</Link>
              {hasPin && <Link className="panel-secondary" href={`/mapa?ponto=${slug}`}>Ver no mapa</Link>}
            </div>
          </section>
          <section className="space-y-2 py-5">
            <h2 className="text-lg font-bold text-blue">Funcionamento</h2>
            <p className="whitespace-pre-line text-sm leading-6 text-ink/80">{sector.hours || "Horário não informado."}</p>
          </section>
          <section className="space-y-2 py-5">
            <h2 className="text-lg font-bold text-blue">Contato</h2>
            <div className="space-y-1 break-words text-sm leading-6 text-ink/80">
              {sector.phone && <p><strong>Telefone ou WhatsApp:</strong> {sector.phone}</p>}
              {sector.email && <p><strong>E-mail:</strong> <a className="text-blue underline" href={`mailto:${sector.email}`}>{sector.email}</a></p>}
              {website && <p><a className="text-blue underline" href={website}>Site do setor</a></p>}
              {!sector.phone && !sector.email && !website && <p>Contato não informado.</p>}
            </div>
          </section>
        </div>
      )}
      {(directions && hasPin || slug === "oxygen-hub") && (
        <div className="mt-5 flex flex-wrap gap-3">
          {directions && hasPin && <Link className="panel-secondary" href={`/mapa?ponto=${slug}`}>Ver no mapa</Link>}
          {slug === "oxygen-hub" && <Link className="panel-secondary" href="/salas?grupo=oxygen">Ver salas do Oxygeni Hub</Link>}
        </div>
      )}
      <section className="mt-7 max-w-3xl" aria-labelledby="topicos-setor">
        <h2 id="topicos-setor" className="mb-4 text-lg font-bold text-blue">{directions ? "Caso você tenha interesse" : "Serviços do setor"}</h2>
        {services.length ? <ServiceList services={services} sectorSlug={published ? undefined : slug} /> :
          <p className="text-sm text-ink/80">Ainda não há orientações cadastradas para este setor.</p>}
      </section>
    </main>
  );
}
