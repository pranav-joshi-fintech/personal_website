# Hidden sub pages (`pranavjoshi.me/sub/<slug>`)

The portfolio itself is finished. New work goes under `/sub/<slug>` instead: standalone
pages that are only reachable by direct link (for example `/sub/gpt2` for a NumPy GPT-2
build, or `/sub/uwc` for a club stats dashboard).

**For AI agents:** read this whole file before adding or changing a sub page, and do not
touch the portfolio (`app/(site)/`, `app/components/`, `data/`) while doing so.

## How it works

| Path | Role |
| --- | --- |
| `app/layout.tsx` | Root: `<html>`, fonts, global CSS, analytics. Shared by everything. |
| `app/(site)/` | The portfolio (home page + its header/footer). The `(site)` folder does not appear in URLs. |
| `app/sub/layout.tsx` | Shell for all sub pages: no portfolio header/footer, `noindex` for search engines. |
| `app/sub/_template/` | Copyable starter. The `_` prefix keeps it from being a route. |
| `app/sub/<slug>/` | One folder per sub page. |

Rules that keep them secret:
- Never link a sub page from the portfolio, `data/*.json`, the sitemap or the README.
- `/sub` has no index page on purpose; it and any unknown slug redirect to the home page.
- Don't set `robots` in a sub page's metadata (it would override the `noindex`).
- Sub pages are a "secret menu": unlisted, not locked. Anyone with the link can open
  one, and there is no login system. Don't add one unless asked, and don't put anything
  on a sub page that would be a problem if the link got shared (passwords, keys, personal
  contact details).

## Adding a sub page

1. Pick a slug: lowercase, dashes, short (`gpt2`, `uwc`, `club-stats`).
2. Copy `app/sub/_template` to `app/sub/<slug>` and edit `page.tsx` (title + contents).
3. Keep everything the page needs inside its folder:
   - Components and helpers: `app/sub/<slug>/_components/`, `app/sub/<slug>/_lib/`
   - Static assets (images, data files, notebooks): `public/sub/<slug>/`, referenced as `/sub/<slug>/...`
   - Extra routes: nested folders (`app/sub/<slug>/demo/page.tsx` → `/sub/<slug>/demo`), and
     API routes as `app/sub/<slug>/api/<name>/route.ts`.
4. Styling: Tailwind and the theme variables from `app/globals.css` (`bg-bg`, `text-text`,
   `text-text-muted`, `border-border`, fonts `--font-dm-sans` / `--font-lora`) are available,
   but a sub page may look completely different from the portfolio.
5. New npm packages are fine if the page needs them; mention them in your summary.
6. Verify: `npm run dev`, open `http://localhost:3000/sub/<slug>`, and check the home page
   still looks unchanged. Then run `npm run build` (it must pass before deploying).

This Next.js version differs from older ones: check `node_modules/next/dist/docs/` before
using an API you're unsure about (see `AGENTS.md`).

## Prompting an agent

Paste something like this, filling in the brackets:

> Read `SUBPAGES.md`, then build a hidden sub page at `/sub/[slug]` on my portfolio
> (`portfolio-website-main`). It should [what it shows / does]. Data comes from
> [source, or "none"]. Don't change the
> main portfolio. Verify it in the dev server before you finish.

## Current sub pages

Add one line per page: `slug` — what it is — who it's for.

- `math137trainer` — MATH 137 practice with an Apple Pencil notebook: 275 written questions (`_lib/finals/`, hand-written, marks = minutes; the last 93 in `f-exam.ts` are a hard exam set tagged with the 60 self-check items in `_lib/skills.ts`, filterable by chapter/theorem, topic hidden until the answer is shown) and 1000 generated multiple-choice questions (`_lib/mcq.ts`); progress and ink live in localStorage. No Taylor series (not on the test) — for Pranav
- `econ101trainer` — ECON 101 (intro micro, Parkin & Bade scope) multiple choice: 400 questions, 132 hand-written (`_lib/concepts-*.ts`) and 268 from seeded numeric templates (`_lib/generated.ts`); each wrong choice carries the pitfall behind it; 30/60/90 s or untimed modes; progress under `e101:` in localStorage — for Pranav
- `math135trainer` — MATH 135 proofs practice, a copy of `math137trainer`: 110 proof questions (`_lib/finals/`, each with key idea, full proof and marker's notes; theorem shortforms like LDET 2 in `_lib/shortforms.ts`) and edge-case multiple choice (`_lib/mcq.ts`). Stores under `m135:` in localStorage — for Pranav
- `studytools` — hub linking to the study tools (`math137trainer`, `math135trainer`, `econ101trainer`), an "Other study tools" section crediting other people's work (CS 135 Final Prep by Ashwa), plus an email signup box that is front-end only: it stores and sends nothing — anyone with the link
- `projects` — projects that didn't make the main page (data is the `projects` array in its `page.tsx`, images in `public/sub/projects/`) — anyone curious
