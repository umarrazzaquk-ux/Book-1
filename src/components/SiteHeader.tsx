import { useState } from "react";
import { BookOpen, Library, Languages, Sparkles, Search, ShoppingBag, X } from "lucide-react";

const ICONS = [BookOpen, Library, Languages, Sparkles];
import { BOOKS, CATEGORIES, formatPrice } from "@/lib/books";
import { useCart } from "@/lib/cart";

export function SiteHeader() {
  const { count, setOpen, add } = useCart();
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState("");
  const results = q.trim()
    ? BOOKS.filter((b) => `${b.title} ${b.author}`.toLowerCase().includes(q.toLowerCase())).slice(0, 5)
    : [];
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-6 px-6">
        <a href="/" className="font-serif text-2xl tracking-wide">
          BookPoint
        </a>
        <nav className="hidden items-center justify-center divide-x divide-border text-xs tracking-[0.2em] text-muted-foreground uppercase md:flex">
          {CATEGORIES.map((c, i) => {
            const Icon = ICONS[i % ICONS.length] ?? BookOpen;
            return (
              <a key={c.id} href={c.id === "manga" ? "/manga" : "/#bestsellers"} className="flex items-center gap-2 px-5 transition-colors hover:text-foreground">
                <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                {c.label}
              </a>
            );
          })}
        </nav>
        <div className="col-start-3 flex items-center gap-2">
          <button aria-label="Search" onClick={() => setSearching((s) => !s)} className="rounded-full p-2 hover:bg-secondary">
            {searching ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>
          <button aria-label={`Add to Cart (${count})`} onClick={() => setOpen(true)} className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs tracking-wider uppercase transition-colors hover:bg-foreground hover:text-background">
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">Add to Cart</span> ({count})
          </button>
        </div>
      </div>
      {searching && (
        <div className="mx-auto max-w-2xl px-6 pb-4">
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search titles or authors"
            className="w-full rounded-full border border-input bg-secondary px-5 py-3 text-sm outline-hidden focus:border-primary"
          />
          {results.length > 0 && (
            <ul className="mt-2 divide-y divide-border rounded-lg border border-border bg-card">
              {results.map((b) => (
                <li key={b.id} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                  <span className="min-w-0 truncate">
                    {b.title} <span className="text-muted-foreground">· {b.author}</span>
                  </span>
                  <button onClick={() => add(b.id)} className="shrink-0 text-xs text-primary hover:underline">
                    Add · {formatPrice(b.price)}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </header>
  );
}
