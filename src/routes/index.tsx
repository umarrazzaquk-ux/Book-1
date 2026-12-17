import { createFileRoute } from "@tanstack/react-router";
import { CartProvider } from "@/lib/cart";
import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { Bookshelf } from "@/components/Bookshelf";
import { MoodFinder } from "@/components/MoodFinder";
import { Bestsellers } from "@/components/Bestsellers";
import { CartDrawer } from "@/components/CartDrawer";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "BookPoint — Read the way you feel" }] }),
  component: Index,
});

function Index() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background text-foreground">
        <main>
          <div className="dark bg-background text-foreground">
            <SiteHeader />
            <Hero />
          </div>
          <Bookshelf />
          <MoodFinder />
          <Bestsellers />
        </main>
        <footer className="border-t border-border py-10 text-center text-xs tracking-[0.3em] text-muted-foreground uppercase">
          BookPoint · Lahore · Karachi · Islamabad
        </footer>
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
