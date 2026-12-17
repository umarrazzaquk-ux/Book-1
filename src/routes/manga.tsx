import { createFileRoute } from "@tanstack/react-router";
import { Check, ShoppingBag } from "lucide-react";
import { CartDrawer } from "@/components/CartDrawer";
import { BookCover } from "@/components/BookCover";
import { Bookshelf } from "@/components/Bookshelf";
import { Hero } from "@/components/Hero";
import { SiteHeader } from "@/components/SiteHeader";
import { CartProvider, useCart } from "@/lib/cart";
import { BOOKS, formatPrice } from "@/lib/books";

export const Route = createFileRoute("/manga")({
  head: () => ({
    meta: [
      { title: "BookPoint Manga — Collect your next story" },
      { name: "description", content: "Explore action, fantasy, romance and thriller manga at BookPoint." },
    ],
  }),
  component: MangaPage,
});

const mangaBooks = BOOKS.filter((book) => book.category === "manga");
const mangaHeroBooks = mangaBooks.filter((book) =>
  ["demon-slayer-1", "demon-slayer-2", "demon-slayer-3", "jujutsu-1", "jujutsu-2", "jujutsu-3"].includes(book.id),
);
const mangaShelfBooks = [
  ...mangaHeroBooks,
  ...mangaBooks.filter((book) => !mangaHeroBooks.includes(book) && book.id.endsWith("-1")),
];

function MangaPage() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#07152f] text-slate-50">
        <div className="dark bg-[#07152f] text-slate-50">
          <SiteHeader />
          <Hero
            books={mangaHeroBooks}
            title="Collect your next story."
            subtitle="Demon Slayer Vols. 1–3 · Jujutsu Kaisen Vols. 1–3"
            ctaHref="#manga-grid"
            ctaLabel="Shop the collection"
            targetPrefix="manga-book"
            speed={70}
            maxCoverWidth={170}
            overlap={-0.1}
          />
        </div>
        <Bookshelf books={mangaShelfBooks} kicker="The Manga Shelf" title="Pull a volume off the shelf" />

        <main id="manga-grid" className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-col justify-between gap-5 border-b border-sky-200/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs tracking-[0.28em] text-sky-300 uppercase">The collection</p>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">Best sellers manga</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-slate-300">Printed editions selected for late-night reading, shelf display and gifting.</p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 md:grid-cols-6 md:gap-x-6">
            {mangaBooks.map((book) => <MangaCard key={book.id} book={book} />)}
          </div>
        </main>

        <section className="border-y border-sky-200/15 bg-[#0b2045]">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 text-sm md:grid-cols-3">
            {[
              "Carefully packed for collectors",
              "Cash on delivery across Pakistan",
              "Free delivery over Rs. 3,000",
            ].map((item) => (
              <p key={item} className="flex items-center gap-3 text-slate-200"><Check className="h-4 w-4 text-sky-300" /> {item}</p>
            ))}
          </div>
        </section>

        <footer className="px-6 py-10 text-center text-xs tracking-[0.3em] text-slate-400 uppercase">BookPoint Manga · Lahore · Karachi · Islamabad</footer>
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

function MangaCard({ book }: { book: (typeof mangaBooks)[number] }) {
  const { add } = useCart();
  return (
    <article id={`manga-book-${book.id}`} className="group min-w-0 scroll-mt-24">
      <div className="relative aspect-[2/3] overflow-hidden rounded-sm bg-[#102a58] p-2 shadow-lg shadow-sky-950/30 transition-transform duration-500 group-hover:-translate-y-2">
        <BookCover book={book} className="h-full w-full" />
        <span className="absolute left-3 top-3 rounded-full bg-sky-300 px-2 py-1 text-[9px] font-bold tracking-widest text-[#07152f] uppercase">New</span>
      </div>
      <h3 className="mt-4 truncate text-sm font-medium text-white">{book.title}</h3>
      <p className="mt-1 truncate text-xs text-slate-400">{book.author}</p>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-sm text-sky-200">{formatPrice(book.price)}</span>
        <button aria-label={`Add ${book.title} to cart`} onClick={() => add(book.id)} className="rounded-full border border-sky-300/50 p-2 text-sky-200 transition-colors hover:bg-sky-300 hover:text-[#07152f]">
          <ShoppingBag className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
