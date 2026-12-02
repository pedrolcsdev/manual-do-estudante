import Link from "next/link";
import { PublishedSector } from "@/components/published-sector";
import { ServiceList } from "@/components/service-list";
import { campusDirectory } from "@/content/campus-directory";
import { services } from "@/content/services";
import { getSectorServices } from "@/lib/sector-services";

export function generateStaticParams() {
  return campusDirectory.map(({ slug }) => ({ slug }));
}

export default async function DirectionsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sector = campusDirectory.find((item) => item.slug === slug);
  if (!sector) return <PublishedSector slug={slug} directions />;
  const topics = getSectorServices(sector, services).slice(0, 3);

  return (
    <PublishedSector slug={slug} directions>
    <main className="mx-auto min-h-[70vh] max-w-6xl px-5 py-10 md:py-16">
      <Link href={`/setores/${sector.slug}`} className="back-link">Voltar</Link>
      <div className="mt-8 max-w-3xl">
        <p className="section-eyebrow">Campus Renascença</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-blue md:text-5xl">Como chegar: {sector.name}</h1>
        <section className="mt-8 rounded-xl border border-line bg-white p-5 sm:p-6" aria-labelledby="referencia">
          <h2 id="referencia" className="text-lg font-bold text-blue">Ponto de referência</h2>
          <p className="mt-3 text-sm leading-6 text-ink/80">{sector.location}</p>
          {sector.locationPending && <p className="mt-3 text-sm text-amber-800">Referência de localização a confirmar.</p>}
          <p className="mt-4 text-sm leading-6 text-ink/70">O percurso a partir da entrada e as fotos do caminho ainda não estão disponíveis.</p>
          {sector.position && <Link href={`/mapa?ponto=${sector.slug}`} className="mt-4 inline-flex min-h-11 items-center rounded-md border border-blue/30 px-4 text-sm font-semibold text-blue hover:bg-blue/10">Ver no mapa →</Link>}
        </section>
        {topics.length > 0 && (
          <section className="mt-10" aria-labelledby="interesse">
            <h2 id="interesse" className="mb-4 text-2xl font-bold text-blue">Caso você tenha interesse</h2>
            <ServiceList services={topics} sectorSlug={sector.slug} />
          </section>
        )}
      </div>
    </main>
    </PublishedSector>
  );
}
