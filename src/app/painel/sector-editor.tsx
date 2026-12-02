"use client";

import Image from "next/image";
import { useEffect, useEffectEvent, useRef, useState, type FormEvent } from "react";
import { Component as AiLoader } from "@/components/ui/ai-loader";
import { blankService, oxygenExample, publishDraft, type DemoState, type SectorDraft } from "@/lib/demo-data";

const fields = [
  ["name", "Nome do setor"], ["description", "Descrição do setor", true],
  ["building", "Prédio"], ["floor", "Andar"], ["reference", "Ponto de referência"],
  ["route", "Como chegar · um passo por linha", true], ["hours", "Horário de funcionamento"],
  ["phone", "Telefone ou WhatsApp"], ["email", "E-mail"], ["website", "Site"],
] as const;

const serviceFields = [
  ["name", "Nome do serviço"], ["description", "Descrição", true], ["channel", "Onde ou por qual canal resolver"],
  ["steps", "Passo a passo · um passo por linha", true], ["requirements", "O que levar", true], ["notes", "Observações", true],
] as const;

export function SectorEditor({ sector, saved, published, commit, onDelete }: {
  sector: SectorDraft;
  saved: boolean;
  published?: SectorDraft;
  commit: (change: (state: DemoState) => DemoState) => boolean;
  onDelete?: () => void;
}) {
  const [draft, setDraft] = useState(sector);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [phase, setPhase] = useState<"idle" | "loading" | "exiting">("idle");
  const busy = phase !== "idle";
  const [dragging, setDragging] = useState(false);
  const importTimer = useRef<number | null>(null);
  const reviewSummary = useRef<HTMLElement>(null);
  const reviewReady = useRef(false);
  const [sectorOpen, setSectorOpen] = useState(true);
  const [openServices, setOpenServices] = useState<string[]>([]);
  const [confirming, setConfirming] = useState(false);
  const dirty = JSON.stringify(draft) !== JSON.stringify(sector);
  const canPublish = saved && !dirty && JSON.stringify(published) !== JSON.stringify(sector);

  function importPdf(file: File) {
    if (importTimer.current !== null) return;
    if (!file.name.toLowerCase().endsWith(".pdf")) return setError("Selecione um arquivo PDF.");
    if ((dirty || draft.services.length > 0) && !window.confirm("Substituir os campos e a lista de serviços pelo conteúdo de exemplo?")) return;

    setPhase("loading");
    setError("");
    setStatus("");
    setConfirming(false);
    importTimer.current = window.setTimeout(() => {
      setDraft((previous) => ({ ...structuredClone(oxygenExample), slug: previous.slug, name: previous.name, photos: previous.photos }));
      setStatus("Campos preenchidos com dados de exemplo. Revise antes de salvar.");
      reviewReady.current = true;
      setSectorOpen(true);
      setOpenServices(oxygenExample.services.map(({ id }) => id));
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setPhase("idle");
        importTimer.current = null;
        return;
      }
      setPhase("exiting");
      importTimer.current = window.setTimeout(() => {
        setPhase("idle");
        importTimer.current = null;
      }, 250);
    }, 4000);
  }

  useEffect(() => {
    if (phase !== "idle" || !reviewReady.current) return;
    reviewReady.current = false;
    reviewSummary.current?.focus({ preventScroll: true });
    reviewSummary.current?.scrollIntoView({ block: "start" });
  }, [phase]);

  const importDroppedPdf = useEffectEvent(importPdf);

  useEffect(() => {
    let depth = 0;
    const hasFiles = (event: DragEvent) => event.dataTransfer?.types.includes("Files");

    function enter(event: DragEvent) {
      if (!hasFiles(event)) return;
      event.preventDefault();
      depth += 1;
      if (importTimer.current === null) setDragging(true);
    }
    function over(event: DragEvent) {
      if (hasFiles(event)) event.preventDefault();
    }
    function leave() {
      depth = Math.max(0, depth - 1);
      if (!depth) setDragging(false);
    }
    function drop(event: DragEvent) {
      if (!hasFiles(event)) return;
      event.preventDefault();
      depth = 0;
      setDragging(false);
      const files = event.dataTransfer?.files;
      if (files?.length === 1) importDroppedPdf(files[0]);
      else setError("Envie um PDF por vez.");
    }

    window.addEventListener("dragenter", enter);
    window.addEventListener("dragover", over);
    window.addEventListener("dragleave", leave);
    window.addEventListener("drop", drop);
    return () => {
      window.removeEventListener("dragenter", enter);
      window.removeEventListener("dragover", over);
      window.removeEventListener("dragleave", leave);
      window.removeEventListener("drop", drop);
      if (importTimer.current !== null) window.clearTimeout(importTimer.current);
    };
  }, []);

  async function attach(files: FileList) {
    setError("");
    const incoming = Array.from(files);
    if (draft.photos.length + incoming.length > 4 || incoming.some((file) =>
      !["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 512 * 1024)) {
      return setError("Use até 4 fotos JPG, PNG ou WebP de até 512 KB cada.");
    }
    try {
      const photos = await Promise.all(incoming.map((file) => new Promise<SectorDraft["photos"][number]>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve({ src: String(reader.result), caption: "" });
        reader.onerror = reject;
        reader.readAsDataURL(file);
      })));
      setDraft((previous) => ({ ...previous, photos: [...previous.photos, ...photos].slice(0, 4) }));
    } catch {
      setError("Não foi possível abrir as fotos.");
    }
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.name.trim() || draft.services.some((service) => !service.name.trim())) {
      return setError("Preencha o nome do setor e de cada serviço.");
    }
    setError("");
    if (commit((state) => ({ ...state, drafts: { ...state.drafts, [draft.slug]: draft } }))) {
      setStatus("Rascunho salvo. Confirme a publicação para atualizar o manual.");
      setConfirming(true);
    }
  }

  return (
    <section className="panel-card">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold text-blue">{sector.name}</h2>
        {onDelete && <button className="panel-secondary text-red-800" type="button" onClick={onDelete}>Excluir setor</button>}
      </header>
      {busy && <AiLoader text="Gerando" exiting={phase === "exiting"} />}
      {dragging && !busy && (
        <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center bg-blue/80 p-4">
          <div role="status" className="grid h-full w-full place-items-center rounded-2xl border-2 border-dashed border-white/70 text-center text-xl font-bold text-white">
            Solte o PDF para importar
          </div>
        </div>
      )}
      <div className="my-3 space-y-1">
        {status && <p role="status" className="text-sm text-blue">{status}</p>}
        {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      </div>
      <form onSubmit={save} onInvalidCapture={(event) => {
        const section = (event.target as HTMLElement).closest("details");
        if (section) section.open = true;
      }}>
        <fieldset disabled={busy} className="space-y-5">
          <details open={sectorOpen} onToggle={(event) => setSectorOpen(event.currentTarget.open)} className="rounded-lg border border-line open:border-blue/30">
            <summary ref={reviewSummary} className="scroll-mt-24 cursor-pointer rounded-lg bg-blue/5 p-3 text-xl font-bold text-blue">Dados do setor</summary>
            <div className="p-3">
              <div className="grid gap-4 sm:grid-cols-2">
                {fields.map(([key, label, multiline]) => (
                  <label key={key} className={`panel-field ${multiline ? "sm:col-span-2" : ""}`}>
                    {label}
                    {multiline ? <textarea rows={3} value={draft[key]} onChange={(event) => setDraft({ ...draft, [key]: event.target.value })} /> :
                      <input required={key === "name"} type={key === "email" ? "email" : key === "website" ? "url" : key === "phone" ? "tel" : "text"} value={draft[key]} onChange={(event) => setDraft({ ...draft, [key]: event.target.value })} />}
                  </label>
                ))}
              </div>
              <div className="mt-5 border-t border-line pt-4">
                <label className="panel-field">Fotos do caminho ou do setor<input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(event) => {
                  if (event.target.files) void attach(event.target.files);
                  event.target.value = "";
                }} /></label>
                <p className="mt-1 text-xs text-ink/75">Até 4 fotos de 512 KB cada.</p>
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {draft.photos.map((photo, index) => <li key={index} className="rounded-lg border border-line p-3">
                    <Image unoptimized src={photo.src} alt={photo.caption || "Foto do percurso"} width={300} height={160} className="h-28 w-full rounded-md object-cover" />
                    <label className="panel-field mt-2">Legenda da foto {index + 1}<input value={photo.caption} onChange={(event) => {
                      const caption = event.target.value;
                      setDraft({ ...draft, photos: draft.photos.map((item, i) => i === index ? { ...item, caption } : item) });
                    }} /></label>
                    <button type="button" className="mt-2 text-sm text-red-800 underline" onClick={() => setDraft({ ...draft, photos: draft.photos.filter((_, i) => i !== index) })}>Remover foto {index + 1}</button>
                  </li>)}
                </ul>
              </div>
            </div>
          </details>
          <section aria-labelledby="servicos-setor" className="border-t border-line pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 id="servicos-setor" className="text-xl font-bold text-blue">Serviços do setor ({draft.services.length})</h3>
              <button type="button" className="panel-secondary" onClick={() => {
                const id = crypto.randomUUID();
                setDraft({ ...draft, services: [...draft.services, blankService(id)] });
                setOpenServices((open) => [...open, id]);
              }}>+ Adicionar serviço</button>
            </div>
            {draft.services.map((service, index) => (
              <details key={service.id} open={openServices.includes(service.id)} onToggle={(event) => {
                const opened = event.currentTarget.open;
                setOpenServices((current) => {
                  if (current.includes(service.id) === opened) return current;
                  return opened ? [...current, service.id] : current.filter((id) => id !== service.id);
                });
              }} className="mt-3 rounded-lg border border-line open:border-blue/30">
                <summary className="cursor-pointer rounded-lg bg-blue/5 p-3 text-blue">
                  <span className="font-bold">Serviço {index + 1}</span>
                  {service.name && <span className="font-medium"> — {service.name}</span>}
                </summary>
                <div className="p-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {serviceFields.map(([key, label, multiline]) => {
                      function change(value: string) {
                        setDraft({ ...draft, services: draft.services.map((item) => item.id === service.id ? { ...item, [key]: value } : item) });
                      }
                      return <label key={key} className={`panel-field ${multiline ? "sm:col-span-2" : ""}`}>{label}
                        {multiline ? <textarea rows={2} value={service[key]} onChange={(event) => change(event.target.value)} /> :
                          <input value={service[key]} onChange={(event) => change(event.target.value)} />}
                      </label>;
                    })}
                    <label className="panel-field">Tipo de atendimento<select value={service.mode} onChange={(event) => {
                      const mode = event.target.value as typeof service.mode;
                      setDraft({ ...draft, services: draft.services.map((item) => item.id === service.id ? { ...item, mode } : item) });
                    }}>
                      <option value="online">Autoatendimento</option><option value="local">Presencial</option><option value="both">Autoatendimento ou presencial</option>
                    </select></label>
                  </div>
                  <button className="mt-3 text-sm text-red-800 underline" type="button" onClick={() => setDraft({ ...draft, services: draft.services.filter((item) => item.id !== service.id) })}>Remover serviço</button>
                </div>
              </details>
            ))}
          </section>
          <section aria-labelledby="importar-pdf">
            <h3 id="importar-pdf" className="mb-3 text-xl font-bold text-blue">Importar PDF</h3>
            <label className="flex min-h-44 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-blue/40 bg-blue/5 px-4 py-6 text-center text-blue hover:bg-blue/10 focus-within:outline-2 focus-within:outline-offset-2">
              <span className="font-semibold">Arraste e solte o PDF nesta tela</span>
              <span className="panel-secondary">Selecionar PDF</span>
              <input className="sr-only" type="file" accept=".pdf,application/pdf" onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) importPdf(file);
              }} />
            </label>
            <a href="/documentos/dossie-oxygeni-hub.pdf" download className="mt-3 inline-block text-sm text-blue underline">Baixar PDF de exemplo</a>
          </section>
          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
            <button className="panel-primary">Salvar rascunho</button>
            {canPublish && <button type="button" className="panel-secondary" onClick={() => setConfirming(true)}>Publicar no manual</button>}
          </div>
        </fieldset>
      </form>
      {confirming && canPublish && <div className="mt-4 rounded-lg border border-line bg-blue/5 p-4">
        <p className="mb-3 text-sm font-semibold text-blue">Publicar a versão salva para os alunos?</p>
        <div className="flex flex-wrap gap-2">
          <button className="panel-primary" onClick={() => {
            if (commit((state) => publishDraft(state, draft.slug))) {
              setConfirming(false);
              setStatus("Publicado no manual.");
            }
          }}>Confirmar publicação</button>
          <button className="panel-secondary" onClick={() => setConfirming(false)}>Agora não</button>
        </div>
      </div>}
    </section>
  );
}
