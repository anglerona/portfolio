"use client";

import dynamic from "next/dynamic";
import { preloadArt } from "@/data/styled-art";
import type { ScreenProps } from "./StyledFrame";

const loaders = {
  home: () => import("./StyledHome"),
  about: () => import("./StyledAbout"),
  code: () => import("./StyledCode"),
  design: () => import("./StyledDesign"),
  resume: () => import("./StyledResume"),
  contact: () => import("./StyledContact"),
  caseStudy: () => import("./StyledCaseStudy"),
  notFound: () => import("./StyledNotFound"),
};

const Home = dynamic(loaders.home);
const CaseStudy = dynamic(loaders.caseStudy);
const PAGES = {
  about: dynamic(loaders.about),
  code: dynamic(loaders.code),
  design: dynamic(loaders.design),
  resume: dynamic(loaders.resume),
  contact: dynamic(loaders.contact),
  notFound: dynamic(loaders.notFound),
};

/** The address ModeStage uses for a page that doesn't exist. */
export const NOT_FOUND = "/notFound";

const sectionOf = (path: string) => path.split("/")[1] as keyof typeof PAGES;

/** Downloads everything a Styled page needs, so it can be shown straight away. */
export async function loadScreen(path: string) {
  if (path === "/") return void (await Promise.all([loaders.home(), preloadArt()]));
  if (path.startsWith("/design/")) {
    const { loadCase } = await loaders.caseStudy();
    return void (await loadCase(path.split("/")[2]));
  }
  await loaders[sectionOf(path)]?.();
}

/** Downloads just the home screen's code, which is small, and none of its pictures. */
export const loadHomeCode = () => loaders.home();

type Props = ScreenProps & {
  /** Animate the home scene. */
  playing: boolean;
  onClose: () => void;
};

/** The Styled version of whichever page is open. */
export default function StyledScreen({ playing, onClose, ...props }: Props) {
  const { path, active, onReady } = props;
  if (path === "/") return <Home active={active} playing={playing} onReady={onReady} onClose={onClose} />;
  if (path.startsWith("/design/")) return <CaseStudy key={path} {...props} />;
  const Page = PAGES[sectionOf(path)];
  return Page ? <Page key={path} {...props} /> : null;
}
