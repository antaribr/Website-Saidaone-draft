# Saida 1 Scouts website

A React site built with Vite. Every page is a small separate file that loads on demand,
and all of them are fetched in the background after the first page appears, so moving
between pages is instant. Photos are served as WebP at the size each screen needs.

## Run it

You need Node.js 20 or newer.

```bash
npm install      # once
npm run dev      # live preview while editing: http://localhost:5173
npm run build    # makes the finished site in dist/
npm run preview  # view the finished site: http://localhost:4173
```

Upload the contents of `dist/` to any static host (Netlify, GitHub Pages, Cloudflare Pages).
Opening `dist/index.html` by double-clicking won't work: browsers block the site's scripts
when they're opened straight from a file, so use `npm run preview` or a host.

## Where things live

| What | File |
|---|---|
| Text, leaders, unit colours, photos list, history | `src/data.js` |
| Join form inbox (`FORM_ENDPOINT`) | top of `src/data.js` |
| Pages | `src/pages/*.jsx` |
| Header, footer, page switching | `src/main.jsx` |
| Shared pieces (photos, contour lines, photo viewer) | `src/ui.jsx` |
| All styling | `src/styles.css` |
| Icons | the `<svg>` sprite in `index.html` |
| Original photos | `photos/` |

## Adding or replacing photos

Put the original in `photos/`, then run `npm run images`. It writes WebP versions at
640, 1280 and 2400 px wide into `public/img/` (never larger than the original) and
updates `src/img-sizes.json`. Use the photo anywhere with `<Img name="file-name" />`.

## Changing leaders

Each team's leaders are listed in `src/data.js` as `[title, name, role, photo slug, original file name]`,
leader first. Leaders' cut-out portraits (transparent PNGs) are kept in `photos/leaders/`.

1. Edit the names and roles in `src/data.js`.
2. Put the new cut-out portraits in one folder and run:

```bash
node scripts/leaders.mjs /path/to/that/folder
npm run images
```

This makes each leader's card photo and rebuilds every team's group image
(leader in front, assistants behind), then the web sizes. Run without a folder to rebuild
from the portraits already in `photos/leaders/`.

## Before going live

1. Set `FORM_ENDPOINT` in `src/data.js` (for example a Formspree URL) so join requests reach an inbox.
2. Replace the Instagram and Facebook links in the footer (`src/main.jsx`).
3. Check the facts in `src/data.js` (founding year, history, leader roles, Saturday schedule).

`old-site/` is the previous plain HTML version, kept for reference. It isn't used by the build and can be deleted.
