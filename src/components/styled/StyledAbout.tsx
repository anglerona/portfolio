"use client";

import Link from "next/link";
import { ABOUT, EMAIL, LINKS } from "@/data/site";
import StyledFrame, { GlassTitle, Shards, type ScreenProps } from "./StyledFrame";
import { useHighlight } from "./useHighlight";
import styles from "./pages.module.css";

export default function StyledAbout(props: ScreenProps) {
  const { isLit, follow } = useHighlight("resume");

  return (
    <StyledFrame {...props} name="about" back={{ href: "/", label: "Menu" }}>
      <div className={styles.cornerEdge} aria-hidden="true" />
      <div className={styles.corner} aria-hidden="true" />
      <Shards
        at={[[89.5, 25, 74, 0, "pale"], [90, 59, 50, 100, "blue"], [94, 46, 46, 20, "white"], [15.7, 11, 62, 0, "pale"], [11, 21.5, 26, 0, "white"]]}
      />
      <GlassTitle>About</GlassTitle>
      <div className={styles.aboutText}>
        {ABOUT.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <ul className={styles.tabs}>
        <li {...follow("resume")}>
          <Link href="/resume" className={styles.tab} data-on={isLit("resume") ? "" : undefined}>
            Resume
          </Link>
        </li>
        <li {...follow("email")}>
          <a href={`mailto:${EMAIL}`} className={styles.tab} data-on={isLit("email") ? "" : undefined}>
            Email
          </a>
        </li>
        <li {...follow("linkedin")}>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.tab}
            data-on={isLit("linkedin") ? "" : undefined}
          >
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </StyledFrame>
  );
}
