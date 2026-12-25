"use client";

import Link from "next/link";
import { Children, isValidElement, type ReactNode } from "react";
import Arrow from "@/components/styled/Arrow";
import { SlashTitle } from "@/components/styled/StyledFrame";
import { useIsStyled } from "@/components/styled/StyledContext";
import styled from "@/components/styled/pages.module.css";
import { formatUpdated, getDesignProject, getNextDesignProject } from "@/data/design";
import FadeInSection from "./FadeInSection";

/**
 * Which part of the page this is, from the `place` label on the component. Comparing components directly
 * goes wrong when the dev server swaps in an edited copy of this file.
 */
const placeOf = (part: ReactNode) =>
  isValidElement(part) ? (part.type as { place?: "back" | "next" }).place : undefined;

/**
 * Wraps a whole case study. In Styled mode the header (the FadeInSection) sits on the water, and the
 * sections go in one white panel, and the next project goes below it.
 */
export function CaseStudyMain({ children }: { children: ReactNode }) {
  if (!useIsStyled()) {
    return (
      <main id="main" className="case-study mx-auto w-full max-w-[1104px] px-5 pb-24 pt-10 md:px-10 md:pt-12">
        {children}
      </main>
    );
  }

  const parts = Children.toArray(children);
  const header = parts.filter((part) => isValidElement(part) && part.type === FadeInSection);
  const back = parts.filter((part) => placeOf(part) === "back");
  const next = parts.filter((part) => placeOf(part) === "next");
  const sections = parts.filter((part) => ![...header, ...back, ...next].includes(part));

  return (
    <>
      <header className={styled.caseHeader}>{header}</header>
      <div className={styled.panel}>{sections}</div>
      {next}
    </>
  );
}

export function CaseStudyTitle({ children }: { children: ReactNode }) {
  return useIsStyled() ? <SlashTitle>{children}</SlashTitle> : <h1 className="page-title">{children}</h1>;
}

/** "← Design" link at the top of a case study. */
export function CaseStudyBack() {
  return (
    <Link href="/design" className="text-sm font-medium text-brand underline-offset-4 hover:underline">
      <span aria-hidden="true">← </span>Design
      <span className="sr-only"> projects</span>
    </Link>
  );
}

CaseStudyBack.place = "back";

/** Tag line under a case-study title, with the "Updated Nov 2026" line below it. */
export function CaseStudyTags({ slug }: { slug: string }) {
  const isStyled = useIsStyled();
  const project = getDesignProject(slug);
  if (!project) return null;
  const updated = formatUpdated(project.updatedAt);
  return (
    <div className={isStyled ? styled.caseTags : "meta mt-6"}>
      <p>{project.tags.join(" · ")}</p>
      {updated && (
        <p>
          Updated <time dateTime={project.updatedAt}>{updated}</time>
        </p>
      )}
    </div>
  );
}

/**
 * Footer of a case study: "← Design" on the left, and on the right the
 * "Next project" label sitting above the link to it.
 */
export function CaseStudyNext({ slug }: { slug: string }) {
  const isStyled = useIsStyled();
  const next = getNextDesignProject(slug);
  const hasNext = next && next.slug !== slug;

  if (isStyled) {
    if (!hasNext) return null;
    return (
      <nav aria-label="Case study" className={styled.next}>
        <p>Next project</p>
        <Link href={`/design/${next.slug}`}>
          {next.name}&nbsp;<Arrow to="right" />
        </Link>
      </nav>
    );
  }

  return (
    <nav
      aria-label="Case study"
      className="mt-16 flex flex-col gap-8 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between"
    >
      <CaseStudyBack />
      {hasNext && (
        <div className="sm:text-right">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">Next project</p>
          <Link
            href={`/design/${next.slug}`}
            className="section-heading mt-2 inline-block underline-offset-4 hover:underline"
          >
            {next.name} <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </nav>
  );
}
CaseStudyNext.place = "next";
