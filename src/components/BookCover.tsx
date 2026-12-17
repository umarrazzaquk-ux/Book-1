import { useState } from "react";
import { coverUrl, type Book } from "@/lib/books";
import { cn } from "@/lib/utils";

export function BookCover({ book, className }: { book: Book; className?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={cn("relative overflow-hidden rounded-[3px] bg-secondary", className)}>
      {!failed ? (
        <img
          src={coverUrl(book)}
          alt={`${book.title} by ${book.author}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full flex-col justify-between p-3">
          <span className="font-serif text-lg leading-tight">{book.title}</span>
          <span className="text-[10px] tracking-widest text-muted-foreground uppercase">{book.author}</span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-linear-to-r from-background/50 to-transparent" />
    </div>
  );
}
