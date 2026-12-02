import Link from "next/link";
import { campusDirectory } from "@/content/campus-directory";
import { getSectorServices } from "@/lib/sector-services";
import type { Service } from "@/content/services";

export function ServiceDetail({ service }: { service: Service }) {
  const [firstStep, ...remainingSteps] = service.steps;
  const sectors = campusDirectory.filter((sector) =>
    getSectorServices(sector, [service]).length > 0,
  );
  const portal = service.channel === "Portal do Aluno";
  const library = service.slug === "livros-biblioteca";

  return (
    <article className="min-w-0">
      <h1 className="max-w-3xl text-[1.75rem] font-extrabold leading-[1.15] tracking-tight text-blue [text-wrap:balance] sm:text-4xl md:text-6xl">
        {service.title}
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-ink/80 sm:text-base sm:leading-7">
        {service.summary}
      </p>

      {sectors.map((sector) => (
        <div key={sector.slug} className="mt-5 max-w-3xl">
          {sectors.length > 1 && <p className="mb-2 text-sm font-semibold text-blue">{sector.name}</p>}
          <div className="flex flex-wrap gap-3">
            <Link href={`/setores/${sector.slug}/como-chegar`} className="inline-flex min-h-11 items-center rounded-md bg-blue px-4 text-sm font-semibold text-white hover:bg-blue-light">Como chegar</Link>
            <Link href={`/mapa?ponto=${sector.slug}`} className="inline-flex min-h-11 items-center rounded-md border border-blue/30 px-4 text-sm font-semibold text-blue hover:bg-blue/10">Ver no mapa</Link>
          </div>
        </div>
      ))}

      <section
        aria-labelledby="proxima-acao"
        className="mt-6 max-w-3xl"
      >
        <h2 id="proxima-acao" className="text-lg font-bold text-blue">
          Por onde começar
        </h2>
        <p className="mt-2 text-sm leading-6 sm:text-base sm:leading-7">{firstStep}</p>
        {(service.location || service.requirements?.length) && (
          <dl className="mt-4 grid gap-3 text-sm leading-6 sm:grid-cols-2">
            {service.location && (
              <div>
                <dt className="text-lg font-bold text-blue">Onde ir</dt>
                <dd className="mt-1 text-sm leading-6">{service.location}</dd>
              </div>
            )}
            {!!service.requirements?.length && (
              <div>
                <dt className="text-lg font-bold text-blue">O que levar</dt>
                <dd className="mt-1 text-sm leading-6">{service.requirements.join(" · ")}</dd>
              </div>
            )}
          </dl>
        )}
        {remainingSteps.length > 0 && (
          <ol
            start={2}
            className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6"
          >
            {remainingSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}
        {(portal || library) && (
          <div className="mt-4 flex flex-wrap gap-3">
            {portal && (
              <a
                className="inline-flex min-h-11 items-center rounded-md bg-blue px-4 text-sm font-semibold text-white hover:bg-blue-light"
                href="https://portaldoaluno.grupoceuma.com.br/FrameHTML/web/app/edu/portaleducacional/login/"
              >
                Abrir Portal do Aluno{" "}
                <span aria-hidden="true" className="ml-2">
                  ↗
                </span>
              </a>
            )}
            {library && (
              <a
                className="inline-flex min-h-11 items-center rounded-md bg-blue px-4 text-sm font-semibold text-white hover:bg-blue-light"
                href="https://aluno.ceuma.br/"
              >
                Abrir acessos do CEUMA{" "}
                <span aria-hidden="true" className="ml-2">
                  ↗
                </span>
              </a>
            )}
          </div>
        )}
      </section>

      <dl className="mt-7 grid gap-x-10 border-t border-line md:grid-cols-2">
        {[
          ["Canal", service.channel],
          ["Setor", service.sector],
          ["Horário", service.hours],
          ["Contato", service.contact?.join(" · ")],
        ]
          .filter((item): item is [string, string] => Boolean(item[1]))
          .map(([label, value]) => (
            <div key={label} className="border-b border-line py-4">
              <dt className="text-xs font-bold uppercase tracking-wide text-blue">
                {label}
              </dt>
              <dd className="mt-1 text-sm leading-6">{value}</dd>
            </div>
          ))}
      </dl>

    </article>
  );
}
