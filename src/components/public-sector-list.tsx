"use client";

import Link from "next/link";
import { ShowMore } from "./show-more";
import { publicSectors } from "@/content/demo-catalog";
import { useDemo } from "@/lib/demo-store";

export function PublicSectorList() {
  const sectors = publicSectors(useDemo());

  function list(items: typeof sectors) {
    return <ul className="category-list" aria-labelledby="atalhos-setores">
      {items.map(({ slug, name }) => <li key={slug}>
        <Link href={`/setores/${slug}`}>
          <strong>{name}</strong>
          <span aria-hidden="true" className="category-arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
          </span>
        </Link>
      </li>)}
    </ul>;
  }

  return <>{list(sectors.slice(0, 5))}{sectors.length > 5 && <ShowMore>{list(sectors.slice(5))}</ShowMore>}</>;
}
