"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { NAV_ITEMS } from "@/data/site";
import { styledFont } from "./font";
import StyledScene from "./StyledScene";
import styles from "./styled.module.css";

const DESCRIPTIONS: Record<string, string> = {
  "/about": "About Angelina",
  "/code": "Work and projects",
  "/design": "Design and illustration",
  "/resume": "View my resume",
  "/contact": "Get in touch",
};

// Word centres and angles from Figma: [x, y, degrees] on the desktop and mobile Menu frames.
const PLACEMENT: Record<string, { wide: number[]; tall: number[]; color: string }> = {
  "/about": { wide: [274.4, 176.1, -14], tall: [139, 20.7, -7], color: "#c9f3ff" },
  "/code": { wide: [327, 281.8, -6], tall: [162, 86.5, -3], color: "#c9f3ff" },
  "/design": { wide: [277.7, 395, -8], tall: [139.9, 149.6, -5], color: "#8fe0ff" },
  "/resume": { wide: [360.8, 501.8, -2], tall: [191, 213.1, -1], color: "#5fd0f8" },
  "/contact": { wide: [295.4, 619.7, 4], tall: [161.6, 281.7, 3], color: "#c9f3ff" },
};

type Props = {
  /** True while this is the screen being used, not just waiting behind the Simple page. */
  active: boolean;
  /** Animate the scene. */
  playing: boolean;
  /** Called once everything is drawn, so it can be revealed all at once. */
  onReady: () => void;
  onClose: () => void;
};

/** Styled mode home: the pause-menu style screen. Shown by src/components/ModeStage.tsx. */
export default function StyledHome({ active, playing, onReady, onClose }: Props) {
  const [selected, setSelected] = useState(0);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);

  // Never keep someone waiting behind the Simple page for long on a slow connection.
  useEffect(() => {
    const timer = window.setTimeout(onReady, 8000);
    return () => window.clearTimeout(timer);
  }, [onReady]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "Escape") return e.repeat ? undefined : onClose();
      // Enter opens the highlighted word, unless it's already meant for a focused link or button.
      if (e.key === "Enter" && !e.repeat && !document.activeElement?.closest("a, button")) {
        e.preventDefault();
        links.current[selected]?.click();
        return;
      }
      const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      // The first press moves into the menu; after that, move from word to word.
      const inMenu = links.current.includes(document.activeElement as HTMLAnchorElement);
      const next = inMenu ? (selected + step + NAV_ITEMS.length) % NAV_ITEMS.length : selected;
      links.current[next]?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, selected, onClose]);

  const current = NAV_ITEMS[selected];

  return (
    <main
      id={active ? "main" : undefined}
      className={`${styles.home} ${styledFont.variable}`}
      {...((active ? {} : { inert: "" }) as object)}
    >
      <h1 className="sr-only">Angelina&apos;s portfolio</h1>
      <StyledScene playing={playing} onReady={onReady} />

      <nav aria-label="Main" className={styles.menu}>
        <ul>
          {NAV_ITEMS.map(({ name, href }, i) => {
            const { wide, tall, color } = PLACEMENT[href];
            const vars = {
              "--wx": wide[0], "--wy": wide[1], "--wr": `${wide[2]}deg`,
              "--tx": tall[0], "--ty": tall[1], "--tr": `${tall[2]}deg`,
              "--idle": color,
            } as CSSProperties;
            return (
              <li key={href}>
                <Link
                  ref={(el) => {
                    links.current[i] = el;
                  }}
                  href={href}
                  className={styles.word}
                  style={vars}
                  data-selected={i === selected ? "" : undefined}
                  // Pointing at a word focuses it too, so Enter and the arrow keys carry on from there.
                  onPointerEnter={(e) => e.currentTarget.focus({ preventScroll: true })}
                  onFocus={() => setSelected(i)}
                >
                  <span className={styles.pink} aria-hidden="true">
                    <Image src="/styled-art/triangle-pink.svg" alt="" fill priority />
                  </span>
                  <span className={styles.white} aria-hidden="true">
                    <Image src="/styled-art/triangle-white.svg" alt="" fill priority />
                  </span>
                  <span className={styles.label}>{name}</span>
                  <span className={styles.red} aria-hidden="true">{name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.hud}>
        <p className={styles.description} aria-hidden="true">{DESCRIPTIONS[current.href]}</p>
        <div className={styles.rule} />
        <p className={styles.command} aria-hidden="true">Command</p>
        <div className={styles.prompts}>
          <Link
            href={current.href}
            aria-label={`Open ${current.name}`}
            aria-keyshortcuts="Enter"
            className={styles.prompt}
          >
            <kbd className={styles.key}>Enter</kbd>
            <span className={styles.badge}>
              <Image src="/styled-art/icon-confirm.svg" alt="" width={22} height={22} priority />
            </span>
            Open
          </Link>
          {/* Closing the menu goes back to Simple mode. */}
          <a
            href="/?mode=simple"
            aria-label="Close menu and go to the Simple site"
            aria-keyshortcuts="Escape"
            className={styles.prompt}
            onClick={(e) => {
              e.preventDefault();
              onClose();
            }}
          >
            <kbd className={styles.key}>Esc</kbd>
            <span className={styles.badge}>
              <Image src="/styled-art/icon-close.svg" alt="" width={22} height={22} priority />
            </span>
            Close
          </a>
        </div>
      </div>
    </main>
  );
}
