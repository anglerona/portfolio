"use client";

import dynamic from "next/dynamic";
import StyledFrame, { Shards, type ScreenProps } from "./StyledFrame";
import styles from "./pages.module.css";

// Written out one by one so each case study is only downloaded when it's opened.
const LOADERS = {
  "animusic-ensembles": () => import("@/app/(simple)/design/animusic-ensembles/page"),
  "broadway-store-all": () => import("@/app/(simple)/design/broadway-store-all/page"),
  "catch-my-drift": () => import("@/app/(simple)/design/catch-my-drift/page"),
  "chasepixel": () => import("@/app/(simple)/design/chasepixel/page"),
  "flappy-penguin": () => import("@/app/(simple)/design/flappy-penguin/page"),
  "idekctf": () => import("@/app/(simple)/design/idekctf/page"),
  "miscellaneous": () => import("@/app/(simple)/design/miscellaneous/page"),
  "ottersec": () => import("@/app/(simple)/design/ottersec/page"),
  "pokemon-fan-art": () => import("@/app/(simple)/design/pokemon-fan-art/page"),
  "portfolio": () => import("@/app/(simple)/design/portfolio/page"),
  "rdg": () => import("@/app/(simple)/design/rdg/page"),
  "shiny-octo-potato": () => import("@/app/(simple)/design/shiny-octo-potato/page"),
  "uw-imprint": () => import("@/app/(simple)/design/uw-imprint/page"),
  "veria-labs": () => import("@/app/(simple)/design/veria-labs/page"),
  "wqc": () => import("@/app/(simple)/design/wqc/page"),
};

export type CaseSlug = keyof typeof LOADERS;

export const CASE_SLUGS = Object.keys(LOADERS) as CaseSlug[];

export const loadCase = (slug: string) => LOADERS[slug as CaseSlug]?.();

const PAGES = Object.fromEntries(CASE_SLUGS.map((slug) => [slug, dynamic(LOADERS[slug])]));

/** A design case study's page. The same component draws both modes. */
export function CasePage({ slug }: { slug: string }) {
  const Page = PAGES[slug];
  return Page ? <Page /> : null;
}

export default function StyledCaseStudy(props: ScreenProps) {
  const slug = props.path.split("/")[2];
  return (
    <StyledFrame {...props} name="case" back={{ href: "/design", label: "Design" }}>
      <div className={styles.backdrop}>
        <Shards
          at={[[72, 9, 60, 60, "pale"], [90, 18, 88, 15, "white"], [82, 27, 40, 130, "blue"], [94.5, 47, 52, 95, "pale"], [93, 74, 84, 200, "blue"], [2.2, 38, 64, 40, "white"], [5.6, 58, 40, 110, "blue"], [1.4, 78, 86, 160, "pale"]]}
        />
      </div>
      <CasePage slug={slug} />
    </StyledFrame>
  );
}
