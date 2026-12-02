import { campusDirectory } from "./campus-directory";
import { sectorDescriptions } from "./sector-descriptions";
import { services } from "./services";
import { getSectorServices } from "../lib/sector-services";
import { blankSector, blankService, type DemoState } from "../lib/demo-data";

export const originalSectors = campusDirectory.map((sector) => ({
  ...blankSector(sector.slug, sector.name),
  description: sectorDescriptions[sector.slug] ?? "",
  reference: sector.location,
  hours: services.find(({ slug }) => slug === sector.orientation)?.hours ?? "",
  phone: services.find(({ slug }) => slug === sector.orientation)?.contact?.find((contact) => !contact.includes("@")) ?? "",
  email: services.find(({ slug }) => slug === sector.orientation)?.contact?.find((contact) => contact.includes("@")) ?? "",
  services: getSectorServices(sector, services).map((service) => ({
    ...blankService(service.slug),
    name: service.title,
    description: service.summary,
    mode: service.channel === "Portal do Aluno" ? "online" as const : "local" as const,
    channel: service.channel ?? "",
    steps: service.steps.join("\n"),
    requirements: service.requirements?.join("\n") ?? "",
  })),
}));

export function publicSectors(state: DemoState) {
  return Object.values({
    ...Object.fromEntries(originalSectors.map((sector) => [sector.slug, sector])),
    ...state.published,
  }).filter(({ slug }) => !state.deleted.includes(slug));
}

export function publishedServices(state: DemoState) {
  return Object.values(state.published)
    .filter(({ slug }) => !state.deleted.includes(slug))
    .flatMap((sector) => sector.services.map((entry) => ({
      slug: `${sector.slug}--${entry.id}`, sector, entry,
    })));
}

export function publicServices(state: DemoState) {
  const touched = (slug: string) => state.published[slug] || state.deleted.includes(slug);
  const kept = new Set(originalSectors.filter(({ slug }) => !touched(slug))
    .flatMap((sector) => sector.services.map(({ id }) => id)));
  const replaced = new Set(originalSectors.filter(({ slug }) => touched(slug))
    .flatMap((sector) => sector.services.map(({ id }) => id)).filter((id) => !kept.has(id)));
  return [
    ...services.filter(({ slug }) => !replaced.has(slug)),
    ...publishedServices(state).map(({ slug, sector, entry }): (typeof services)[number] => ({
      slug, title: entry.name, summary: entry.description, sector: sector.name,
      category: services.find((service) => service.slug === entry.id)?.category ?? "ajuda-imprevistos",
      keywords: [], steps: [], status: "documentado", sources: [], channel: entry.channel,
    })),
  ];
}
