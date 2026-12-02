import Link from "next/link";
import { notFound } from "next/navigation";
import { rooms } from "@/content/rooms";

export function generateStaticParams() {
  return rooms.filter((room) => !room.oxygen).map((room) => ({ numero: room.name.replace("Sala ", "") }));
}

export default async function RoomDirections({ params }: { params: Promise<{ numero: string }> }) {
  const { numero } = await params;
  const room = rooms.find((item) => !item.oxygen && item.name === `Sala ${numero}`);
  if (!room) notFound();

  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-5 py-10 md:py-16">
      <Link href="/salas" className="back-link">Voltar</Link>
      <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-blue md:text-5xl">Como chegar: {room.name}</h1>
      <h2 className="mt-7 text-lg font-bold text-blue">Prédio</h2>
      <p className="mt-2 text-sm leading-6 text-ink/80">{room.location}</p>
      <p className="mt-4 max-w-2xl rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-950">Localização de exemplo para o MVP. O percurso e as fotos desta sala ainda não estão disponíveis.</p>
    </main>
  );
}
