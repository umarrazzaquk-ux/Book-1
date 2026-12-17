import { formatPrice, type Book } from "@/lib/books";
import { useCart } from "@/lib/cart";
import { BookCover } from "./BookCover";

export function BookCard({ book }: { book: Book }) {
  const { add } = useCart();
  return (
    <article className="group">
      <div className="grid aspect-[4/3.6] place-items-center rounded-md bg-tile">
        <BookCover book={book} className="h-[72%] aspect-[2/3] shadow-book transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[-2deg]" />
      </div>
      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-2 text-sm">
        <h3 className="truncate font-medium">{book.title}</h3>
        <span className="text-muted-foreground">{formatPrice(book.price)}</span>
      </div>
      <p className="truncate text-xs text-muted-foreground">{book.author}</p>
      <button
        onClick={() => add(book.id)}
        className="mt-3 w-full rounded-full border border-foreground/70 py-2 text-xs transition-colors hover:bg-foreground hover:text-background"
      >
        Add to cart
      </button>
    </article>
  );
}
