"use client";

import { usePathname, useRouter, useSelectedLayoutSegments } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import ModeToggle from "@/components/ModeToggle";
import ScreenWipe from "@/components/styled/ScreenWipe";
import { NOT_FOUND, loadHomeCode, loadScreen } from "@/components/styled/StyledScreen";
import { MODE_COOKIE, STYLED_NOT_FOUND, modeFrom, publicPath, type Mode } from "@/data/mode";
import styles from "./mode-stage.module.css";

/** Matches the slide in mode-stage.module.css, plus a little slack. */
const SLIDE_MS = 620;

// useLayoutEffect only makes sense in the browser, and React warns about it on the server.
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

const savedMode = () => modeFrom(document.cookie.match(new RegExp(`(?:^|; )${MODE_COOKIE}=(\\w+)`))?.[1]);

/**
 * Holds both modes in one page. The Styled screen sits still at the back, and the Simple page slides
 * up off it or back down over it. The switch always leads to the other mode's home page; ordinary
 * links keep the mode.
 *
 * The Styled pictures are large, so in Simple mode they're only fetched once someone reaches for the
 * switch. After that everything stays loaded.
 *
 * Where the Simple page is:
 * - "flow": an ordinary scrolling page
 * - "down": pinned over the screen, looking exactly the same, about to move or just arriving
 * - "up": off the top, with Styled showing
 */
export default function ModeStage({ children, notFound: missing = false }: { children: ReactNode; notFound?: boolean }) {
  const [folder, page] = useSelectedLayoutSegments();
  const startStyled = folder === "styled";
  const notFound = missing || (startStyled && page === STYLED_NOT_FOUND);
  const address = usePathname();
  const path = notFound ? NOT_FOUND : publicPath(address);
  const router = useRouter();

  const [mode, setMode] = useState<Mode>(startStyled ? "styled" : "simple");
  const [place, setPlace] = useState<"flow" | "down" | "up">(
    // The home screen has pictures to load first, so the Simple page covers it until they're in.
    startStyled ? (path === "/" ? "down" : "up") : "flow",
  );
  const [mounted, setMounted] = useState(startStyled);
  // The Styled screen shown in place of the current page's: home while Simple is in use, ready for the
  // switch, and the page being left while Simple slides back over it. Null means the current page's.
  const [held, setHeld] = useState<string | null>(startStyled ? null : "/");
  const screen = held ?? path;
  const [readyPath, setReadyPath] = useState<string>();
  const ready = readyPath === screen;

  const sheet = useRef<HTMLDivElement>(null);
  const simpleLink = useRef<HTMLAnchorElement>(null);
  const scrollY = useRef(0);
  const choice = useRef<string>();

  const onReady = useCallback(() => setReadyPath(screen), [screen]);
  const prepare = useCallback(() => {
    setMounted(true);
    void loadScreen("/").catch(() => {}); // the scene shows a still picture if this didn't work
  }, []);

  // Back in Simple mode: line up the Styled home screen again.
  useEffect(() => {
    if (place === "flow" && mode === "simple" && choice.current !== "styled") setHeld("/");
  }, [place, mode]);

  // Following a link keeps the chosen mode.
  const lastPath = useRef<string>();
  useEffect(() => {
    if (lastPath.current === path) return;
    if (lastPath.current !== undefined) {
      scrollY.current = 0;
      if (sheet.current) sheet.current.scrollTop = 0;
    }
    lastPath.current = path;
    choice.current ??= savedMode();
    const styled = choice.current === "styled";
    if (styled) {
      setMounted(true);
      setHeld(null);
    }
    setMode(styled ? "styled" : "simple");
  }, [path]);

  // Once the page has settled, get ready for what's likely next. In Styled mode that's the home menu,
  // pictures and all. In Simple mode it's only the menu's code: the pictures wait until someone
  // reaches for the switch. Visitors who are saving data get nothing early.
  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;
    let cancelled = false;
    const whenIdle = () =>
      new Promise<void>((resolve) => {
        if (window.requestIdleCallback) window.requestIdleCallback(() => resolve(), { timeout: 3000 });
        else window.setTimeout(resolve, 1000);
      });
    const start = async () => {
      await whenIdle();
      if (cancelled) return;
      if (choice.current !== "styled") return void (await loadHomeCode());
      await loadScreen("/");
      await whenIdle();
      if (!cancelled) prepare();
    };
    const run = () => void start().catch(() => {}); // it's tried again when the switch is used
    if (document.readyState === "complete") run();
    else window.addEventListener("load", run, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", run);
    };
  }, [prepare]);

  // Switched to Styled from another page: once that page has slid away, swap it for home.
  useEffect(() => {
    if (mode !== "styled" || place !== "up" || held !== "/" || path === "/") return;
    const timer = window.setTimeout(() => {
      if (choice.current === "styled") router.push("/");
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [mode, place, held, path, router]);

  // Move the Simple page towards the chosen mode.
  useBeforePaint(() => {
    const el = sheet.current;
    if (!el) return;
    if (mode === "styled") {
      if (!ready || place === "up") return;
      if (place === "flow") {
        scrollY.current = window.scrollY;
        setPlace("down");
        return;
      }
      // Pinned. Put the scroll position back, let the browser register it, then slide.
      el.scrollTop = scrollY.current;
      el.getBoundingClientRect();
      setPlace("up");
      return;
    }
    if (place === "up") {
      setPlace("down");
      return;
    }
    if (place === "down") {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const timer = window.setTimeout(() => setPlace("flow"), still ? 0 : SLIDE_MS);
      return () => window.clearTimeout(timer);
    }
  }, [mode, place, ready]);

  // Back to an ordinary page, scrolled to where it was.
  const wasPinned = useRef(false);
  useBeforePaint(() => {
    if (place === "flow" && wasPinned.current) window.scrollTo({ top: scrollY.current, behavior: "instant" });
    wasPinned.current = place !== "flow";
  }, [place]);

  const choose = (next: Mode) => {
    choice.current = next;
    document.cookie = `${MODE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    if (next === "styled" && mode === "simple") {
      // Styled home is already waiting behind this page.
      prepare();
      setMode("styled");
      return;
    }
    // Leaving Styled: keep showing this screen while Simple's home page slides down over it.
    if (next === "simple" && mode === "styled") setHeld(screen);
    if (path === "/") setMode(next);
    else router.push("/"); // the effect above sets the mode once it's there
  };

  const close = useCallback(() => {
    simpleLink.current?.focus({ preventScroll: true });
    simpleLink.current?.click();
  }, []);

  return (
    <>
      <ModeToggle
        mode={mode}
        look={place === "up" ? "styled" : "simple"}
        pinned={place !== "flow"}
        waiting={mode === "styled" && place === "flow"}
        onChoose={notFound ? undefined : choose}
        onIntent={prepare}
        simpleRef={simpleLink}
      />
      {mounted && (
        <div className={styles.styled} data-shown={place !== "flow" ? "" : undefined}>
          <ScreenWipe
            path={screen}
            active={place === "up"}
            playing={place !== "flow"}
            onReady={onReady}
            onClose={close}
          />
        </div>
      )}
      {/* React 18 doesn't know `inert` yet, hence the spread. */}
      <div
        ref={sheet}
        className={styles.sheet}
        data-place={place}
        {...((place === "up" ? { inert: "" } : {}) as object)}
      >
        <div className={styles.page}>{children}</div>
      </div>
      {startStyled && (
        <noscript>
          <style>{`.${styles.sheet}{display:none}`}</style>
        </noscript>
      )}
    </>
  );
}
