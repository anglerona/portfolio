import type { Metadata } from "next";
import DuckAvatar from "@/components/DuckAvatar";
import ExternalLink from "@/components/ExternalLink";
import { ABOUT, EMAIL, LINKS } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Angelina: software engineering student at the University of Waterloo and freelance designer.",
};

export default function About() {
  return (
    <main
      id="main"
      className="site-container flex flex-col gap-14 pb-24 pt-12 md:flex-row md:items-start md:justify-between md:gap-10 md:pt-[100px]"
    >
      <div>
        <h1 className="page-title">About</h1>

        <div className="mt-14 max-w-[640px] space-y-5 text-lg leading-7 text-ink">
          {ABOUT.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <ul className="mt-10 flex flex-wrap gap-6">
          <li>
            <a href="/resume" className="text-link">
              Resume
            </a>
          </li>
          <li>
            <a href={`mailto:${EMAIL}`} className="text-link">
              Email
            </a>
          </li>
          <li>
            <ExternalLink href={LINKS.linkedin} className="text-link">
              LinkedIn
            </ExternalLink>
          </li>
        </ul>
      </div>
      <DuckAvatar className="hidden md:block md:mt-14 md:w-[300px] lg:w-[400px]" />
    </main>
  );
}
