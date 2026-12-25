"use client";

import { useCallback, useEffect, useState, type ComponentProps, type CSSProperties } from "react";
import StyledScreen, { NOT_FOUND, loadScreen } from "./StyledScreen";
import styles from "./screen-wipe.module.css";

/** How long the panel takes to cover the page, and to clear it again. */
const COVER_MS = 260;
const CLEAR_MS = 340;
/** Don't hide a page that's slow to get ready for longer than this. */
const LONGEST_MS = 3000;

/** How many steps a page is from the home menu. */
const depth = (path: string) => (path === "/" ? 0 : path === NOT_FOUND ? 3 : path.split("/").length - 1);

type LayerProps = ComponentProps<typeof StyledScreen> & { hidden: boolean; onLayerReady: (path: string) => void };

/** One page, filling the screen. */
function Layer({ hidden, onLayerReady, ...props }: Omit<LayerProps, "onReady">) {
  const { path } = props;
  const onReady = useCallback(() => onLayerReady(path), [onLayerReady, path]);
  return (
    <div className={styles.layer} data-hidden={hidden ? "" : undefined}>
      <StyledScreen {...props} onReady={onReady} />
    </div>
  );
}

/**
 * The Styled screen, with a slanted panel sweeping across between pages. The new page is drawn out of
 * sight while the panel comes in, and swapped for the old one once the panel hides them both.
 * It sweeps to the right going into a page, and to the left coming back out.
 *
 * The menu takes a moment to draw, so once opened it stays, paused and hidden, for a quick return.
 * There's no sweep while the screen is waiting behind the Simple page, or for reduced motion.
 */
export default function ScreenWipe({ path, active, playing, onReady, onClose }: ComponentProps<typeof StyledScreen>) {
  const [shown, setShown] = useState(path);
  const [homeOpened, setHomeOpened] = useState(false);
  const [readyPaths, setReadyPaths] = useState<string[]>([]);
  const [phase, setPhase] = useState<"idle" | "cover" | "clear">("idle");
  const [direction, setDirection] = useState(1);

  if (!active && (shown !== path || phase !== "idle")) {
    setShown(path);
    setPhase("idle");
  }

  if (path === "/" && !homeOpened) setHomeOpened(true);

  // Every page that's on the screen, out of sight or not.
  const layers = Array.from(new Set([...(homeOpened ? ["/"] : []), shown, path]));

  const onLayerReady = useCallback(
    (layer: string) => setReadyPaths((paths) => (paths.includes(layer) ? paths : [...paths, layer])),
    [],
  );
  const ready = shown === path && readyPaths.includes(path);
  // A page that has gone has to get ready again next time.
  const gone = readyPaths.filter((layer) => !layers.includes(layer));
  if (gone.length) setReadyPaths(readyPaths.filter((layer) => layers.includes(layer)));

  useEffect(() => {
    if (ready) onReady();
  }, [ready, onReady]);

  // A different page: cover the old one, and swap once the new one has loaded.
  useEffect(() => {
    if (!active || shown === path) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(path);
    let cancelled = false;
    const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));
    const loaded = loadScreen(path).catch(() => {}); // StyledScreen loads it again if this didn't work
    setDirection(depth(path) < depth(shown) ? -1 : 1);
    setPhase("cover");
    void Promise.all([wait(COVER_MS), Promise.race([loaded, wait(LONGEST_MS)])]).then(() => {
      if (!cancelled) setShown(path);
    });
    return () => {
      cancelled = true;
    };
  }, [active, path, shown]);

  // Swapped: move the panel away once the new page can be seen.
  useEffect(() => {
    if (phase !== "cover" || shown !== path) return;
    const timer = window.setTimeout(() => setPhase("clear"), ready ? 30 : LONGEST_MS);
    return () => window.clearTimeout(timer);
  }, [phase, shown, path, ready]);

  useEffect(() => {
    if (phase !== "clear") return;
    const timer = window.setTimeout(() => setPhase("idle"), CLEAR_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const timing = { "--direction": direction, "--cover": `${COVER_MS}ms`, "--clear": `${CLEAR_MS}ms` } as CSSProperties;

  return (
    <>
      {layers.map((layer) => (
        <Layer
          key={layer}
          path={layer}
          hidden={layer !== shown}
          active={active && layer === shown && layer === path}
          playing={playing && layer === shown}
          onLayerReady={onLayerReady}
          onClose={onClose}
        />
      ))}
      {phase !== "idle" && (
        <div className={styles.wipe} data-phase={phase} style={timing} aria-hidden="true">
          <div className={styles.panel} />
        </div>
      )}
    </>
  );
}
