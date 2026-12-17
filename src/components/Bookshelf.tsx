import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { BOOKS, formatPrice, type Book } from "@/lib/books";
import { useCart } from "@/lib/cart";
import { BookCover } from "./BookCover";
import { HIGHLIGHT_EVENT } from "./Hero";

export function Bookshelf({ books = BOOKS.slice(0, 14), kicker = "The Shelf", title = "Pull a book off the shelf" }: { books?: Book[]; kicker?: string; title?: string }) {
  const [open, setOpen] = useState<Book | null>(null);
  const [glow, setGlow] = useState<string | null>(null);
  const midpoint = Math.ceil(books.length / 2);
  const rows = [books.slice(0, midpoint), books.slice(midpoint)].filter((row) => row.length > 0);
  useEffect(() => {
    let t = 0;
    const on = (e: Event) => {
      setGlow((e as CustomEvent<string>).detail);
      window.clearTimeout(t);
      t = window.setTimeout(() => setGlow(null), 2200);
    };
    window.addEventListener(HIGHLIGHT_EVENT, on);
    return () => window.removeEventListener(HIGHLIGHT_EVENT, on);
  }, []);
  return (
    <section id="shelf" className="mx-auto max-w-7xl px-6 py-24">
      <SectionTitle kicker={kicker} title={title} />
      <p className="mt-3 text-center text-sm text-muted-foreground">Click any book to open it.</p>
      <div className="mt-12 space-y-16 rounded-lg bg-wood px-6 pt-14 pb-6 shadow-book md:px-10">
        {rows.map((row, r) => (
          <div key={r}>
            <div className="flex items-end gap-1.5 overflow-x-auto px-2">
              {row.map((b, i) => (
                <button
                  key={b.id}
                  id={`shelf-book-${b.id}`}
                  data-highlighted={glow === b.id || undefined}
                  onClick={() => setOpen(b)}
                  aria-label={`Open ${b.title}`}
                  className="shrink-0 origin-bottom rounded-[3px] transition-all duration-300 hover:-translate-y-3 data-[highlighted]:-translate-y-4 data-[highlighted]:ring-4 data-[highlighted]:ring-foreground data-[highlighted]:ring-offset-2 data-[highlighted]:ring-offset-wood"
                >
                  <BookCover
                    book={b}
                    className={`${i % 3 === 1 ? "h-52 w-32" : i % 3 === 2 ? "h-44 w-28" : "h-48 w-30"} shadow-book`}
                  />
                </button>
              ))}
            </div>
            <div className="h-2.5 rounded-sm bg-wood-ledge shadow-book" />
          </div>
        ))}
      </div>
      {open && <OpenBook book={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

function OpenBook({ book, onClose }: { book: Book; onClose: () => void }) {
  const { add } = useCart();
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setOpened(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-background/85 p-6 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-label={book.title}
    >
      <div
        className="perspective-book relative h-[26rem] w-[18rem] md:translate-x-[9rem]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* inside page */}
        <div className="absolute inset-0 flex flex-col rounded-r-md bg-card p-6 shadow-book">
          <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">{book.genre}</p>
          <h3 className="mt-2 font-serif text-3xl leading-tight">{book.title}</h3>
          <p className="text-sm text-muted-foreground">{book.author}</p>
          <p className="mt-4 font-serif text-lg leading-snug italic">“{book.blurb}”</p>
          <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-border pt-4 text-xs">
            <div><dt className="text-muted-foreground">Genre</dt><dd>{book.genre}</dd></div>
            <div><dt className="text-muted-foreground">Pages</dt><dd>{book.pages}</dd></div>
            <div><dt className="text-muted-foreground">Price</dt><dd>{formatPrice(book.price)}</dd></div>
          </dl>
          <button
            onClick={() => { add(book.id); onClose(); }}
            className="mt-4 rounded-full bg-primary py-3 text-sm font-medium text-primary-foreground"
          >
            Add to Cart
          </button>
        </div>
        {/* cover */}
        <div
          className="preserve-3d absolute inset-0 origin-left transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)]"
          style={{ transform: opened ? "rotateY(-170deg)" : "rotateY(0deg)" }}
        >
          <BookCover book={book} className="backface-hidden absolute inset-0 h-full w-full shadow-book" />
          <div className="backface-hidden absolute inset-0 rounded-l-md bg-secondary" style={{ transform: "rotateY(180deg)" }} />
        </div>
        <button onClick={onClose} aria-label="Close" className="absolute -top-10 right-0 rounded-full p-2 hover:bg-secondary">
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-[11px] tracking-[0.5em] text-primary uppercase">{kicker}</p>
      <h2 className="mt-3 font-serif text-4xl md:text-5xl">{title}</h2>
    </div>
  );
}
