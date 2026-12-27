"use client";

import Image from "next/image";
import { useId, useState, type ReactNode } from "react";
import { CODE_PROJECTS, EXPERIENCE } from "@/data/code";
import Arrow from "./Arrow";
import StyledFrame, { GlassTitle, Shards, type ScreenProps } from "./StyledFrame";
import styles from "./pages.module.css";
import { scrollerOf, useWheel } from "./useWheel";

/** One entry per company: terms at the same place are joined, with their dates listed oldest first. */
const JOBS = EXPERIENCE.reduce<{ company: string; role: string; dates: string[]; highlights: string[]; technologies: string[] }[]>(
  (jobs, { company, role, dates, highlights = [], technologies = [] }) => {
    const last = jobs[jobs.length - 1];
    if (last?.company === company) last.dates.unshift(dates);
    else jobs.push({ company, role, dates: [dates], highlights, technologies });
    return jobs;
  },
  [],
);

const VIEWS = ["Experience", "Projects"] as const;

type Card = { title: string; note?: string; meta?: ReactNode; body: ReactNode; image?: { src: string; alt: string } };

const JOB_CARDS: Card[] = JOBS.map(({ company, role, dates, highlights, technologies }) => ({
  title: company,
  meta: (
    <>
      <span className={styles.role}>{role}</span>
      <span className={styles.dates} data-many={dates.length > 1 ? "" : undefined}>
        {dates.map((d, n) => (
          <span key={d}>
            {d}
            {n < dates.length - 1 && <span className={styles.comma}>, </span>}
          </span>
        ))}
      </span>
    </>
  ),
  body: (
    <>
      <ul>
        {highlights.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <p className={styles.tech}>{technologies.join(" · ")}</p>
    </>
  ),
}));

const PROJECT_CARDS: Card[] = CODE_PROJECTS.map(({ name, note, description, technologies, github, liveSite, image }) => ({
  title: name,
  note,
  image,
  body: (
    <>
      {image && (
        <Image src={image.src} alt={image.alt} width={1200} height={750} sizes="90vw" className={styles.shotInside} />
      )}
      <p className={styles.blurb}>{description}</p>
      {technologies && <p className={styles.tech}>{technologies.join(" · ")}</p>}
      {(github || liveSite) && (
        <div className={styles.buttons}>
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className={styles.button}>
              GitHub
              <Arrow to="out" />
              <span className="sr-only"> for {name} (opens in a new tab)</span>
            </a>
          )}
          {liveSite && (
            <a href={liveSite} target="_blank" rel="noopener noreferrer" className={styles.button} data-kind="outline">
              Live site
              <Arrow to="out" />
              <span className="sr-only"> for {name} (opens in a new tab)</span>
            </a>
          )}
        </div>
      )}
    </>
  ),
}));

/** The cards on a wheel. On phones it's an ordinary list where tapping a card opens it. */
function Wheel({ cards }: { cards: Card[] }) {
  // `at` is -1 when a phone visitor has closed them all.
  const { at, setAt, wheel, isPinned, turnTo } = useWheel(cards.length);
  const id = useId();

  return (
    <div className={styles.track} style={{ ["--steps" as string]: cards.length - 1 }}>
      <div ref={wheel} className={styles.wheel} data-pictures={cards.some(({ image }) => image) ? "" : undefined}>
        <ul className={styles.pieces} style={{ ["--at" as string]: Math.max(0, at) }}>
          {cards.map(({ title, note, meta, body }, i) => {
            const isOpen = at === i;
            const panel = `${id}${i}`;
            return (
              <li
                key={title}
                className={styles.job}
                data-open={isOpen ? "" : undefined}
                data-on={isOpen ? "" : undefined}
                style={{ ["--i" as string]: i, ["--away" as string]: Math.abs(i - Math.max(0, at)) }}
              >
                <h2>
                  <button
                    type="button"
                    data-head=""
                    className={styles.jobHead}
                    aria-expanded={isOpen}
                    aria-controls={panel}
                    onClick={() => (isPinned() ? turnTo(i) : setAt(isOpen ? -1 : i))}
                    onFocus={(e) => {
                      // Reached with the Tab key: bring it round.
                      if (isPinned() && e.currentTarget.matches(":focus-visible")) turnTo(i);
                    }}
                  >
                    <strong>
                      {title}
                      {note && <small> ({note})</small>}
                    </strong>
                    {meta}
                    <span className={styles.sign} aria-hidden="true" />
                  </button>
                </h2>
                <div id={panel} className={styles.jobMore} {...((isOpen ? {} : { inert: "" }) as object)}>
                  <div>{body}</div>
                </div>
              </li>
            );
          })}
        </ul>
        {cards.map(
          ({ title, image }, i) =>
            image && (
              <div key={title} className={styles.shot} data-on={at === i ? "" : undefined}>
                <Image src={image.src} alt={image.alt} width={1200} height={750} sizes="40vw" />
              </div>
            ),
        )}
      </div>
    </div>
  );
}

export default function StyledCode(props: ScreenProps) {
  const [view, setView] = useState<(typeof VIEWS)[number]>("Experience");

  return (
    <StyledFrame {...props} name="code" back={{ href: "/", label: "Menu" }}>
      <div className={styles.backdrop}>
        <Shards
          at={[[78, 75, 80, 0, "pale"], [88.5, 81, 44, 0, "white"], [73.5, 90, 52, 100, "blue"], [17.2, 38.5, 34, 0, "white"], [10.2, 41, 56, 0, "pale"]]}
        />
        <GlassTitle>Code</GlassTitle>
      </div>
      <div role="group" aria-label="Show" className={styles.tabs}>
        {VIEWS.map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={v === view}
            data-on={v === view ? "" : undefined}
            onClick={(e) => {
              if (v !== view) scrollerOf(e.currentTarget)?.scrollTo({ top: 0, behavior: "instant" });
              setView(v);
            }}
            className={styles.tab}
          >
            {v}
          </button>
        ))}
      </div>
      <Wheel key={view} cards={view === "Experience" ? JOB_CARDS : PROJECT_CARDS} />
    </StyledFrame>
  );
}
