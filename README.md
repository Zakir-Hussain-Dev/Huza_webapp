# A Little Surprise for Huzaifa ❤️

React + TypeScript + Vite + Tailwind + Framer Motion. No backend.

## Run it
```
npm install
npm run dev        # preview at http://localhost:5173
npm run build      # production build in dist/
```

## Replace the placeholders
Everything personal lives in **`src/data/memories.ts`**.

1. Copy your photos into `public/images/memories/` (keep your originals elsewhere; this folder holds copies).
   Use descriptive names, e.g. `first-trip-to-the-beach.jpg`. JPG, 1600px on the long side or smaller keeps it fast.
2. In `memories.ts`, set each `src` to `images/memories/<your-file>` (no leading slash), then edit `date` and `caption`.
3. Hero and final full-screen photos: `birthday.heroPhoto` and `birthday.foreverPhoto`. Landscape or portrait both work.
4. Gallery: edit the `gallery` list. Timeline in Section 3: `memoryTimeline`. Our Story (Section 5): `story`.
   To add more, add another `{ src, date, caption }` entry; it appears automatically.
5. Letter: edit `letter` (one string per paragraph). Gift message: `gift.message`.
6. Music: put an mp3 you have the right to use in `public/audio/`, set `music.src` to `"audio/your-song.mp3"`. It never autoplays.

The grey-burgundy "Your photo here" images are placeholders, not real photos. Delete them once replaced.

## Share it privately
Run `npm run build`, then upload the `dist` folder to Netlify (drag and drop at app.netlify.com/drop), Vercel or Cloudflare Pages.
You get a long random URL; the page has `noindex`, so search engines skip it. For a real lock, use the host's password protection.
Test on an iPhone and an Android phone before the 13th.
