"use client";

import { publicSectors, publicServices } from "@/content/demo-catalog";
import { useDemo } from "@/lib/demo-store";
import { SearchInput } from "./search-input";

export function SearchForm({
  query = "",
  variant = "default",
}: {
  query?: string;
  variant?: "default" | "hero";
}) {
  const state = useDemo();
  return (
    <SearchInput
      key={query}
      query={query}
      variant={variant}
      catalog={publicServices(state)}
      sectors={publicSectors(state)}
    />
  );
}
