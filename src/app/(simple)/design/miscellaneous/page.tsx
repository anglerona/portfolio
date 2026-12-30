"use client";

import FadeInSection from "@/components/FadeInSection";
import { CaseStudyBack, CaseStudyMain, CaseStudyNext, CaseStudyTags, CaseStudyTitle } from "@/components/CaseStudy";

import ProjectSection from "@/components/ProjectSection";
import ImageGallery from "@/components/Gallery";

// Computer Science Club
const csc = [
  "/design/miscellaneous/misc-csc-atlassian-networking.webp",
  "/design/miscellaneous/misc-csc-bonfire-picnic.webp",
];
const cscAlts = [
  "Atlassian x UWCSC Networking Event poster in a pixel-art desktop window style: free food, swag and chats with the Atlassian team, Wednesday September 16, 10 AM to 2 PM at the DC Atrium",
  "Bonfire Picnic poster: a blue dog in glasses roasting a marshmallow by a campfire under a starry night sky, July 9th, 6 to 9 PM at Columbia Lake Fire Pit 1",
];
const cscStickers = [
  "/design/miscellaneous/misc-csc-mascot-goose-sticker.webp",
  "/design/miscellaneous/misc-csc-energy-drink-sticker.webp",
  "/design/miscellaneous/misc-csc-mascot-hugging-drink-sticker.webp",
];
const cscStickerAlts = [
  "Sticker of the Computer Science Club mascot, a blue dog in round glasses, stretching out with a goose sitting on its back",
  "Sticker of a clear energy drink can filled with fizzy blue soda, with the winking mascot on the label",
  "Sticker of the mascot hugging the energy drink can with sparkling eyes",
];

// Crafts4Charity
const c4c = [
  "/design/miscellaneous/misc-c4c-felt-crafts-workshop.webp",
  "/design/miscellaneous/misc-c4c-creators-market-f26.webp",
  "/design/miscellaneous/misc-c4c-creators-market-s26-thank-you.webp",
];
const c4cAlts = [
  "Felt Crafts Workshop poster with two illustrated felt keychains, a cat and a bear: Nov 19, 6 to 8 PM in PHYS 150, all proceeds go to First Book Canada, C4C x UW Sewciety",
  "Creators' Market poster illustrated with coffee cups and a pink instant camera on a sunlit table, Nov 2 to 3, 11 to 6 PM, PSE/E7 2nd Floor",
  "Creators' Market S26 thank-you post with potted flowers: we've donated $720 to Breakfast Club of Canada",
];

// MathSoc
const mathsoc = [
  "/design/miscellaneous/misc-mathsoc-party-with-profs.webp",
  "/design/miscellaneous/misc-mathsoc-casino-night.webp",
  "/design/miscellaneous/misc-mathsoc-locker-sign-out.webp",
  "/design/miscellaneous/misc-mathsoc-first-year-affairs-director.webp",
];
const mathsocAlts = [
  "MathSoc Party with Profs poster with a hand-drawn pink cocktail and sparkles: Wednesday Nov 25th, 1 to 3 PM at The Grad House, complimentary food and drinks",
  "MathSoc x Poker Studies Club Casino Night poster with a neon marquee sign, playing cards, dice and chips, Oct 30th, 6 to 8 PM in DWE 3522",
  "MathSoc Locker Sign-Out post styled as desktop windows over pink lockers: Fall 2026 locker registration is now open for MathSoc fee-paying students",
  "MathSoc recruitment post for a First Year Affairs Director, with a contact email and an illustration of a student holding a laptop",
];
const mathsocSketches = ["/design/miscellaneous/misc-mathsoc-sticker-sketches.webp"];
const mathsocSketchAlts = [
  "Seven numbered sticker sketches: goose with a pink tie, exhausted Piper, Chiikawa and Hachiware drawing the logo, Smiski with a pink tie, Piper with a goose plush, shocked Piper, and pouty Piper",
];
const mathsocStickers = [
  "/design/miscellaneous/misc-mathsoc-piper-capybara-sticker.webp",
  "/design/miscellaneous/misc-mathsoc-smiski-goose-sticker.webp",
];
const mathsocStickerAlts = [
  "Final sticker of Piper the pink owl and a capybara lying down and drawing the MathSoc pink tie together, in the style of Chiikawa",
  "Final sticker of a green Smiski wearing the pink tie around its head and patting a goose",
];

export default function Miscellaneous() {
  return (
    <div className="relative">

      <CaseStudyMain>
        <CaseStudyBack />

        {/* Header */}
        <FadeInSection immediate>
          <div className="pt-10">
            <CaseStudyTitle>Miscellaneous</CaseStudyTitle>
            <CaseStudyTags slug="miscellaneous" />

            <p className="mt-4 text-lg leading-7 text-ink">
              A collection of social media graphics, event posters, and stickers
              for student organizations at the University of Waterloo:
              Crafts4Charity, MathSoc, and the Computer Science Club.
            </p>
          </div>
        </FadeInSection>

        {/* Crafts4Charity */}
        <ProjectSection eyebrow="Social Media" title="Crafts4Charity">
          <div>
            <p className="text-muted mb-8">
              Illustrated event posters and posts for Crafts4Charity, following
              each term&apos;s style guide and theme: a felt crafts workshop
              with UW Sewciety raising money for First Book Canada, the Fall
              2026 Creators&apos; Market, and a Spring 2026 thank-you post
              celebrating $720 donated to Breakfast Club of Canada.
            </p>

            <ImageGallery images={c4c} alts={c4cAlts} priority />
          </div>
        </ProjectSection>

        {/* MathSoc */}
        <ProjectSection eyebrow="Social Media & Stickers" title="MathSoc">
          <div>
            <p className="text-muted mb-8">
              Graphics for the University of Waterloo Mathematics Society,
              including Party with Profs, a Casino Night co-hosted with the
              Poker Studies Club, locker registration, and executive
              recruitment.
            </p>

            <ImageGallery images={mathsoc} alts={mathsocAlts} columns={2} />

            <h3 className="card-title mt-12 mb-4">Sticker Sketches</h3>
            <p className="text-muted mb-8">
              Brainstormed sticker ideas incorporating the MathSoc mascot, the
              pink tie, and a goose.
            </p>
            <ImageGallery
              images={mathsocSketches}
              alts={mathsocSketchAlts}
              columns={1}
            />

            <h3 className="card-title mt-12 mb-4">Final Stickers</h3>
            <p className="text-muted mb-8">
              The two chosen designs: Piper and a capybara in the style of
              Chiikawa, and a Smiski wearing the pink tie with a goose.
            </p>
            <ImageGallery
              images={mathsocStickers}
              alts={mathsocStickerAlts}
              columns={2}
            />
          </div>
        </ProjectSection>

        {/* CSC */}
        <ProjectSection eyebrow="Social Media & Stickers" title="Computer Science Club">
          <div>
            <p className="text-muted mb-8">
              Event posters for the University of Waterloo Computer Science
              Club, including an industry networking event with Atlassian in a
              retro pixel-art style and an illustrated summer bonfire picnic.
            </p>

            <ImageGallery images={csc} alts={cscAlts} columns={2} />

            <h3 className="card-title mt-12 mb-4">Stickers</h3>
            <p className="text-muted mb-8">
              Three sticker designs starring the club mascot (Codey): with a goose, on
              its own energy drink, and hugging the can.
            </p>
            <ImageGallery images={cscStickers} alts={cscStickerAlts} />
          </div>
        </ProjectSection>

        <CaseStudyNext slug="miscellaneous" />

      </CaseStudyMain>
    </div>
  );
}
