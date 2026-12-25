import type { Metadata } from "next";
import type { ComponentType } from "react";
import { preload } from "react-dom";
import Home from "@/app/(simple)/page";
import About, { metadata as about } from "@/app/(simple)/about/page";
import Code, { metadata as code } from "@/app/(simple)/code/page";
import Contact, { metadata as contact } from "@/app/(simple)/contact/page";
import { metadata as design } from "@/app/(simple)/design/layout";
import Design from "@/app/(simple)/design/page";
import Resume, { metadata as resume } from "@/app/(simple)/resume/page";
import NotFoundContent from "@/components/NotFoundContent";
import { CasePage } from "@/components/styled/StyledCaseStudy";
import { getAllDesignSlugs } from "@/data/design";
import { STYLED_NOT_FOUND } from "@/data/mode";
import { STYLED_ART, artUrl } from "@/data/styled-art";

/**
 * What src/middleware.ts serves to anyone who has not chosen Simple mode. It's the same Simple page;
 * ModeStage sees this folder's name and opens with the Styled screen showing.
 */

const PAGES: Record<string, { Page: ComponentType; metadata: Metadata }> = {
  about: { Page: About, metadata: about },
  code: { Page: Code, metadata: code },
  design: { Page: Design, metadata: { ...design, title: "Design Portfolio" } },
  resume: { Page: Resume, metadata: resume },
  contact: { Page: Contact, metadata: contact },
  [STYLED_NOT_FOUND]: { Page: NotFoundContent, metadata: { robots: { index: false } } },
};

type Props = { params: { path?: string[] } };

export const dynamicParams = false;

export const generateStaticParams = () => [
  { path: [] },
  ...Object.keys(PAGES).map((name) => ({ path: [name] })),
  ...getAllDesignSlugs().map((slug) => ({ path: ["design", slug] })),
];

export async function generateMetadata({ params: { path = [] } }: Props): Promise<Metadata> {
  const [name, slug] = path;
  if (slug) return (await import(`@/app/(simple)/design/${slug}/layout`)).metadata;
  return PAGES[name]?.metadata ?? {};
}

export default function StyledPage({ params: { path = [] } }: Props) {
  const [name, slug] = path;
  if (slug) return <CasePage slug={slug} />;
  if (name) {
    const { Page } = PAGES[name];
    return <Page />;
  }
  // Start fetching the art straight away instead of waiting for the scripts.
  STYLED_ART.forEach((art) => preload(artUrl(art), { as: "image" }));
  return <Home />;
}
