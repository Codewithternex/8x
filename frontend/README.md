# 8x AI Creative Studio

**Live deployment:** _Add the live deployment URL here._

8x AI Creative Studio is a cinematic creative-studio interface branded in the app as **Neon Cinema**. It brings together image and video creation briefs, a curated inspiration gallery, a local sample-creation library, workspace preferences, and optional Supabase authentication.

> **Demo status:** Image and video submissions return clearly labeled mock previews using existing local sample media; they do not generate AI content. Gallery media and items saved to Creations are curated sample assets, not AI-generated results.

## Features

- **Image Studio** — compose a prompt and negative prompt, choose a visual style, aspect ratio, output count, quality, and seed, and receive sample-backed mock image previews.
- **Video Studio** — prepare a motion brief with a motion preset, aspect ratio, and duration, and receive a mock preview using a curated sample video.
- **Explore** — browse the included sample collection of images and video.
- **My Creations** — save sample media to a browser-local library, then search, filter, sort, favorite, preview, download, or remove saved items.
- **Settings** — save profile details and creative defaults, adjust reduced-motion and reminder preferences, and clear the local Creations library.
- **Optional account access** — sign up, log in, reset a password, and log out using Supabase Auth when configured.
- **Responsive, motion-aware interface** — animated interactions respect the studio's reduced-motion preference.

Creations and settings are stored in the current browser profile using `localStorage`; they are not synced to an account or cloud. Supabase is used for authentication, not for generated media or the local library.

## Mock generation provider

The image and video studios call the `GenerationProvider` contract in `src/lib/generation/types.ts`. The current implementation is selected in `src/lib/generation/index.ts` and returns existing files from `public/assets/` through `mock-provider.ts`. To connect real generation APIs later, implement the same contract with an API-backed provider and switch the export in `index.ts`; the generator UI does not need to know which provider it uses.

## Tech stack

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4 and custom global styles
- Framer Motion
- Supabase Auth with `@supabase/ssr`
- Lucide icons
- ESLint

## Getting started

### Requirements

- Node.js 20.9 or later
- npm

### Install and run

Run the following commands from this `frontend` directory.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Create a `.env.local` file in the project root to enable Supabase account features. The app reads these variable names:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Provide the corresponding values in your local environment; do not put credentials or secret values in this README or commit them to source control. Both variables are needed for Supabase authentication. Without them, the studio's demo pages remain available, but account operations are not configured. Restart the development server after changing environment variables.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run ESLint. |
| `npm test` | Run unit tests. |
| `npm run test:e2e` | Run Playwright browser tests. |

## Main routes

| Route | Description |
| --- | --- |
| `/` | Landing page and featured sample artwork. |
| `/generate/image` | Image Studio brief builder. |
| `/generate/video` | Video Studio brief builder. |
| `/explore` | Curated sample gallery. |
| `/creations` | Browser-local saved sample library. |
| `/settings` | Browser-local workspace preferences. |
| `/login` | Supabase login. |
| `/signup` | Supabase account registration. |
| `/reset-password` | Supabase password reset. |

## Project structure

```text
src/
  app/          App Router pages and the authentication callback
  components/   Studio, gallery, account, settings, and shared UI
  lib/          Browser-local data and Supabase client helpers
public/assets/  Curated sample artwork, posters, and video
```
