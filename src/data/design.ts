/** Project labels, in the order their filter chips appear on the Design page (after "All"). */
export const DESIGN_TAGS = ["UI/UX", "Social Media", "Merch", "Web Assets", "Game Assets", "Branding", "Editorial"] as const;

export type DesignTag = (typeof DESIGN_TAGS)[number];

export interface DesignProject {
  name: string;
  description: string;
  imageUrl: string;
  /** Cover size in px, so the grid can reserve the right shape before it loads. */
  imageWidth: number;
  imageHeight: number;
  coverAlt?: string;
  slug: string;
  tags: DesignTag[];
  /** yyyy-mm-dd; the grid and "Next project" links go newest first. */
  updatedAt: string;
  /**
   * Keep the project's page and data, but leave it off the Design page and out
   * of "Next project" links. Delete this line to bring the project back.
   */
  hidden?: boolean;
}

const PROJECTS: DesignProject[] = [
  {
    name: "Waterloo Quant Club",
    description: "Branding, UI/UX, and social media design for the Waterloo Quant Club, including a full visual rebrand.",
    imageUrl: "/design/wqc/wqc.png",
    imageWidth: 4800,
    imageHeight: 2436,
    slug: "wqc",
    tags: ["Branding", "UI/UX", "Social Media", "Merch"],
    updatedAt: "2026-11-06",
  },
  {
    name: "Personal Portfolio",
    description: "Designed the layouts and UI components for a personal portfolio website.",
    imageUrl: "/design/portfolio/portfolio.webp",
    imageWidth: 1923,
    imageHeight: 1099,
    slug: "portfolio",
    tags: ["UI/UX", "Branding"],
    updatedAt: "2024-10-04",
  },
  {
    name: "idekCTF",
    description: "Created a collection of SVG assets, merch, and illustrations for a cybersecurity competition group.",
    imageUrl: "/design/idekctf/2025shirt.webp",
    imageWidth: 2043,
    imageHeight: 1685,
    slug: "idekctf",
    tags: ["Merch", "Web Assets", "UI/UX"],
    updatedAt: "2025-07-31",
  },
  {
    name: "Chasepixel",
    description: "Created a collection of SVG character assets for a web design startup.",
    imageUrl: "/design/chasepixel/chasepixel.webp",
    imageWidth: 2560,
    imageHeight: 1589,
    slug: "chasepixel",
    tags: ["Web Assets"],
    updatedAt: "2024-04-14",
  },
  {
    name: "Animusic Ensembles",
    description: "Illustrated event posters and merch.",
    imageUrl: "/design/animusic-ensembles/anicafe-final-poster.webp",
    imageWidth: 2560,
    imageHeight: 1810,
    slug: "animusic-ensembles",
    tags: ["Social Media", "Merch"],
    updatedAt: "2026-11-06",
  },
  {
    name: "Shiny Octo Potato",
    description: "Illustrated assets for a Suika Game clone.",
    imageUrl: "/design/shiny-octo-potato/shinyocto.webp",
    imageWidth: 2560,
    imageHeight: 2560,
    slug: "shiny-octo-potato",
    tags: ["Game Assets"],
    updatedAt: "2024-01-19",
  },
  {
    name: "Flappy Penguin",
    description: "Created assets for a Flappy Bird clone.",
    imageUrl: "/design/flappy-penguin/fp.webp",
    imageWidth: 2560,
    imageHeight: 1676,
    slug: "flappy-penguin",
    hidden: true,
    tags: ["Game Assets"],
    updatedAt: "2024-11-08",
  },
  {
    name: "Veria Labs",
    description: "Commissioned to create flower themed assets for landing page and promo materials",
    imageUrl: "/design/veria-labs/veria-banner-sunset.webp",
    imageWidth: 2560,
    imageHeight: 1440,
    slug: "veria-labs",
    tags: ["Web Assets"],
    updatedAt: "2025-01-04",
  },
  {
    name: "OtterSec",
    description: "Commissioned to create a souvenir pin design",
    imageUrl: "/design/ottersec/ottersec-final-pin.png",
    imageWidth: 2619,
    imageHeight: 2681,
    slug: "ottersec",
    hidden: true,
    tags: ["Merch"],
    updatedAt: "2025-08-15",
  },
  {
    name: "RDG Properties",
    description: "Brand identity refresh for RDG Properties Inc spanning logos, business cards, and real estate signage.",
    imageUrl: "/design/rdg/rdg-cover.png",
    imageWidth: 3000,
    imageHeight: 1715,
    slug: "rdg",
    tags: ["Branding"],
    updatedAt: "2026-02-02",
  },
  {
    name: "Broadway Store-All",
    description: "Developed a refreshed brand identity for Broadway Store-All with a custom logo system designed for visibility and scalability.",
    imageUrl: "/design/broadway-store-all/bsa.png",
    imageWidth: 3648,
    imageHeight: 2556,
    slug: "broadway-store-all",
    tags: ["Branding"],
    updatedAt: "2025-05-02",
  },
  {
    name: "Catch My Drift",
    description: "UI assets, character sprites, and screen mockups for a beach-themed dating game, from the logo and buttons to cutscenes and gameplay.",
    imageUrl: "/design/catch-my-drift/catch-my-drift-cover.webp",
    imageWidth: 630,
    imageHeight: 500,
    coverAlt: "Catch My Drift cover: the heart-shaped logo next to a pink-haired character on the beach",
    slug: "catch-my-drift",
    tags: ["Game Assets"],
    updatedAt: "2026-10-28",
  },
  {
    name: "Pokémon Art",
    description: "Created Pokémon fan art and turned them into keychains and stickers sold at anime conventions.",
    imageUrl: "/design/pokemon-fan-art/pokemon-fanart-merch-keychains.webp",
    imageWidth: 1967,
    imageHeight: 2000,
    coverAlt: "Pokémon keychains made from the fan art illustrations",
    slug: "pokemon-fan-art",
    tags: ["Merch"],
    updatedAt: "2026-08-01",
  },
  {
    name: "Miscellaneous",
    description: "Social media graphics, event posters, and stickers for Crafts4Charity, MathSoc, and the Computer Science Club.",
    imageUrl: "/design/miscellaneous/misc-c4c-creators-market-f26.webp",
    imageWidth: 2000,
    imageHeight: 2500,
    coverAlt: "Creators' Market poster illustrated with coffee cups and a pink instant camera",
    slug: "miscellaneous",
    tags: ["Social Media"],
    // One day earlier than WQC/Animusic so it sorts just after them.
    updatedAt: "2026-11-05",
  },
  {
    name: "UW Imprint",
    description: "Editorial illustration and layout design for UW Imprint, the University of Waterloo's student newspaper.",
    imageUrl: "/design/uw-imprint/misc-imprint-dec2026-front-cover.webp",
    imageWidth: 1545,
    imageHeight: 2000,
    coverAlt: "Imprint December 2026 cover: a Canada goose among orange autumn leaves on a sunlit hillside",
    slug: "uw-imprint",
    tags: ["Editorial"],
    updatedAt: "2026-12-14",
  },
];

/** Every project, hidden ones included, newest first (ties broken by name). */
const ALL_PROJECTS: DesignProject[] = [...PROJECTS].sort(
  (a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.name.localeCompare(b.name),
);

/** Projects shown on the Design page, newest first. */
export const DESIGN_PROJECTS: DesignProject[] = ALL_PROJECTS.filter((p) => !p.hidden);

/** The address of every project page, hidden ones included. */
export const getAllDesignSlugs = () => ALL_PROJECTS.map((p) => p.slug);

/** Looks up any project, hidden or not (so a hidden project's own page still works). */
export function getDesignProject(slug: string) {
  return ALL_PROJECTS.find((p) => p.slug === slug);
}

/**
 * The next shown project after this one in the grid order, wrapping around.
 * Hidden projects are skipped.
 */
export function getNextDesignProject(slug: string) {
  const i = ALL_PROJECTS.findIndex((p) => p.slug === slug);
  for (let step = 1; step <= ALL_PROJECTS.length; step++) {
    const next = ALL_PROJECTS[(i + step) % ALL_PROJECTS.length];
    if (!next.hidden) return next;
  }
  return undefined;
}

/**
 * "Nov 2026" from a yyyy-mm-dd date. Uses a fixed locale and time zone so the
 * server and browser render identical text (avoids hydration errors).
 */
export function formatUpdated(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", timeZone: "UTC" });
}
