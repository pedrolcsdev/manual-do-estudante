"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { originalSectors } from "@/content/demo-catalog";
import { accessibleSectors, admin, blankSector, type DemoState } from "@/lib/demo-data";
import { updateDemo, useDemo } from "@/lib/demo-store";
import { SectorEditor } from "./sector-editor";

const subscribeSession = () => () => {};

export default function PanelPage() {
  const state = useDemo();
  const router = useRouter();
  const email = useSyncExternalStore(subscribeSession, () => sessionStorage.getItem("manual-demo-user"), () => undefined);
  const [selected, setSelected] = useState("");
  const [view, setView] = useState<"sectors" | "employees">("sectors");
  const [error, setError] = useState("");
  const user = email === admin.email ? "admin" : state.employees.find((employee) => employee.email === email);

  useEffect(() => {
    if (email !== undefined && !user) router.replace("/entrar");
  }, [email, router, user]);

  if (!user) return <p className="p-8" role="status">Verificando acesso…</p>;
  const sectors = accessibleSectors(Object.values({
    ...Object.fromEntries(originalSectors.map((sector) => [sector.slug, sector])),
    ...state.drafts,
  }).filter(({ slug }) => !state.deleted.includes(slug)), user);
  const current = sectors.find(({ slug }) => slug === selected) ?? sectors[0];

  function commit(change: (state: DemoState) => DemoState) {
    try {
      updateDemo(change);
      setError("");
      return true;
    } catch {
      setError("Não foi possível gravar no navegador. Libere espaço ou remova fotos e tente novamente.");
      return false;
    }
  }

  function addEmployee(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (user !== "admin") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const address = String(data.get("email")).trim().toLowerCase();
    const code = String(data.get("code")).trim();
    const sector = String(data.get("sector"));
    if (!name || !code) return setError("Preencha o nome e a matrícula funcional.");
    if (address === admin.email || state.employees.some((employee) => employee.email === address)) {
      return setError("Já existe uma conta com esse e-mail.");
    }
    if (commit((previous) => ({
      ...previous, employees: [...previous.employees, { name, email: address, code, sector }],
    }))) form.reset();
  }

  function addSector(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (user !== "admin") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    if (!name) return setError("Informe o nome do setor.");
    const slug = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!slug || sectors.some((sector) => sector.slug === slug) || state.deleted.includes(slug)) {
      return setError("Escolha um nome diferente para o setor.");
    }
    if (commit((previous) => ({
      ...previous,
      drafts: { ...previous.drafts, [slug]: blankSector(slug, name) },
      employees: previous.employees.map((employee) => employee.email === data.get("employee") ? { ...employee, sector: slug } : employee),
    }))) {
      setSelected(slug);
      form.reset();
    }
  }

  function deleteSector() {
    if (user !== "admin" || !current || !window.confirm(`Excluir ${current.name} do painel e do manual?`)) return;
    commit((previous) => ({
      ...previous,
      deleted: [...previous.deleted, current.slug],
      employees: previous.employees.map((employee) => employee.sector === current.slug ? { ...employee, sector: "" } : employee),
    }));
  }

  return (
    <main className="mx-auto min-h-[75vh] max-w-7xl px-5 py-9">
      <header className="panel-card mb-6 grid items-center gap-4 text-center md:grid-cols-[1fr_auto_1fr] md:text-left">
        <div className="order-1 md:order-0">
          <p className="section-eyebrow">{user === "admin" ? "Administração" : user.name}</p>
          <h1 className="mt-1 text-3xl font-bold text-blue">Painel de setores</h1>
        </div>
        <div className="mx-auto grid w-fit place-items-center rounded-xl bg-blue px-5 py-3">
          <Image src="/images/ceuma-logo-white.png" alt="Universidade CEUMA" width={135} height={30} className="h-auto" />
        </div>
        <div className="order-2 flex justify-center gap-2 md:justify-end">
          <Link href="/" className="panel-secondary">Ver manual</Link>
          <button className="panel-secondary" onClick={() => {
            sessionStorage.removeItem("manual-demo-user");
            router.replace("/");
          }}>Sair</button>
        </div>
      </header>
      {error && <p role="alert" className="mb-4 text-sm font-semibold text-red-800">{error}</p>}
      <div className="grid items-start gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="panel-card">
          {user === "admin" && <div className="mb-5 grid grid-cols-2 gap-1 rounded-xl bg-blue/5 p-1">
            <button className="panel-tab" aria-pressed={view === "sectors"} onClick={() => setView("sectors")}>Setores</button>
            <button className="panel-tab" aria-pressed={view === "employees"} onClick={() => setView("employees")}>Funcionários</button>
          </div>}
          <h2 className="mb-2 font-bold text-blue">Setores disponíveis</h2>
          {sectors.map((sector) => (
            <button key={sector.slug} className="block w-full rounded-lg px-3 py-2 text-left text-sm text-blue hover:bg-blue/5 aria-pressed:bg-blue/10" aria-pressed={current?.slug === sector.slug && view === "sectors"} onClick={() => {
              setSelected(sector.slug);
              setView("sectors");
            }}>
              <strong className="block">{sector.name}</strong>
              <span className="text-xs text-ink/75">{sector.services.length} {sector.services.length === 1 ? "serviço" : "serviços"}</span>
            </button>
          ))}
          {user === "admin" && <form className="mt-4 space-y-3 border-t border-line pt-4" onSubmit={addSector}>
            <label className="panel-field">Nome do novo setor<input name="name" required /></label>
            <label className="panel-field">Funcionário responsável<select name="employee">
              <option value="">Vincular depois</option>
              {state.employees.map((employee) => <option key={employee.email} value={employee.email}>{employee.name}</option>)}
            </select></label>
            <button className="panel-primary">Criar setor</button>
          </form>}
        </aside>
        {view === "employees" && user === "admin" ? (
          <section className="panel-card">
            <h2 className="text-xl font-bold text-blue">Funcionários</h2>
            <form className="mt-4 grid gap-4 sm:grid-cols-2" onSubmit={addEmployee}>
              <label className="panel-field">Nome<input name="name" required /></label>
              <label className="panel-field">E-mail<input name="email" type="email" required /></label>
              <label className="panel-field">Matrícula funcional (senha inicial)<input name="code" required /></label>
              <label className="panel-field">Setor<select name="sector">
                <option value="">Vincular depois</option>
                {sectors.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
              </select></label>
              <div><button className="panel-primary">Cadastrar funcionário</button></div>
            </form>
            <ul className="mt-6 divide-y divide-line border-t border-line">
              {state.employees.map((employee) => <li key={employee.email} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div><strong>{employee.name}</strong><p className="text-sm">{employee.email} · {employee.code}</p></div>
                <label className="panel-field">Setor de {employee.name}<select value={employee.sector} onChange={(event) => {
                  const sector = event.target.value;
                  commit((previous) => ({
                    ...previous,
                    employees: previous.employees.map((item) => item.email === employee.email ? { ...item, sector } : item),
                  }));
                }}>
                  <option value="">Sem vínculo</option>
                  {sectors.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
                </select></label>
              </li>)}
            </ul>
          </section>
        ) : current ? (
          <SectorEditor key={current.slug} sector={current} saved={!!state.drafts[current.slug]} published={state.published[current.slug]} commit={commit} onDelete={user === "admin" ? deleteSector : undefined} />
        ) : <p className="panel-card">Nenhum setor vinculado.</p>}
      </div>
    </main>
  );
}
