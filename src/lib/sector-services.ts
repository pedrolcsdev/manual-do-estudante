import type { Service } from "../content/services";

const serviceSectors: Record<string, string[]> = {
  "central-matricula": ["central de matricula"],
  "apoio-ao-aluno": ["apoio ao aluno"],
  biblioteca: ["biblioteca"],
  "achados-e-perdidos": ["achados e perdidos"],
  "central-atendimento-ao-aluno": [
    "central de atendimento ao aluno",
    "atendimento academico",
    "atendimento financeiro",
  ],
  nadd: ["nadd"],
  "setor-de-estagio": ["setor de estagio"],
  "suporte-de-ti": ["suporte de ti", "help desk"],
  "coordenacoes-de-curso": ["coordenacao de curso", "coordenacoes de curso"],
  "secretaria-academica": ["secretaria academica"],
  "pronto-atendimento": ["pronto atendimento"],
};

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function getSectorServices(sector: { slug: string; name: string }, services: Service[]) {
  const terms = serviceSectors[sector.slug] ?? [normalize(sector.name)];
  return services.filter(
    ({ sector: serviceSector }) =>
      serviceSector && terms.some((term) => normalize(serviceSector).includes(term)),
  );
}
