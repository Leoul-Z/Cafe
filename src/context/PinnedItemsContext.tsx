import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MenuItem } from "../data/menuData";

export interface PinnedEntry {
  item: MenuItem;
  quantity: number;
  note: string;
}

interface PinnedItemsContextValue {
  entries: PinnedEntry[];
  totalCount: number;
  totalPrice: number;
  isPinned: (id: string) => boolean;
  getEntry: (id: string) => PinnedEntry | undefined;
  togglePin: (item: MenuItem) => void;
  upsertEntry: (item: MenuItem, quantity: number, note: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearAll: () => void;
}

const STORAGE_KEY = "grace_cafe_pinned_items_v1";

const PinnedItemsContext = createContext<PinnedItemsContextValue | null>(null);

export function PinnedItemsProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<PinnedEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors
    }
  }, [entries]);

  const value = useMemo<PinnedItemsContextValue>(() => {
    const totalCount = entries.reduce((sum, e) => sum + e.quantity, 0);
    const totalPrice = entries.reduce(
      (sum, e) => sum + (parseFloat(e.item.price) || 0) * e.quantity,
      0
    );

    return {
      entries,
      totalCount,
      totalPrice,
      isPinned: (id) => entries.some((e) => e.item.id === id),
      getEntry: (id) => entries.find((e) => e.item.id === id),
      togglePin: (item) => {
        setEntries((prev) => {
          const exists = prev.some((e) => e.item.id === item.id);
          if (exists) {
            return prev.filter((e) => e.item.id !== item.id);
          }
          return [...prev, { item, quantity: 1, note: "" }];
        });
      },
      upsertEntry: (item, quantity, note) => {
        setEntries((prev) => {
          const safeQty = Math.max(1, quantity);
          const idx = prev.findIndex((e) => e.item.id === item.id);
          if (idx === -1) {
            return [...prev, { item, quantity: safeQty, note: note.trim() }];
          }
          return prev.map((e, i) =>
            i === idx ? { item, quantity: safeQty, note: note.trim() } : e
          );
        });
      },
      setQuantity: (id, quantity) => {
        setEntries((prev) => {
          if (quantity <= 0) return prev.filter((e) => e.item.id !== id);
          return prev.map((e) =>
            e.item.id === id ? { ...e, quantity } : e
          );
        });
      },
      removeItem: (id) => {
        setEntries((prev) => prev.filter((e) => e.item.id !== id));
      },
      clearAll: () => setEntries([]),
    };
  }, [entries]);

  return (
    <PinnedItemsContext.Provider value={value}>
      {children}
    </PinnedItemsContext.Provider>
  );
}

export function usePinnedItems() {
  const ctx = useContext(PinnedItemsContext);
  if (!ctx) {
    throw new Error("usePinnedItems must be used inside PinnedItemsProvider");
  }
  return ctx;
}
