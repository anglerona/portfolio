"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import Arrow from "./Arrow";
import { styledFont } from "./font";
import { StyledContext } from "./StyledContext";
import styles from "./pages.module.css";

export type ScreenProps = {
  /** The address being shown, e.g. "/about". */
  path: string;
  /** True while this is the screen being used, not just waiting behind the Simple page. */
  active: boolean;
  /** Called once there's something to reveal. */
  onReady: () => void;
};

// Where each page was scrolled to, so the browser's Back button returns to the same spot.
const scrolled = new Map<string, number>();
let wentBack = false;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    wentBack = true;
    window.setTimeout(() => (wentBack = false), 1000);
  });
}

type Props = ScreenProps & {
  /** Which layout in pages.module.css to use. */
  name: string;
  /** The pill in the corner. Leave out for no pill. */
  back?: { href: string; label: string };
  children: ReactNode;
};

/** The water, the way back, and the scrolling area every Styled page sits in. */
export default function StyledFrame({ path, active, onReady, name, back, children }: Props) {
  const scroller = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const backTo = back?.href ?? "/";

  // Esc does the same as the pill in the corner. An open picture gets it first: this listens ahead of
  // the picture viewer, so the viewer is still on the page to be found.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
      if (document.fullscreenElement || document.querySelector('[role="dialog"]')) return;
      router.push(backTo);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [active, backTo, router]);

  useEffect(() => {
    const el = scroller.current;
    if (el && wentBack) el.scrollTop = scrolled.get(path) ?? 0;
    onReady();
    if (!el) return;
    const save = () => scrolled.set(path, el.scrollTop);
    el.addEventListener("scroll", save, { passive: true });
    return () => el.removeEventListener("scroll", save);
  }, [path, onReady]);

  // Start on the page itself, so the arrow keys and space bar scroll it.
  useEffect(() => {
    const main = scroller.current?.querySelector("main");
    if (active && (!document.activeElement || document.activeElement === document.body)) {
      main?.focus({ preventScroll: true });
    }
  }, [active, path]);

  return (
    <StyledContext.Provider value={true}>
      <div
        ref={scroller}
        className={`${styles.scroller} ${styledFont.variable}`}
        {...((active ? {} : { inert: "" }) as object)}
      >
        <main id={active ? "main" : undefined} tabIndex={-1} className={`${styles.page} ${styles[name]}`}>
          {children}
          {back && (
            <Link href={back.href} className={styles.back}>
              <Arrow to="left" />
              {back.label}
            </Link>
          )}
        </main>
      </div>
    </StyledContext.Provider>
  );
}

/** Loose triangles. Each is "x y size turn colour" on a 100 × 100 grid over the page. */
export function Shards({ at }: { at: [number, number, number, number, "pale" | "white" | "blue"][] }) {
  return (
    <div className={styles.shards} aria-hidden="true">
      {at.map(([x, y, size, turn, colour], i) => (
        <span
          key={i}
          data-colour={colour}
          style={{ left: `${x}%`, top: `${y}%`, ["--size" as string]: size, rotate: `${turn}deg` }}
        />
      ))}
    </div>
  );
}

/** Page name that turns blue wherever it crosses the drifting white glass. The glass's shape is set in the CSS. */
export function GlassTitle({ children }: { children: string }) {
  return (
    <>
      <div className={styles.glassEdge} aria-hidden="true" />
      <h1 className={styles.title}>{children}</h1>
      <div className={styles.glass} aria-hidden="true">
        <div className={styles.still}>
          <span className={styles.title}>{children}</span>
        </div>
      </div>
    </>
  );
}

/** Page name crossing a white triangle that's sized to fit it, however long it is. */
export function SlashTitle({ children }: { children: ReactNode }) {
  const longest = typeof children === "string" ? Math.max(...children.split(" ").map((word) => word.length)) : 1;
  const canWrap = typeof children === "string" && children.includes(" ");
  const box = useRef<HTMLDivElement>(null);

  // A name that wraps leaves its box wider than the words. Shrink it to fit, so the glass meets their end.
  useEffect(() => {
    const el = box.current;
    const name = el?.querySelector("h1");
    const page = el?.closest("main");
    if (!canWrap || !el || !page || !name) return;
    const fit = () => {
      el.style.width = "";
      const words = document.createRange();
      words.selectNodeContents(name);
      el.style.width = `${Math.ceil(words.getBoundingClientRect().width) + 1}px`;
    };
    // Runs when the window or the lettering changes size. It waits for the next frame, as fitting can
    // change the page's height.
    let frame = 0;
    const resized = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    });
    resized.observe(page);
    resized.observe(name);
    void document.fonts.ready.then(fit);
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
    };
  }, [canWrap, children]);

  return (
    <div ref={box} className={styles.slashTitle} style={{ ["--longest" as string]: longest }}>
      <div className={styles.slashEdge} aria-hidden="true" />
      <h1>{children}</h1>
      <div className={styles.slash} aria-hidden="true">
        <span>{children}</span>
      </div>
    </div>
  );
}
