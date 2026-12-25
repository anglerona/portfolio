"use client";

import { EMAIL, LINKS } from "@/data/site";
import { useCopyEmail } from "@/components/useCopyEmail";
import Arrow from "./Arrow";
import StyledFrame, { GlassTitle, Shards, type ScreenProps } from "./StyledFrame";
import { useHighlight } from "./useHighlight";
import styles from "./pages.module.css";

const PLACES = [
  { name: "GitHub", shown: "github.com/anglerona", href: LINKS.github },
  { name: "LinkedIn", shown: "linkedin.com/in/anglerona", href: LINKS.linkedin },
  { name: "Instagram", shown: "@alonatanuki", href: LINKS.instagram },
];

export default function StyledContact(props: ScreenProps) {
  const { copied, copy } = useCopyEmail();
  const { isLit, follow } = useHighlight("Email");

  return (
    <StyledFrame {...props} name="contact" back={{ href: "/", label: "Menu" }}>
      <div className={styles.cornerEdge} aria-hidden="true" />
      <div className={styles.corner} aria-hidden="true" />
      <Shards
        at={[[15.7, 12, 72, 0, "pale"], [7.8, 16, 34, 0, "white"], [92.3, 19.5, 70, 0, "pale"], [93, 48, 56, 100, "blue"]]}
      />
      <GlassTitle>Contact</GlassTitle>
      <ul className={styles.bars}>
        <li className={styles.bar} data-on={isLit("Email") ? "" : undefined} {...follow("Email")}>
          <a href={`mailto:${EMAIL}`} className={styles.barMain}>
            <strong>Email</strong>
            <span>{EMAIL}</span>
          </a>
          <button type="button" onClick={copy} className={styles.barAction}>
            {copied ? "Copied!" : "Copy"}
            <span className="sr-only"> email address</span>
          </button>
        </li>
        {PLACES.map(({ name, shown, href }) => (
          <li key={name} className={styles.bar} data-on={isLit(name) ? "" : undefined} {...follow(name)}>
            <a href={href} target="_blank" rel="noopener noreferrer" className={styles.barMain}>
              <strong>{name}</strong>
              <span>{shown}</span>
              <em className={styles.barAction}>
                Open
                <Arrow to="out" />
              </em>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      <p role="status" className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </p>
    </StyledFrame>
  );
}
