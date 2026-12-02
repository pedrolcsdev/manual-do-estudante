import Link from "next/link";
import { RoomList } from "@/components/room-list";

export default async function RoomsPage({ searchParams }: { searchParams: Promise<{ grupo?: string }> }) {
  const { grupo } = await searchParams;
  const oxygenOnly = grupo === "oxygen";
  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-5 py-10 md:py-16">
      <Link href={oxygenOnly ? "/setores/oxygen-hub" : "/"} className="back-link">Voltar</Link>
      <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-blue md:text-5xl">{oxygenOnly ? "Salas do Oxygeni Hub" : "Encontre sua sala"}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/80">Busque pelo nome ou número para encontrar a sala.</p>
      <p className="mt-4 max-w-2xl rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-950">Dados de exemplo para o MVP. Confirme as informações antes de se deslocar.</p>
      <div className="mt-6"><RoomList oxygenOnly={oxygenOnly} /></div>
    </main>
  );
}
