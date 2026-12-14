<div align="center">

<img src="public/stclogo.png" alt="STC logo" width="90">

# Students' Technical Council, IIT Patna

The official website of STC: its clubs, flagship events, Inter IIT results and team.

[**Visit the website**](https://stc.iitp.ac.in/) · [Clubs](https://stc.iitp.ac.in/clubs/) · [Team](https://stc.iitp.ac.in/team/) · [Report a problem](https://github.com/stc-iitp/stc-iitp-website/issues)

[![Docker image](https://github.com/stc-iitp/stc-iitp-website/actions/workflows/docker-publish.yml/badge.svg?branch=Paarth)](https://github.com/stc-iitp/stc-iitp-website/actions/workflows/docker-publish.yml)

<a href="https://stc.iitp.ac.in/"><img src="docs/screenshots/home.webp" alt="Home page with the Students Technical Council title over a video" width="100%"></a>

</div>

## A quick look

| Clubs | Inter IIT Tech Meet |
| :---: | :---: |
| [![Clubs page](docs/screenshots/clubs.webp)](https://stc.iitp.ac.in/clubs/) | [![Inter IIT page](docs/screenshots/inter-iit.webp)](https://stc.iitp.ac.in/inter-iit/) |
| **Summer Sprint** | **Team** |
| [![Summer Sprint page](docs/screenshots/summer-sprint.webp)](https://stc.iitp.ac.in/flagship-events/summer-sprint/) | [![Team page](docs/screenshots/team.webp)](https://stc.iitp.ac.in/team/) |

## What is on the site

| Page | What it shows |
| --- | --- |
| [Home](https://stc.iitp.ac.in/) | About STC, OneIITP, CollabNest, ALLOC8, Celesta, and photos |
| [Clubs](https://stc.iitp.ac.in/clubs/) | Every technical club, with its description, links and photo gallery |
| [Inter IIT](https://stc.iitp.ac.in/inter-iit/) | IIT Patna's results at the Inter IIT Tech Meet, year by year |
| [Summer Sprint](https://stc.iitp.ac.in/flagship-events/summer-sprint/) | The summer series of club competitions |
| [Hello World](https://stc.iitp.ac.in/flagship-events/hello-world/) | Club introductions for each new batch |
| [ICTC](https://stc.iitp.ac.in/flagship-events/ictc/) | The Intra College Technical Championship, its houses and leaderboard |
| [Team](https://stc.iitp.ac.in/team/) | The council for each year since 2021-22 |
| [Web dev team](https://stc.iitp.ac.in/team/web-dev/) | The people who build this site |

## Built with

[Next.js 16](https://nextjs.org) (App Router), [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org),
[Tailwind CSS 4](https://tailwindcss.com) and [Framer Motion](https://motion.dev).

The site is fully static. It has no backend, database or environment variables.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone https://github.com/stc-iitp/stc-iitp-website.git
cd stc-iitp-website
npm install
npm run dev
```

Open <http://localhost:3000>. The page reloads when you save a file.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the static site into `out/` |
| `npm run lint` | Checks the code with ESLint |
| `npx tsc --noEmit` | Checks the types |

## Update the content

Most updates need only a data change and an image.

| To change | Edit |
| --- | --- |
| Clubs | `app/clubs/data/clubs.ts` |
| Council team | `app/team/page.tsx` |
| Web dev team | `app/team/web-dev/page.tsx` |
| Inter IIT results | `components/InterIITPage.tsx` |
| Summer Sprint | `data/eventDataSS.ts`, `data/galleryDataSS.ts` |
| Hello World | `data/helloworldData.ts` |
| ICTC | `data/eventData.ts`, `data/teamData.ts`, `data/leaderboardData.ts` |

Images go in `public/`. Two things to watch:

- **Match the file name exactly, including capital letters.** `photo.jpg` and `photo.JPG` are the same file on most Macs and
  Windows computers, but not on the server. A mismatch works for you and breaks on the live site.
- **Compress images first.** The IIT Patna server sends them at full size.

## Project structure

```text
app/          Pages, one folder per route
components/   Page sections and shared UI
data/         Event schedules, galleries and leaderboards
hooks/        Scroll animation hooks
types/        Shared TypeScript types
public/       Images, videos and fonts
docker/       nginx settings for the Docker image
docs/         Screenshots used in this README
```

## Deployment

Every push to `Paarth`, the default branch, does two things:

1. **Vercel** updates the preview copy at <https://stc-iitp.vercel.app> by itself.
2. **GitHub Actions** builds a Docker image and publishes it as `ghcr.io/stc-iitp/stc-iitp-website:latest`.

The official site, <https://stc.iitp.ac.in>, runs that image. It changes only when the IIT Patna web team pulls the new
version, so tell them after an important update.

To run the image yourself, then open <http://localhost:8080>:

```bash
docker run --rm --platform linux/amd64 -p 8080:80 ghcr.io/stc-iitp/stc-iitp-website:latest
```

Please do not change the image name or the port without telling the web team.

## Contribute

1. Create a branch from `Paarth`.
2. Make your change, and look at it on both a computer and a phone-sized screen.
3. Run `npm run build` to make sure it still builds.
4. Open a pull request into `Paarth`.

Do not commit passwords, API keys or `.env` files. This repository and its Docker image are public.

## Contact

[stc@iitp.ac.in](mailto:stc@iitp.ac.in) · [Instagram](https://www.instagram.com/stc.iitp) · [Facebook](https://www.facebook.com/stc.iitp) · [X](https://x.com/stc_iitp)

## Copyright

© 2026 Students' Technical Council, IIT Patna. All rights reserved.

The code, photos, logos and text in this repository may not be reused without written permission from STC. To ask, write to
[stc@iitp.ac.in](mailto:stc@iitp.ac.in). Third-party libraries and fonts stay under their own licenses.
