import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/data/site";

// "block" leaves a brief gap while a font arrives, instead of showing Arial first and then changing.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "block",
});

// Headings: Montserrat Black (Simple/Display, Simple/Heading, Simple/Brand)
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: "900",
  variable: "--font-montserrat",
  display: "block",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "anglerona", template: "%s · anglerona" },
  description:
    "Angelina's portfolio: software engineering student at uWaterloo and freelance designer/illustrator.",
  // The picture shown when any page's link is shared. Next.js adds each page's own title and description.
  openGraph: {
    type: "website",
    siteName: "anglerona",
    images: [{ url: "/link-preview.jpg", width: 1200, height: 630, alt: "The Styled home menu, with a blue-haired character hanging upside down" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.png?v=2" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* How wide this device's scrollbars are (0 when they float over the page). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(r){function f(){var d=document.createElement("div");d.style.cssText="position:absolute;visibility:hidden;width:99px;height:99px;overflow:scroll";r.appendChild(d);r.style.setProperty("--scrollbar",d.offsetWidth-d.clientWidth+"px");r.removeChild(d)}f();addEventListener("resize",f)})(document.documentElement)`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
