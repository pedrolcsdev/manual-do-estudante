"use client";

import Link from "next/link";
import { useState } from "react";
import { rooms } from "@/content/rooms";

export function RoomList({ oxygenOnly = false }: { oxygenOnly?: boolean }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const filtered = rooms.filter((room) =>
    (!oxygenOnly || room.oxygen) && normalize(`${room.name} ${room.location}`).includes(normalize(query.trim())),
  );

  const totalPages = Math.ceil(filtered.length / 10);
  const visibleRooms = filtered.slice((page - 1) * 10, page * 10);

  return (
    <>
      <label htmlFor="room-search" className="block text-sm font-semibold text-blue">Buscar sala</label>
      <input id="room-search" type="search" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Ex.: 101 ou Incode" className="mt-2 min-h-12 w-full max-w-xl rounded-lg border border-line bg-white px-4 text-base text-ink focus-visible:outline-blue" />
      <p className="mt-5 text-sm text-ink/70" aria-live="polite">{filtered.length} {filtered.length === 1 ? "sala encontrada" : "salas encontradas"}</p>
      {filtered.length ? (
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {visibleRooms.map((room) => (
            <li key={room.name} className="flex min-h-20 items-center justify-between gap-3 py-3">
              <div><strong className="block text-base text-blue">{room.name}</strong><span className="mt-1 block text-sm text-ink/75">{room.location}</span></div>
              <Link href={room.oxygen ? "/setores/oxygen-hub/como-chegar" : `/salas/${room.name.replace("Sala ", "")}/como-chegar`} className="inline-flex min-h-11 shrink-0 items-center rounded-md border border-blue/30 px-3 text-sm font-semibold text-blue hover:bg-blue/10">Como chegar</Link>
            </li>
          ))}
        </ul>
      ) : <p className="mt-4 text-sm text-ink/80">Nenhuma sala encontrada. Tente outro nome ou número.</p>}
      {totalPages > 1 && (
        <nav aria-label="Paginação das salas" className="mt-5 flex items-center justify-center gap-4">
          <button type="button" disabled={page === 1} onClick={() => setPage(page - 1)} className="min-h-11 rounded-md border border-blue/30 px-3 text-sm font-semibold text-blue disabled:opacity-40">Anterior</button>
          <span className="text-sm text-ink" aria-live="polite">Página {page} de {totalPages}</span>
          <button type="button" disabled={page === totalPages} onClick={() => setPage(page + 1)} className="min-h-11 rounded-md border border-blue/30 px-3 text-sm font-semibold text-blue disabled:opacity-40">Próxima</button>
        </nav>
      )}
    </>
  );
}
