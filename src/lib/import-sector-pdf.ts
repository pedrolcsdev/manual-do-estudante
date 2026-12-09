import { PDFDocument } from "pdf-lib";
import { blankService, type SectorDraft } from "./demo-data.ts";

const sectorKeys = ["name", "description", "building", "floor", "reference", "route", "hours", "phone", "email", "website"] as const;
const serviceKeys = ["name", "description", "mode", "channel", "steps", "requirements", "notes"] as const;

export async function readSectorPdf(bytes: ArrayBuffer, current: SectorDraft): Promise<SectorDraft> {
  const pdf = await PDFDocument.load(bytes);
  const form = pdf.getForm();
  const value = (name: string) => form.getTextField(name).getText()?.trim() ?? "";
  const sector = Object.fromEntries(sectorKeys.map((key) => [key, value(`sector.${key}`)]));
  if (!sector.name) throw new Error("Preencha o nome do setor no PDF.");
  const services = Array.from({ length: 5 }, (_, index) => {
    const values = Object.fromEntries(serviceKeys.map((key) => [key, value(`service.${index}.${key}`)]));
    if (!Object.values(values).some(Boolean)) return null;
    if (!values.name) throw new Error(`Preencha o nome do serviço ${index + 1} no PDF.`);
    if (values.mode && !["local", "online", "both"].includes(values.mode.toLowerCase())) throw new Error(`Tipo inválido no serviço ${index + 1}: use local, online ou both.`);
    return { ...blankService(crypto.randomUUID()), ...values, mode: (values.mode.toLowerCase() || "local") as "local" | "online" | "both" };
  }).filter((service) => service !== null);
  return { ...current, ...sector, name: sector.name, services };
}
