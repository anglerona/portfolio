"use client";

import FadeInSection from "@/components/FadeInSection";
import { CaseStudyBack, CaseStudyMain, CaseStudyNext, CaseStudyTags, CaseStudyTitle } from "@/components/CaseStudy";

import ProjectSection from "@/components/ProjectSection";
import ImageGallery from "@/components/Gallery";
import SoloImage from "@/components/SoloImage";

// UW Imprint: December 2026 issue. The back cover (left) and front cover (right)
// form one continuous wraparound illustration.
const decCoverSpread = "/design/uw-imprint/misc-imprint-dec2026-cover-spread.webp";
const decCoverSpreadAlt =
  "December 2026 Imprint wraparound cover, back cover on the left and front cover on the right: a snowy winter scene with a frosted tree and a Canada goose standing in the snow blends into a sunlit autumn hillside with orange trees and a second goose among the leaves";

// UW Imprint: "What's going on in the locker room?" opinion piece, pages 14-17
const lockerRoom = [
  "/design/uw-imprint/misc-imprint-lockerroom-p14.webp",
  "/design/uw-imprint/misc-imprint-lockerroom-p15.webp",
  "/design/uw-imprint/misc-imprint-lockerroom-p16.webp",
  "/design/uw-imprint/misc-imprint-lockerroom-p17.webp",
];
const lockerRoomAlts = [
  "Page 14: the headline 'Opinion: What's going on in the locker room?' by Shawn Kouadio over a sketchy purple illustration of an empty locker room with a bench and a ceiling light",
  "Page 15: an illustration of shadowy figures standing in a purple-lit locker room, above the opening of the article",
  "Page 16: article text framed by loose purple and pink scribble illustrations, with a pull-out note about UW's Sexual Violence Prevention and Response Office",
  "Page 17: a full-page purple illustration of a row of lockers and a bench under a bright ceiling light",
];

// UW Imprint: November 2026 issue (cover + tarot feature, pages 15-17)
const imprintNov = [
  "/design/uw-imprint/misc-imprint-nov2026-cover.webp",
  "/design/uw-imprint/misc-imprint-tarot-p15.webp",
  "/design/uw-imprint/misc-imprint-tarot-p16.webp",
  "/design/uw-imprint/misc-imprint-tarot-p17.webp",
];
const imprintNovAlts = [
  "Cover of the November 2026 issue of Imprint: a goose marionette hanging from strings against a purple, glowing background, with headlines along the bottom",
  "Page 15: 'What's in the cards? Your November tarot reading' by Angela Li, with an illustrated, upside-down Eight of Pentacles card",
  "Page 16: tarot readings for social life and work, with illustrated King of Cups and Wheel of Fortune cards",
  "Page 17: the academics reading with an illustrated Hierophant card and a fanned spread of tarot cards",
];

// UW Imprint: October 2026 issue, "Matcha here, matcha there" feature, pages 10-12
const imprint = [
  "/design/uw-imprint/misc-imprint-matcha-p10.webp",
  "/design/uw-imprint/misc-imprint-matcha-p11.webp",
  "/design/uw-imprint/misc-imprint-matcha-p12.webp",
];
const imprintAlts = [
  "Page 10 of the Imprint feature \"Matcha here, matcha there: Matcha boom explained\": the headline, introduction and a 'What is matcha?' section wrapped around an illustration of a bamboo whisk and a bowl of matcha",
  "Page 11: illustrated matcha-powder statistics (+21.6% matcha mentions on U.S. menus, +42% green tea export growth in Japan) and the section 'The rise of matcha and its shortage' with a measuring scoop of matcha",
  "Page 12: 'Matcha on and off campus', with a pull quote from UW Food Services and a large illustration of an iced matcha latte with heart latte art beside a bamboo whisk",
];

export default function UWImprint() {
  return (
    <div className="relative">

      <CaseStudyMain>
        <CaseStudyBack />

        {/* Header */}
        <FadeInSection immediate>
          <div className="pt-10">
            <CaseStudyTitle>UW Imprint</CaseStudyTitle>
            <CaseStudyTags slug="uw-imprint" />

            <p className="mt-4 text-lg leading-7 text-ink">
              Editorial illustration and layout design for UW Imprint, the
              University of Waterloo&apos;s student newspaper.
            </p>
          </div>
        </FadeInSection>

        {/* December 2026 issue */}
        <ProjectSection eyebrow="Cover & Feature" title="December 2026 Issue">
          <div className="space-y-12">
            <div>
              <h3 className="card-title mb-4">Wraparound Cover</h3>
              <p className="text-muted mb-8">
                Illustrated the front and back covers of the December 2026 issue.
                Laid side by side, back cover on the left and front on the right,
                they form one continuous scene that moves from winter into autumn
                to show the change of seasons and change overall.
              </p>
              <SoloImage priority src={decCoverSpread} alt={decCoverSpreadAlt} maxWidthClassName="max-w-full" />
            </div>

            <div>
              <h3 className="card-title mb-4">Locker Room Opinion Piece</h3>
              <p className="text-muted mb-8">
                Created the illustrations for &ldquo;What&apos;s going on in the
                locker room?&rdquo;, an opinion piece by Shawn Kouadio, with page
                layout by Sarah An.
              </p>
              <ImageGallery images={lockerRoom} alts={lockerRoomAlts} columns={2} />
            </div>
          </div>
        </ProjectSection>

        {/* November 2026 issue */}
        <ProjectSection eyebrow="Cover & Feature" title="November 2026 Issue">
          <div>
            <p className="text-muted mb-8">
              Illustrated the cover of the November 2026 issue, and created the
              illustrations and page layout for &ldquo;What&apos;s in the cards?
              Your November tarot reading,&rdquo; a three-page feature written
              by Angela Li.
            </p>
            <ImageGallery images={imprintNov} alts={imprintNovAlts} columns={2} />
          </div>
        </ProjectSection>

        {/* October 2026 issue */}
        <ProjectSection eyebrow="Feature" title="October 2026 Issue">
          <div>
            <h3 className="card-title mb-4">Matcha Feature</h3>
            <p className="text-muted mb-8">
              Illustrations and page layout for &ldquo;Matcha here, matcha
              there: Matcha boom explained,&rdquo; a three-page feature
              written by Annora Jo. The spread pairs flat matcha-themed
              illustrations with textured powder-style statistics to break
              up the article and highlight its key numbers.
            </p>
            <ImageGallery images={imprint} alts={imprintAlts} />
          </div>
        </ProjectSection>

        <CaseStudyNext slug="uw-imprint" />

      </CaseStudyMain>
    </div>
  );
}
