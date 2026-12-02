"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { admin, demoEmployee } from "@/lib/demo-data";
import { useDemo } from "@/lib/demo-store";

export default function LoginPage() {
  const { employees } = useDemo();
  const router = useRouter();
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim().toLowerCase();
    const password = data.get("password");
    const valid = [admin, ...employees].some((user) => user.email === email && user.code === password);
    if (!valid) return setError("E-mail ou senha incorretos.");
    sessionStorage.setItem("manual-demo-user", email);
    router.replace("/painel");
  }

  return (
    <main className="mx-auto min-h-[70vh] max-w-[490px] px-5 py-8 sm:py-12">
      <Link href="/" className="back-link">Voltar</Link>
      <div className="panel-card mt-5 overflow-hidden p-0!">
        <div className="grid place-items-center bg-blue px-6 py-8">
          <Image src="/images/ceuma-logo-white.png" alt="Universidade CEUMA" width={168} height={38} className="h-auto" />
        </div>
        <form className="space-y-5 p-5 sm:p-8" onSubmit={submit}>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-blue">Entrar no painel</h1>
            <p className="mt-2 text-sm leading-6 text-ink/75">Área exclusiva para funcionários do CEUMA.</p>
          </div>
          <label className="panel-field">E-mail<input name="email" type="email" autoComplete="username" required /></label>
          <label className="panel-field">Senha<input name="password" type="password" autoComplete="current-password" required /></label>
          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}
          <button className="panel-primary min-h-12 w-full" type="submit">Entrar</button>
          <details className="rounded-lg border border-line p-3 text-sm leading-6 text-ink/75">
            <summary className="min-h-6 cursor-pointer font-semibold text-blue">Contas de demonstração</summary>
            <dl className="mt-2 space-y-2">
              <div><dt className="font-semibold">Admin</dt><dd className="break-words">{admin.email} · {admin.code}</dd></div>
              <div><dt className="font-semibold">Funcionário</dt><dd className="break-words">{demoEmployee.email} · {demoEmployee.code}</dd></div>
            </dl>
          </details>
        </form>
      </div>
    </main>
  );
}
