# Moving book arc (left → right)

## What changes
The cover arc at the top starts gliding again: new books enter from the left edge, travel up over the middle of the arc and leave on the right edge. No book ever appears twice on screen at the same time.

- Direction: left to right, slow and smooth.
- No repeats: the reel runs through all 14 shelf books in turn. About 11 are on screen at once, so every visible cover is a different book. A book comes back only after it has left on the right and the rest have passed through.
- Books fade in at the left edge and fade out at the right, so they don't pop in or out.
- Spacing and arc shape stay as they are now (about 6% overlap).
- Pointing at a book pauses the reel and lifts that book, as it does now. Clicking still scrolls to the same book on the shelf and outlines it.
- On phones, fewer books show at once (about 7) and they move the same way.
- Visitors who turn off motion on their device see the still arc.

Nothing else changes: the header, tagline, "Find by Moosa" button, shelf and mood section stay the same.

## Technical details
- `src/components/Hero.tsx`: replace the static positions with a `requestAnimationFrame` loop that moves an offset rightward. Each of the 14 books (`BOOKS.slice(0, 14)`, all on the shelf) gets x = (i·step + offset) mod (14·step), centred on the track. y and rotation come from the same parabola, using t = x / half-width. Opacity fades over the outer ~8% at each end. Books outside the track are hidden.
- Pause when any book `:hover`s (per-frame check, as before). Keep the hover lift on the inner wrapper so the transforms don't fight.
- Respect `prefers-reduced-motion`.
- Update the AGENTS.md hero rule.
