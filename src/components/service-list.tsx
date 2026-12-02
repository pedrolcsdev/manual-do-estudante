import Link from "next/link";
import type { Service } from "@/content/services";

export function ServiceList({ services, sectorSlug }: { services: Pick<Service, "slug" | "title" | "channel" | "sector">[]; sectorSlug?: string }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {services.map((service) => (
        <li key={service.slug}>
          <Link
            href={`/servicos/${service.slug}${sectorSlug ? `?setor=${encodeURIComponent(sectorSlug)}` : ""}`}
            className="group flex min-h-20 items-center justify-between gap-3 py-4 focus-visible:outline-blue"
          >
            <span className="min-w-0">
              <span className="block text-base font-semibold leading-snug text-blue [text-wrap:balance] sm:text-lg">
                {service.title}
              </span>
              {(service.channel || service.sector) && (
                <span className="mt-1 block text-sm text-ink/70">
                  {service.channel || service.sector}
                </span>
              )}
            </span>
            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full border border-blue/20 text-blue transition-colors group-hover:bg-blue group-hover:text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 6 6 6-6 6" />
              </svg>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
