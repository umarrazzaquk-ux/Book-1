import { Minus, Plus, X } from "lucide-react";
import { findBook, formatPrice } from "@/lib/books";
import { useCart } from "@/lib/cart";
import { cartTotals, FREE_SHIPPING_THRESHOLD } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { BookCover } from "./BookCover";

export function CartDrawer() {
  const { items, setQty, open, setOpen } = useCart();
  const lines = Object.entries(items).flatMap(([id, qty]) => {
    const book = findBook(id);
    return book ? [{ book, qty }] : [];
  });
  const t = cartTotals(lines.reduce((s, l) => s + l.book.price * l.qty, 0));
  const pct = Math.min(100, (t.subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={cn("fixed inset-0 z-50 bg-background/70 transition-opacity", open ? "opacity-100" : "pointer-events-none opacity-0")}
      />
      <aside
        aria-label="Cart"
        aria-hidden={!open}
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-card transition-transform duration-500",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h2 className="font-serif text-2xl">Your Cart</h2>
          <button aria-label="Close cart" onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-secondary">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="border-b border-border px-6 py-4 text-xs text-muted-foreground">
          {t.remaining > 0 ? (
            <>Add <span className="text-foreground">{formatPrice(t.remaining)}</span> more for free shipping</>
          ) : (
            <span className="text-foreground">You've unlocked free shipping</span>
          )}
          <div className="mt-2 h-1 rounded-full bg-secondary">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
          {lines.length === 0 && <li className="py-16 text-center text-sm text-muted-foreground">Your cart is empty.</li>}
          {lines.map(({ book, qty }) => (
            <li key={book.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-4 py-5">
              <BookCover book={book} className="h-24 w-16 shadow-book" />
              <div className="min-w-0">
                <p className="truncate font-serif text-lg">{book.title}</p>
                <p className="truncate text-xs text-muted-foreground">{book.author}</p>
                <div className="mt-3 inline-flex items-center rounded-full border border-border">
                  <button aria-label={`Decrease ${book.title}`} onClick={() => setQty(book.id, qty - 1)} className="p-1.5"><Minus className="h-3 w-3" /></button>
                  <span className="w-6 text-center text-sm">{qty}</span>
                  <button aria-label={`Increase ${book.title}`} onClick={() => setQty(book.id, qty + 1)} className="p-1.5"><Plus className="h-3 w-3" /></button>
                </div>
              </div>
              <p className="text-sm">{formatPrice(book.price * qty)}</p>
            </li>
          ))}
        </ul>
        <div className="space-y-2 border-t border-border px-6 py-5 text-sm">
          <Row label="Subtotal" value={formatPrice(t.subtotal)} />
          <Row label="Shipping" value={t.shipping === 0 ? "Free" : formatPrice(t.shipping)} />
          <div className="flex justify-between pt-2 font-serif text-2xl">
            <span>Total</span><span>{formatPrice(t.total)}</span>
          </div>
          <button disabled={lines.length === 0} className="mt-3 w-full rounded-full bg-primary py-3.5 text-sm font-medium text-primary-foreground disabled:opacity-40">
            Checkout
          </button>
        </div>
      </aside>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-muted-foreground">
      <span>{label}</span><span className="text-foreground">{value}</span>
    </div>
  );
}
