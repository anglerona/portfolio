"use client";

import type { MouseEvent, Ref } from "react";
import MusicButton from "@/components/styled/MusicButton";
import type { Mode } from "@/data/mode";
import { TRACKS } from "@/data/music";
import styles from "./mode-toggle.module.css";

type Props = {
  mode: Mode;
  /** Colours to suit whatever is behind the switch. */
  look: Mode;
  /** True while the page isn't scrolling normally, so has no space of its own for a scrollbar. */
  pinned: boolean;
  /** True while Styled has been picked but is still loading. */
  waiting: boolean;
  /** Without this, the two halves are ordinary links. */
  onChoose?: (next: Mode) => void;
  /** Someone looks likely to pick Styled. */
  onIntent: () => void;
  simpleRef?: Ref<HTMLAnchorElement>;
};

/**
 * Simple | Styled switch, pinned to the same spot in both modes. The two halves are links to
 * each mode's home page (src/middleware.ts handles ?mode=…), so they also work before the page's
 * scripts load.
 */
export default function ModeToggle({ mode, look, pinned, waiting, onChoose, onIntent, simpleRef }: Props) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>, next: Mode) => {
    if (!onChoose || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onChoose(next);
  };

  const options = [
    { value: "simple" as const, label: "Simple", href: "/?mode=simple" },
    { value: "styled" as const, label: "Styled", href: "/?mode=styled" },
  ];

  return (
    <div className={styles.bar} data-pinned={pinned ? "" : undefined}>
      <div className="site-container flex h-[72px] items-center justify-end">
        <div
          role="group"
          aria-label="Site style"
          className={styles.toggle}
          data-on={mode}
          data-look={look}
          data-waiting={waiting ? "" : undefined}
          onPointerEnter={onIntent}
          onPointerDown={onIntent}
        >
          <span className={styles.thumb} aria-hidden="true" />
          {options.map(({ value, label, href }) => (
            <a
              key={value}
              ref={value === "simple" ? simpleRef : undefined}
              href={href}
              onClick={(e) => onClick(e, value)}
              onFocus={value === "styled" ? onIntent : undefined}
              aria-current={value === mode ? "true" : undefined}
              data-active={value === mode ? "" : undefined}
              className={styles.option}
            >
              {label}
            </a>
          ))}
        </div>
        {mode === "styled" && look === "styled" && TRACKS.length > 0 && <MusicButton />}
      </div>
    </div>
  );
}
