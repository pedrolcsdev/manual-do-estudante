"use client";

import { useSyncExternalStore } from "react";
import { initialDemo, updateDemoNames, type DemoState } from "./demo-data";

const key = "manual-demo-v1";
let cachedRaw: string | null = null;
let cached = initialDemo;
const listeners = new Set<() => void>();

function read() {
  const raw = localStorage.getItem(key);
  if (raw !== cachedRaw) {
    cached = raw ? updateDemoNames(JSON.parse(raw) as DemoState) : initialDemo;
    cachedRaw = raw;
  }
  return cached;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function useDemo() {
  return useSyncExternalStore(subscribe, read, () => initialDemo);
}

export function updateDemo(change: (state: DemoState) => DemoState) {
  localStorage.setItem(key, JSON.stringify(change(read())));
  listeners.forEach((listener) => listener());
}
