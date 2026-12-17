import { BOOKS } from "@/lib/books";
import { BookCard } from "./BookCard";

export function Bestsellers() {
  return (
    <section id="bestsellers" className="mx-auto max-w-7xl scroll-mt-16 px-6 py-24">
      <h2 className="font-serif text-4xl">Bestsellers</h2>
      <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
        {BOOKS.filter((b) => b.bestseller).map((b) => <BookCard key={b.id} book={b} />)}
      </div>
    </section>
  );
}
