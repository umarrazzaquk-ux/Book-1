import { useState } from "react";
import { Compass, Feather, Heart, Leaf, Telescope, type LucideIcon } from "lucide-react";
import { BOOKS, MOODS, type Mood } from "@/lib/books";
import { cn } from "@/lib/utils";
import { BookCard } from "./BookCard";
import { SectionTitle } from "./Bookshelf";

const ICONS: Record<Mood, LucideIcon> = {
  adventurous: Compass,
  calm: Leaf,
  romantic: Heart,
  curious: Telescope,
  melancholic: Feather,
};

export function MoodFinder() {
  const [mood, setMood] = useState<Mood>("adventurous");
  const active = MOODS.find((m) => m.id === mood)!;
  const books = BOOKS.filter((b) => b.moods.includes(mood));
  return (
    <section id="mood" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle kicker="Mood Finder" title="How are you feeling today?" />
        <div className="mt-10 grid grid-cols-3 gap-3 md:grid-cols-5">
          {MOODS.map((m) => {
            const Icon = ICONS[m.id];
            return (
            <button
              key={m.id}
              onClick={() => setMood(m.id)}
              aria-pressed={mood === m.id}
              className={cn(
                "flex flex-col items-center gap-2 rounded-lg border py-5 text-xs transition-colors",
                mood === m.id ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:border-foreground/40",
              )}
            >
              <Icon className="h-6 w-6" />
              {m.label}
            </button>
            );
          })}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">Feeling {active.label.toLowerCase()}? {active.line}.</p>
        <div key={mood} className="mt-12 grid grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 md:grid-cols-4">
          {books.map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      </div>
    </section>
  );
}
