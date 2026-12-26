# Captures for `pack.py`

Only needed when the film's own scene changes; the results are committed in `public/sade`.

1. Copy the film to a new folder, apply `film-copy.patch` (it lets a script show one object at a time on black and on white,
   and set the karts on their lap) and serve it on 127.0.0.1:4391.
2. In an empty folder for the captures: `node <repo>/tools/sade/capture/book.js` writes the pieces of the book to `pop/`,
   `karts.js` 36 places of the lap per racer to `kart/`. Transparency comes from the pair on black and white (`matte.py`).
3. `frames.js` takes whole held frames from a running film on 4205, into `cap/`, for `windows`. `vesper` reads the game's own trailer.
4. The drawings of Her Sabah Baştan are the owner's originals from the clip's repository, enlarged once with
   `tools/art/upscale.py` into `dalga/`.
5. `python tools/sade/pack.py <captures> [part...]`

Drawn by the film's own code, no capture needed: `node tools/sade/horse.mjs`, `robots.mjs`, `decor.mjs`.
