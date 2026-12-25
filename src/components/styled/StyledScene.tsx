"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createScene, type Scene } from "./scene";
import styles from "./styled.module.css";

/**
 * Full-screen character scene. Calls `onReady` once she's drawn, so the page can appear all at once.
 * Falls back to a still picture where WebGL isn't available.
 */
export default function StyledScene({ playing, onReady }: { playing: boolean; onReady: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const ready = useRef(onReady);
  const wanted = useRef(playing);
  const update = useRef<() => void>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const abort = new AbortController();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scene: Scene | undefined;

    // She holds still for visitors whose device asks for less motion.
    const play = () => scene?.setPlaying(wanted.current && !reduced.matches);
    update.current = play;
    const onLost = () => {
      scene?.setPlaying(false);
      setFailed(true);
    };
    reduced.addEventListener("change", play);
    el.addEventListener("webglcontextlost", onLost);

    createScene(el, abort.signal)
      .then(async (created) => {
        await document.fonts.ready;
        if (abort.signal.aborted) return created.destroy();
        scene = created;
        play();
        // Two frames, so the first picture is really on screen.
        requestAnimationFrame(() => requestAnimationFrame(() => ready.current()));
      })
      .catch((error) => {
        if (abort.signal.aborted) return;
        console.error("Styled scene could not start:", error);
        setFailed(true);
      });

    return () => {
      abort.abort();
      reduced.removeEventListener("change", play);
      el.removeEventListener("webglcontextlost", onLost);
      scene?.destroy();
    };
  }, []);

  // No need to keep drawing while she's out of sight.
  useEffect(() => {
    wanted.current = playing;
    update.current?.();
  }, [playing]);

  return (
    <div className={styles.scene} aria-hidden="true">
      {failed ? (
        <Image
          src="/styled-art/figure-still.webp"
          alt=""
          width={872}
          height={981}
          unoptimized
          priority
          onLoad={() => ready.current()}
          className={styles.still}
        />
      ) : (
        <canvas ref={canvas} className={styles.canvas} />
      )}
    </div>
  );
}
