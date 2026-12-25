"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { DESIGN_PROJECTS, DESIGN_TAGS, formatUpdated, type DesignProject, type DesignTag } from "@/data/design";
import StyledFrame, { Shards, SlashTitle, type ScreenProps } from "./StyledFrame";
import styles from "./pages.module.css";
import { scrollerOf } from "./useWheel";

// React warns about useLayoutEffect on the server, where there's nothing to measure.
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Phones: stacks cards of different heights snugly. The grid's rows are 1px tall and each card spans as many as
 * it needs, so the browser puts it in whichever column is shortest. The order stays newest first.
 */
function usePackedCards(shown: DesignProject[]) {
  const list = useRef<HTMLUListElement>(null);

  useBrowserLayoutEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const items = Array.from(ul.children) as HTMLElement[];
    const pack = () => {
      const heights = items.map((item) => item.offsetHeight + 1); // not the on-screen height, which useRoll shrinks
      if (!heights.every(Boolean)) return;
      items.forEach((item, i) => (item.style.gridRowEnd = `span ${heights[i]}`));
      ul.dataset.packed = "";
    };
    pack();
    const resized = new ResizeObserver(pack);
    items.forEach((item) => resized.observe(item));
    return () => resized.disconnect();
  }, [shown]);

  return list;
}

/**
 * Rolls the page like a drum: whatever is halfway down the screen sticks out furthest, and things curve
 * away to the right towards the top and bottom. Works on everything marked `data-roll`, by setting how
 * far round it is (--turn: 0 in the middle, about 1 at the edges). The CSS does the moving.
 */
function useRoll(shown: DesignProject[]) {
  const top = useRef<HTMLDivElement>(null);

  useBrowserLayoutEffect(() => {
    const scroller = scrollerOf(top.current);
    if (!scroller) return;
    const items = Array.from(scroller.querySelectorAll<HTMLElement>("[data-roll]"));
    const roll = () => {
      const half = scroller.clientHeight / 2;
      if (!half) return;
      const middles = items.map((item) => item.offsetTop + item.offsetHeight / 2);
      items.forEach((item, i) => {
        const away = Math.max(-1.3, Math.min(1.3, (middles[i] - scroller.scrollTop - half) / half));
        item.style.setProperty("--turn", ((1 - Math.cos(1.2 * away)) / 0.638).toFixed(4));
      });
    };
    roll();
    const resized = new ResizeObserver(roll);
    [scroller, ...items].forEach((el) => resized.observe(el));
    scroller.addEventListener("scroll", roll, { passive: true });
    return () => {
      resized.disconnect();
      scroller.removeEventListener("scroll", roll);
    };
  }, [shown]);

  return top;
}

export default function StyledDesign(props: ScreenProps) {
  const [filter, setFilter] = useState<DesignTag | "All">("All");
  const projects = useMemo(
    () => (filter === "All" ? DESIGN_PROJECTS : DESIGN_PROJECTS.filter((p) => p.tags.includes(filter))),
    [filter],
  );
  const list = usePackedCards(projects);
  const top = useRoll(projects);

  return (
    <StyledFrame {...props} name="design" back={{ href: "/", label: "Menu" }}>
      <div className={styles.backdrop}>
        <Shards
          at={[[62, 17, 84, 10, "pale"], [71, 27, 46, 70, "white"], [57, 33, 40, 140, "blue"], [95, 38, 96, 20, "white"], [91.5, 58, 50, 95, "pale"], [96, 80, 70, 200, "blue"], [0.8, 52, 58, 40, "pale"], [1.6, 84, 78, 160, "white"], [47, 93, 60, 15, "pale"]]}
        />
      </div>
      <div ref={top} data-roll="">
        <SlashTitle>Design</SlashTitle>
      </div>
      <div role="group" aria-label="Filter projects by type" data-roll="" className={styles.filters}>
        {(["All", ...DESIGN_TAGS] as const).map((tag) => (
          <button
            key={tag}
            type="button"
            aria-pressed={filter === tag}
            onClick={() => setFilter(tag)}
            className={styles.chip}
          >
            {tag}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        Showing {projects.length} {projects.length === 1 ? "project" : "projects"}
        {filter === "All" ? "" : ` tagged ${filter}`}
      </p>
      <ul ref={list} className={styles.cards}>
        {projects.map((project, i) => (
          <li key={project.slug} data-roll="" style={{ ["--ratio" as string]: project.imageWidth / project.imageHeight }}>
            <Link href={`/design/${project.slug}`} className={styles.card}>
              <span className={styles.cover}>
                <Image
                  src={project.imageUrl}
                  alt={project.coverAlt ?? ""}
                  width={project.imageWidth}
                  height={project.imageHeight}
                  sizes="(min-width: 900px) 36vw, 48vw"
                  priority={props.active && i < 3}
                />
              </span>
              <h2>{project.name}</h2>
              <p>{project.tags.join(" · ")}</p>
              <p>
                Updated <time dateTime={project.updatedAt}>{formatUpdated(project.updatedAt)}</time>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </StyledFrame>
  );
}
