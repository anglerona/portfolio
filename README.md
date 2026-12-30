# Portfolio

My portfolio as a software engineer and designer, built with Next.js and TypeScript. The whole site comes in two looks, and you can switch between them at any time.

**[See it live at anglerona.vercel.app](https://anglerona.vercel.app)**

![The home page in Simple mode and Styled mode](docs/images/home-modes.png)

## Two modes, one site

| | Simple | Styled |
| --- | --- | --- |
| **Feel** | Clean, quiet and quick to read | Bold and playful, inspired by the Persona 3 UI|
| **Home page** | A short introduction | A full-screen menu with an animated character |
| **Best for** | Finding what you need fast | Having a look around |

Both modes share the same pages, content and addresses. The switch at the top of every page remembers your choice, and Styled is the default.

![Switching from Simple to Styled mode, then opening the Design page and going back](docs/images/mode-switch.webp)

## Highlights

- **Rolling lists:** the Code and Design pages scroll along a curve like a wheel, inspired by the song list in osu!.
- **Page transitions:** a slanted panel sweeps across while the next page gets ready behind it.
- **Keyboard controls:** in Styled mode, use the arrow keys to move through the menu, `Enter` to open a page and `Esc` to go back.
- **Reduced motion:** the animations respect your device's reduced motion setting.
- **Works on any screen:** both modes have layouts for phones and desktops.

![The Design and Code pages in Styled mode](docs/images/styled-pages.png)

## The character on the Styled menu

I drew the character in Procreate, using Persona 3 as a reference. She's animated live in the browser with code, not played from a video:

1. **Layers:** the drawing is split into 11 pieces, including the hair, ribbon, headphone cord and body.
2. **Sway:** each moving piece sits on a fine grid that bends in waves. It stays still at the root and moves more toward the tip, so hair and ribbons drift as if they're underwater.
3. **Floating:** her whole body slowly drifts and tilts.
4. **Blinking:** extra half-closed and closed eye drawings swap in at random moments.
5. **See-through hair:** the dark parts of her hair show the blue background through them, so she blends into the scene.

It's all written in WebGL2, in [`scene.ts`](src/components/styled/scene.ts). It pauses when she's out of sight, holds still if your device asks for reduced motion, and falls back to a still picture if WebGL2 isn't available.

## Built with

- [Next.js 14](https://nextjs.org) (App Router), React 18 and TypeScript
- Tailwind CSS for Simple mode, and CSS Modules for Styled mode
- WebGL2 for the character animation
- Procreate for the character art and Figma for the page designs
- Vercel for hosting

## Run it locally

You'll need [Node.js](https://nodejs.org) 26.

```bash
git clone https://github.com/anglerona/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000). To go straight to one look, add `?mode=styled` or `?mode=simple` to any address.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for development |
| `npm run build` | Makes the production version |
| `npm run start` | Runs the production version |
| `npm run lint` | Checks the code for problems |

## How it's organized

```text
src/
  app/(simple)/        Simple pages, including every case study
  components/          Shared and Simple components, and the mode switch
  components/styled/   Styled pages, the character scene and transitions
  data/                Text, projects, jobs and links used by both modes
  middleware.ts        Picks the mode before a page is sent
public/                Resumes, icons, the duck and the link preview picture
  design/<project>/    Pictures and videos for each design case study
  music/               Songs for the music button, listed in src/data/music.ts
  projects/            Pictures for the Code page
  styled-art/          Artwork for the Styled home screen
```

The chosen mode is saved in a cookie. The middleware reads it and sends the matching version straight away, so the wrong look never flashes first.

## To do

- [ ] Water ripples
- [x] Add music
