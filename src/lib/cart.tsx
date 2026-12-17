import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type CartCtx = {
  items: Record<string, number>;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  count: number;
  open: boolean;
  setOpen: (o: boolean) => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("bookpoint-cart");
      if (raw) setItems(JSON.parse(raw) as Record<string, number>);
    } catch {
      /* ignore */
    }
  }, []);
  const save = (next: Record<string, number>) => {
    setItems(next);
    localStorage.setItem("bookpoint-cart", JSON.stringify(next));
  };
  const add = (id: string) => {
    save({ ...items, [id]: (items[id] ?? 0) + 1 });
    setOpen(true);
  };
  const setQty = (id: string, qty: number) => {
    const next = { ...items };
    if (qty <= 0) delete next[id];
    else next[id] = qty;
    save(next);
  };
  const count = Object.values(items).reduce((a, b) => a + b, 0);
  return (
    <Ctx.Provider value={{ items, add, setQty, count, open, setOpen }}>{children}</Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
