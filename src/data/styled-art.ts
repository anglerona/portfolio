/** Pictures the Styled scene needs before it can be shown, from public/styled-art/. */
export const STYLED_ART = [
  "water", "eyes", "person", "cord-back", "cord-front", "hair-back-dark", "hair-back-light",
  "hair-right-dark", "hair-right-light", "hair-bangs", "hair-left", "ribbon-tails", "ribbon-loops",
] as const;

export type StyledArt = (typeof STYLED_ART)[number];

export const artUrl = (name: StyledArt) => `/styled-art/${name}.webp`;

// Kept, so each picture is only ever fetched once per visit.
const images = new Map<StyledArt, HTMLImageElement>();

export function artImage(name: StyledArt) {
  let image = images.get(name);
  if (!image) {
    image = new Image();
    image.src = artUrl(name);
    images.set(name, image);
  }
  return image;
}

export const preloadArt = () => Promise.all(STYLED_ART.map((name) => artImage(name).decode()));
