"use client";

import { useEffect, useRef, useState } from "react";
import { TRACKS } from "@/data/music";
import styles from "./music-button.module.css";

const VOLUME = 0.4;

/** Every song once, in a random order that doesn't start with the one that just played. */
function shuffled(last?: string) {
  const order = [...TRACKS];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (order.length > 1 && order[0] === last) order.push(order.shift()!);
  return order;
}

/**
 * Plays the songs in a random order until it's pressed again. Silent to begin with: nothing is even
 * downloaded before the first press. Leaving Styled mode removes the button, which stops the music.
 */
export default function MusicButton() {
  const [on, setOn] = useState(false);
  const audio = useRef<HTMLAudioElement>();
  const stop = useRef<() => void>();

  useEffect(() => () => stop.current?.(), []);

  const start = () => {
    const player = new Audio();
    player.volume = VOLUME;
    let queue: string[] = [];
    let current: string | undefined;
    let failures = 0;

    const next = () => {
      if (queue.length === 0) queue = shuffled(current);
      current = queue.shift()!;
      player.src = current;
      play();
    };
    // Refused by the browser, or paused again before it began. A song that won't load is handled below.
    const play = () => void player.play().catch((e: Error) => e.name === "NotAllowedError" && setOn(false));

    const events = new AbortController();
    const listen = (type: string, run: () => void) => player.addEventListener(type, run, { signal: events.signal });
    listen("ended", next);
    listen("playing", () => (failures = 0));
    // Skip a song that won't load, but give up once none of them do.
    listen("error", () => (++failures < TRACKS.length ? next() : setOn(false)));
    // Keep the button right when the music is paused or resumed from a keyboard or lock screen.
    listen("play", () => setOn(true));
    listen("pause", () => !player.ended && setOn(false));

    audio.current = player;
    stop.current = () => {
      events.abort();
      player.pause();
      player.removeAttribute("src");
      player.load();
    };
    next();
  };

  const toggle = () => {
    const player = audio.current;
    setOn(!on);
    if (on) player?.pause();
    else if (!player || player.error) {
      stop.current?.();
      start();
    } else void player.play().catch(() => setOn(false));
  };

  return (
    <button
      type="button"
      className={styles.button}
      aria-label="Music"
      aria-pressed={on}
      title={on ? "Turn music off" : "Turn music on"}
      onClick={toggle}
    >
      {on ? (
        <span className={styles.bars} aria-hidden="true"><i /><i /><i /><i /></span>
      ) : (
        // A crossed-out note. The mask leaves a thin gap on each side of the line.
        <svg className={styles.note} viewBox="0 0 16 16" fill="currentColor" stroke="currentColor" aria-hidden="true">
          <mask id="music-off">
            <path d="M0 0h16v16H0z" fill="#fff" stroke="none" />
            <path d="M1.2 1.2 14.8 14.8" stroke="#000" strokeWidth="4.4" />
          </mask>
          <path d="M5 2.6 14.5.5v10.2a2.6 2.3 0 1 1-1.9-2.2V4.6L6.9 5.9v6.9A2.6 2.3 0 1 1 5 10.6Z" stroke="none" mask="url(#music-off)" />
          <path d="M1.2 1.2 14.8 14.8" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      )}
    </button>
  );
}
