import { useCallback, useEffect, useRef, useState } from "react";

/** How far to scroll to move on by one card: about one notch of a mouse wheel. Also in pages.module.css. */
const STEP = 100;

export const scrollerOf = (el: Element | null) => el?.closest("main")?.parentElement ?? null;

/**
 * A wheel of cards. On wide screens the page is pinned, and scrolling turns the wheel: the card it
 * lands on slides out and opens, and the rest tuck back. The scroll position is the only record of
 * where the wheel is, so the mouse, touch, scrollbar and going back all just work.
 * Put `wheel` on the pinned element, and `data-head` on the part of each card that takes focus.
 */
export function useWheel(count: number) {
  const [at, setAt] = useState(0);
  const wheel = useRef<HTMLDivElement>(null);

  const isPinned = useCallback(() => !!wheel.current && getComputedStyle(wheel.current).position === "sticky", []);

  const turnTo = useCallback(
    (i: number) => {
      const next = Math.max(0, Math.min(count - 1, i));
      scrollerOf(wheel.current)?.scrollTo({ top: next * STEP, behavior: "instant" });
      setAt(next);
    },
    [count],
  );

  useEffect(() => {
    const scroller = scrollerOf(wheel.current);
    if (!scroller) return;
    const nearest = () => Math.max(0, Math.min(count - 1, Math.round(scroller.scrollTop / STEP)));
    const follow = () => {
      if (isPinned()) setAt(nearest());
    };
    const onKey = (e: KeyboardEvent) => {
      const by = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
      if (!by || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !isPinned()) return;
      e.preventDefault();
      const next = Math.max(0, Math.min(count - 1, nearest() + by));
      turnTo(next);
      const heads = wheel.current?.querySelectorAll<HTMLElement>("[data-head]");
      if (wheel.current?.contains(document.activeElement)) heads?.[next]?.focus({ preventScroll: true });
    };
    follow();
    const resized = new ResizeObserver(follow);
    resized.observe(scroller);
    scroller.addEventListener("scroll", follow, { passive: true });
    scroller.addEventListener("keydown", onKey);
    return () => {
      resized.disconnect();
      scroller.removeEventListener("scroll", follow);
      scroller.removeEventListener("keydown", onKey);
    };
  }, [count, isPinned, turnTo]);

  return { at, setAt, wheel, isPinned, turnTo };
}
