import { Montserrat } from "next/font/google";

/** The slanted display font. Only Styled mode loads it. */
export const styledFont = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "900"],
  style: "italic",
  variable: "--font-styled",
  display: "block",
});
