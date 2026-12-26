# burakerdemci.com, the film

The visitor scrolls, and a world is built out of everything I've made. TypeScript, three.js and gsap; the state of the film is a pure function of the scroll position.

- `npm i && npm run dev` to work on it, `npm run build` for the finished site in `dist/`.
- Four pages come out of one source: `/`, `/en/`, `/sade/` and `/en/sade/` (the quick view). Texts live in `tools/words.ts`.
- `ARCHITECTURE.md` is the contract of the code, `ART.md` of the picture, `ENGLISH.md` of the translation.
- `tools/*.mjs` hold the checks. They drive a real Chromium through playwright-core and expect both in the places named in `tools/lib.mjs`.

**The one number:** the whole film can be scrolled forward and back at 1440x900 on a real GPU with 0 console errors and a p95 frame time of 16.7 ms or less.

Songs by Suno. Fonts under the SIL Open Font License, see `public/fonts`.
