export type Employee = { name: string; email: string; code: string; sector: string };
export type DemoService = {
  id: string;
  name: string;
  description: string;
  mode: "online" | "local" | "both";
  channel: string;
  steps: string;
  requirements: string;
  notes: string;
};
export type SectorDraft = {
  slug: string;
  name: string;
  description: string;
  building: string;
  floor: string;
  reference: string;
  route: string;
  hours: string;
  phone: string;
  email: string;
  website: string;
  photos: { src: string; caption: string }[];
  services: DemoService[];
};

export const admin = { email: "admin@teste.com", code: "admin123" };
export const demoEmployee: Employee = {
  name: "Marina Costa",
  email: "oxygeni@teste.com",
  code: "oxygeni123",
  sector: "oxygen-hub",
};

export function blankService(id: string): DemoService {
  return { id, name: "", description: "", mode: "local", channel: "", steps: "", requirements: "", notes: "" };
}

export function blankSector(slug: string, name = ""): SectorDraft {
  return { slug, name, description: "", building: "", floor: "", reference: "", route: "", hours: "",
    phone: "", email: "", website: "", photos: [], services: [] };
}

export const oxygenExample: SectorDraft = {
  ...blankSector("oxygen-hub", "Oxygeni Hub"),
  description: "Espaço de tecnologia e inovação que reúne laboratórios e salas de colaboração, como a Sala Incode e a Sala Colab.",
  building: "A confirmar",
  floor: "A confirmar",
  reference: "Confira com a equipe do campus o prédio e o andar do Oxygeni Hub.",
  route: "Na entrada principal, peça à equipe do campus a indicação para o Oxygeni Hub.\nAo chegar ao Hub, consulte a identificação das salas.",
  hours: "Consulte a equipe do Oxygeni Hub antes da visita.",
  services: [
    {
      ...blankService("laboratorios-oxygen"),
      name: "Usar um laboratório de tecnologia",
      description: "Consulte a disponibilidade dos laboratórios de tecnologia do Oxygeni Hub.",
      channel: "Atendimento no Oxygeni Hub",
      steps: "Procure a equipe do Oxygeni Hub.\nInforme o laboratório que você precisa usar e confirme a disponibilidade.",
    },
    {
      ...blankService("salas-oxygen"),
      name: "Encontrar uma sala do Oxygeni Hub",
      description: "Consulte a lista de salas e laboratórios do Hub pelo nome.",
      mode: "online",
      channel: "Busca de salas do Manual do Estudante",
      steps: "Abra Salas na página inicial.\nDigite o nome do espaço, como Sala Incode.\nAbra Como chegar no resultado.",
    },
  ],
};

export type DemoState = {
  employees: Employee[];
  drafts: Record<string, SectorDraft>;
  published: Record<string, SectorDraft>;
  deleted: string[];
};

export const initialDemo: DemoState = {
  employees: [demoEmployee], drafts: {}, published: {}, deleted: [],
};

export function accessibleSectors<T extends { slug: string }>(sectors: T[], user: "admin" | Employee) {
  return user === "admin" ? sectors : sectors.filter(({ slug }) => slug === user.sector);
}

export function publishDraft(state: DemoState, slug: string): DemoState {
  const draft = state.drafts[slug];
  if (!draft || state.deleted.includes(slug)) return state;
  return { ...state, published: { ...state.published, [slug]: draft } };
}

export function updateDemoNames(state: DemoState): DemoState {
  const rename = (value: string) => value.replaceAll("Oxygen Hub", "Oxygeni Hub");
  function renameSectors(sectors: DemoState["drafts"]) {
    return Object.fromEntries(Object.entries(sectors).map(([slug, sector]) => [slug, {
      ...sector,
      name: rename(sector.name),
      description: rename(sector.description),
      reference: rename(sector.reference),
      route: rename(sector.route),
      hours: rename(sector.hours),
      services: sector.services.map((service) => ({
        ...service,
        name: rename(service.name),
        description: rename(service.description),
        channel: rename(service.channel),
        steps: rename(service.steps),
      })),
    }]));
  }
  return {
    ...state,
    employees: state.employees.map((employee) =>
      employee.email === "oxygen@manual.local"
        ? { ...employee, email: demoEmployee.email, code: demoEmployee.code }
        : employee),
    drafts: renameSectors(state.drafts),
    published: renameSectors(state.published),
  };
}
