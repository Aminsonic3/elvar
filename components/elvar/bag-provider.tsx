"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { menuItemIndex } from "@/lib/elvar/menu";

export type BagLine = {
  id: string;
  qty: number;
};

const STORAGE_KEY = "elvar:bag:v1";
const EMPTY: BagLine[] = [];

let cachedRaw: string | null = null;
let cachedLines: BagLine[] = EMPTY;
const listeners = new Set<() => void>();

function parseLines(raw: string): BagLine[] {
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return EMPTY;

    return value
      .filter(
        (line): line is { id: string; qty: number } =>
          typeof line === "object" &&
          line !== null &&
          typeof (line as { id?: unknown }).id === "string" &&
          menuItemIndex.has((line as { id: string }).id),
      )
      .map((line) => ({
        id: line.id,
        qty: Math.max(1, Math.min(20, Math.floor(Number(line.qty) || 1))),
      }));
  } catch {
    return EMPTY;
  }
}

function readRaw(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getSnapshot(): BagLine[] {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedLines = parseLines(raw);
  }
  return cachedLines;
}

function getServerSnapshot(): BagLine[] {
  return EMPTY;
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  window.addEventListener("storage", onStoreChange);

  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function writeLines(lines: BagLine[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch {
    /* the UI still updates below */
  }

  cachedRaw = null;
  listeners.forEach((listener) => listener());
}

type BagValue = {
  lines: BagLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  openBag: () => void;
  add: (id: string) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
};

const BagContext = createContext<BagValue | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isOpen, setOpen] = useState(false);

  const openBag = useCallback(() => setOpen(true), []);

  const add = useCallback((id: string) => {
    if (!menuItemIndex.has(id)) return;
    const current = getSnapshot();
    const existing = current.find((line) => line.id === id);

    writeLines(
      existing
        ? current.map((line) =>
            line.id === id
              ? { ...line, qty: Math.min(20, line.qty + 1) }
              : line,
          )
        : [...current, { id, qty: 1 }],
    );
  }, []);

  const remove = useCallback((id: string) => {
    writeLines(getSnapshot().filter((line) => line.id !== id));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    const nextQty = Math.floor(qty);

    if (nextQty <= 0) {
      writeLines(getSnapshot().filter((line) => line.id !== id));
      return;
    }

    writeLines(
      getSnapshot().map((line) =>
        line.id === id ? { ...line, qty: Math.min(20, nextQty) } : line,
      ),
    );
  }, []);

  const clear = useCallback(() => writeLines([]), []);

  const value = useMemo<BagValue>(() => {
    const count = lines.reduce((total, line) => total + line.qty, 0);
    const subtotal = lines.reduce((total, line) => {
      const item = menuItemIndex.get(line.id);
      return total + (item ? item.price * line.qty : 0);
    }, 0);

    return {
      lines,
      count,
      subtotal,
      isOpen,
      setOpen,
      openBag,
      add,
      remove,
      setQty,
      clear,
    };
  }, [lines, isOpen, openBag, add, remove, setQty, clear]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const context = useContext(BagContext);
  if (!context) {
    throw new Error("useBag must be used inside BagProvider");
  }
  return context;
}
