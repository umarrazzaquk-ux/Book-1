import { useEffect, useRef, useState } from "react";
import { BOOKS } from "@/lib/books";
import { BookCover } from "./BookCover";

const OVERLAP = 0.06; // ~6% cover-to-cover overlap
const DEFAULT_SPEED = 40; // px per second, left -> right

export const HIGHLIGHT_EVENT = "bookpoint:highlight-book";

export function Hero({
  books = BOOKS.slice(0, 14),
  title = "Read the way you feel.",
  subtitle,
  ctaHref = "#mood",
  ctaLabel = "Find by Moosa",
  targetPrefix = "shelf-book",
  speed = DEFAULT_SPEED,
  maxCoverWidth = 132,
  overlap = OVERLAP,
}: {
  books?: typeof BOOKS;
  title?: string;
  subtitle?: string;
  ctaHref?: string;
  ctaLabel?: string;
  targetPrefix?: string;
  speed?: number;
  maxCoverWidth?: number;
  overlap?: number; // negative = visible gap between covers
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1100);
  const [lifted, setLifted] = useState<string | null>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => e && setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const visible = Math.min(books.length, width < 640 ? 7 : 11);
  const step = 1 - overlap;
  const w = Math.min(maxCoverWidth, width / (visible * step + Math.max(overlap, 0) + 0.4));
  const h = w * 1.5;
  const half = ((visible - 1) * w * step) / 2;
  const rise = w * 0.85;
  const loop = books.length * w * step;
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const reduce = false; // owner wants the arc to always glide
    let offset = 0;
    let last = performance.now();
    let raf = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const items = itemsRef.current;
      const hovering = items.some((el) => el?.matches(":hover"));
      // keep gliding while pointed at (just slower) so the arc never looks frozen
      if (!reduce) offset = (offset + dt * speed * (hovering ? 0.3 : 1)) % loop;
      items.forEach((el, i) => {
        if (!el) return;
        // start the row so the visible window is filled, then drift right
        const x = ((((i - (visible - 1) / 2) * w * step + offset + loop / 2) % loop) + loop) % loop - loop / 2;
        const t = x / half; // -1..1 inside the arc
        const edge = Math.abs(t);
        const y = t * t * rise;
        el.style.marginLeft = `${x - w / 2}px`;
        el.style.transform = `translateY(${y}px) rotate(${t * 14}deg)`;
        el.style.opacity = String(edge > 1.12 ? 0 : edge > 0.92 ? (1.12 - edge) / 0.2 : 1);
        el.style.visibility = edge > 1.12 ? "hidden" : "visible";
        if (!el.matches(":hover") && !el.dataset["lifted"]) el.style.zIndex = String(50 - Math.round(edge * 20));
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [w, step, half, rise, loop, visible, speed]);

  const pick = (id: string) => {
    setLifted(id);
    window.setTimeout(() => setLifted(null), 700);
    document.getElementById(`${targetPrefix}-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.dispatchEvent(new CustomEvent(HIGHLIGHT_EVENT, { detail: id }));
  };

  return (
    <section id="top" className="relative overflow-hidden px-6 pt-16 pb-24">
      <h1 className="text-center font-serif text-[clamp(1.6rem,6vw,5rem)] leading-none font-normal whitespace-nowrap">
        {title}
      </h1>
      {subtitle && <p className="mt-4 text-center text-xs tracking-[0.22em] text-sky-200/80 uppercase">{subtitle}</p>}

      <div ref={trackRef} className="relative mx-auto mt-12 max-w-6xl" style={{ height: h + rise + 40 }}>
        {books.map((b, i) => {
          const up = lifted === b.id;
          return (
            <button
              key={b.id}
              ref={(el) => {
                itemsRef.current[i] = el;
              }}
              data-lifted={up || undefined}
              onClick={() => pick(b.id)}
              aria-label={`Show ${b.title}`}
              className="group absolute top-6 left-1/2 hover:!z-[100]"
              style={{ width: w, height: h, ...(up ? { zIndex: 100 } : {}) }}
            >
              <div
                className={`h-full w-full transition-transform duration-[250ms] ease-out group-hover:-translate-y-4 group-hover:scale-105 ${up ? "-translate-y-6 scale-105" : ""}`}
              >
                <BookCover book={b} className="h-full w-full shadow-book" />
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex justify-center">
        <a
          href={ctaHref}
          className="rounded-full border border-foreground/70 px-10 py-3.5 font-sans text-sm tracking-[0.25em] uppercase transition-colors hover:bg-foreground hover:text-background"
        >
          {ctaLabel}
        </a>
      </div>
    </section>
  );
}
