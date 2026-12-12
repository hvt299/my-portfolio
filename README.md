# Hứa Viết Thái · Portfolio v6

A bilingual (VI/EN) cinematic glass portfolio using Next.js 16 App Router, React 19 and TypeScript. Desktop: full-screen app layout, header navigation, wide central panel, compact footer/player. Mobile: natural vertical scrolling and responsive cards. No slide transitions.

## Setup

```bash
npm install
npm run dev
```

Run `npm run lint`, `npm run typecheck`, and `npm run build` before deploying. Static export is enabled in `next.config.ts`; production files are written to `out/`.

## Customize your information

Edit **`data/portfolio.ts`** to change name, contact details, education, projects, repository URLs, CV link, TOEIC score and certificate link. VI/EN interface text is in `components/PortfolioExperience.tsx` (`ui` object). CV supplied for this revision is copied to **`public/cv.pdf`**, so **View CV** works immediately; replace or remove it if you want to publish a different version. It contains your public-facing contact details from the CV.

**TOEIC Listening & Reading: 630** (the score supplied by the owner). The date of birth is 29/09/2004. The certificate link is blank until you add `toeicCertificateUrl`.

The Facebook profile URL is intentionally blank because no personal URL was supplied. Facebook appears as an unlinked placeholder until `profile.facebook` is populated. The project backend URLs for Christmas Wishes and Tết Countdown are intentionally blank. Add them in `projects[].repos` when known.

## Media (your own files)

Place files in:

```text
public/videos/North_London_Forever.mp4
public/images/North_London_Forever.jpg
public/audio/North_London_Forever.mp3
```

Additional media files in these directories and nested folders are scanned at build/render time by `app/page.tsx`. Supported: video mp4/webm/ogv/ogg, images jpg/jpeg/png/webp/avif/gif/svg, audio mp3/m4a/wav/ogg/aac/flac. Filename matching for `North_London_Forever` is case-insensitive and prioritizes that track/video/cover. The background video is muted. Other audio files can be selected using the compact player's previous/next buttons. Audio loops indefinitely at the end of the current track. The track `North_London_Forever.mp3` is displayed as **The Angel (North London Forever)** by **Louis Dunford**. Track and artist names scroll continuously in the player; there is no duration display.

**Audio autoplay:** Audible playback cannot reliably start without a user gesture. The entry modal intentionally blurs and darkens the underlying interface and offers **Enter & play music** (the click invokes `audio.play()`) or **Continue silently**. If playback fails, the site still opens normally.

The ZIP contains no Arsenal media; keep your own files when merging the source into your local repo.

## Project structure

- `app/page.tsx`: media scanner and server entry.
- `app/globals.css`: responsive layout, motion, color tokens and component styles.
- `components/PortfolioExperience.tsx`: bilingual navigation, sections, welcome modal and media player.
- `data/portfolio.ts`: owner-supplied profile details, education, internships, 7 product groups (including ExamGen PRO, Market App, Grocery Store POS, Dragon Warrior Adventure), skills and editable URLs.
- `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`: high-contrast MT favicon assets.
- `public/cv.pdf`: provided CV.
- `scripts/serve.mjs`: preview static export (`npm run start` after `npm run build`).

No GitHub files were modified or pushed by this package.

## Skills icon system

Skills use a uniform square tile layout. Brand logos are loaded from the Devicon and Simple Icons public CDNs, with a matching generic IT terminal icon if a brand logo is missing or cannot load. No Shields rectangle badges are used inside Skills. For entirely offline logos, replace external URLs in `data/portfolio.ts` with local SVG assets under `public/images`.

## Verification

TypeScript/TSX syntax and CSS parsing are checked during packaging. Full Next.js build, typechecking against installed React/Next types, and browser testing require `npm install` in a network-enabled environment.
