import type { CSSProperties } from "react";
import Link from "next/link";
import Arrow from "./Arrow";
import StyledFrame, { Shards, type ScreenProps } from "./StyledFrame";
import styles from "./pages.module.css";

/** The broken glass: the same pieces on wide and tall screens, as % of the page. */
const PIECES = {
  wide: [
    "59.2% 62.1%, 52.3% 48.9%, 60.4% -7.4%, 71.3% -7.7%",
    "59.7% 62.3%, 73.2% -6.8%, 95.6% 43%",
    "59.6% 66%, 95.1% 44.5%, 86.6% 106.8%, 51.2% 107.9%",
    "57.8% 65.6%, 48.3% 106.9%, 8.3% 105%, 16.2% 63.7%, 51.2% 51.9%",
  ],
  tall: [
    "59.6% 68.2%, 41.4% 57.4%, 63.1% 44.1%, 102.8% 39.2%",
    "59.3% 68.7%, 106.7% 41.1%, 103.8% 79.3%",
    "57.7% 70.1%, 103.4% 79.6%, 104.3% 103.3%, 52.3% 103.7%",
    "56.1% 69.7%, 47.6% 103.1%, -7.1% 102.4%, -5.4% 73.9%, 39.4% 58.4%",
  ],
};

/** Where a piece is in its drifting, so they don't all move as one. */
const cut = (points: string, i: number) =>
  ({ clipPath: `polygon(${points})`, "--delay": `${i * -5}s` }) as CSSProperties;

export default function StyledNotFound(props: ScreenProps) {
  return (
    <StyledFrame {...props} name="notFound">
      <Shards
        at={[[41.2, 30.5, 70, 0, "pale"], [48.4, 41.6, 34, 0, "white"], [96, 52, 58, 100, "blue"], [95.7, 18.5, 64, 0, "pale"], [4.7, 61, 38, 0, "white"]]}
      />
      {(["wide", "tall"] as const).map((shape) => (
        <div key={shape} data-shape={shape} className={styles.pieceSet} aria-hidden="true">
          {PIECES[shape].map((points, i) => (
            <i key={points} style={cut(points, i)} />
          ))}
          <span className={styles.title}>404</span>
          {PIECES[shape].map((points, i) => (
            <b key={points} style={cut(points, i)}>
              <span className={styles.still}>
                <span className={styles.title}>404</span>
              </span>
            </b>
          ))}
        </div>
      ))}
      <div className={styles.lost}>
        <h1>Page not found</h1>
        <p>That page doesn&apos;t exist or has moved.</p>
        <Link href="/" className={styles.home}>
          <Arrow to="left" />
          Back home
        </Link>
      </div>
    </StyledFrame>
  );
}
