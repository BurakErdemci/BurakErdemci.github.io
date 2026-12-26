# Art layers

`public/art/manifest.json` is the contract. Canvas 3072x2048 (2x the original picture); stack by `z` at 0,0.

| z | layer | what it is |
|---|---|---|
| 0 | back | complete background, no hole behind the man |
| 1 | body | man with a finished sleeve opening and finished jacket behind the hand |
| 2 | keyboard | plate with the empty well |
| 3 | key | the pressed key alone |
| 4 | keyboard-front | keys in front of the pressed key. **Always give it the keyboard's transform and depth.** It hides the skirt of the sinking key |
| 5 | impact | burst from the fingertip. Nothing has been hit before the press: keep it hidden or scaled to 0 at its pivot in `hold`, fire it at `press` |
| 6 | hand | forearm, cuff, hand; cut along a drawn sleeve fold, so a move reads as cloth bunching |
| 7 | shards-front | loose splinters |

Checked hand travel, canvas px: 120 up to 50 down, +-4 degrees around its pivot. Key: 20 down.
Beyond that the sleeve opening on `body` starts to show; that is only meant for an exploded view.

`extras.keyboard-close`: the open well at 2.56x density for the dive; place it over `rect` and cross-fade.
`present`: own canvas, cut by the bottom edge; `palm` and `shoulder` mark the stretched arm. He opens space to the picture's left.
`body`, `keyboard` and `present` end at the canvas edge (body bottom/right, keyboard bottom/right): keep those edges outside the frame or covered.

## Rebuild
`uv venv tools/art/.venv`, install pillow numpy scipy opencv-python-headless torch spandrel, put RealESRGAN_x4plus_anime_6B.pth
in `tools/art/models/anime6b.pth`, then in `tools/art`: `upscale.py gen/up ../../ref/finisher.png src/plates/*.png`, `build.py`,
`export.py`, `compose.py <out> --webp`.
New plates come from `gen.sh` with the text in `prompts/`.

# Runner sprites (`public/art/runner/`)

`runner.json`: `frames[name] = [x, y, w, h, pivotX, pivotY]` in px of the sheet `sheetOf[name]`, pivot relative to the frame, y down.
`unit` = 512 px is his standing height: scale = wanted height / 512. Flat colours, straight alpha.
Hold each pose; no blending between poses.

- Run clips: pose = floor(distance / stride * 8) mod 8, distance in body heights. Driving it by distance, not time, keeps the feet planted.
  The stride is 2.68 body heights with a flight phase (poses 3 and 7), so 12 poses a second equals about 4 body heights per second; if he travels faster, show fewer poses rather than more per second.
- In the flight poses the pivot stays on the ground line and the soles hang above it: do not add a hop in code.
- Pivot: ground under the hips for runs, midway between the shoes for standing poses, under the lowest sole in the air
  (so the jump arc is the film's job: `leap-stretch`, `leap-tuck`, `leap-fall`, `stomp-up` need height from the path).
- Leaving a run for a leap: `leap` is seen three-quarter from behind, `run-side` strictly from the side. Cut on `leap-takeoff`.
- `ride-back` and `run-back` are seen from behind and slightly from his right; wind blows to the picture's left. `ride-side`: he faces right, wind from the right. Mirror the sprite for the other way.
- Not in any clip: `ride-back-0` (the second hand shows behind the hip).

Rebuild: `guides.py` (mannequin guides), `gen.sh` with `prompts/runner/`, plates in `src/plates/runner-*.png`,
`K=4 upscale.py gen/up4 src/plates/runner-*.png`, `runner.py`, `loops.py`. Previews in `tools/art/proof/runner/`.

## Kart clips

Third sheet `kart` (77 KB). Its entry has `lazy: true`: nothing before the kart district needs it, so load it with that district.
- Pivot = seat centre on the cockpit rim, and 1 body height = 2.0 units of the Kağıt Kart model. In the model's own space the pivot is
  (0, 0.66, -0.3), so the sprite needs no fitting: his hands meet the model's steering wheel.
- `kart.cutAtRim` lists the poses that end flat at the rim. `jump-in-0` and `jump-in-1` show the whole body: in `jump-in-1` draw the near
  side and the nose of the kart over his legs.
- `drive-back` (0 straight, 1 left, 2 right, 3 arm up) and `drive-side` (0 cruising, 1 leaning forward, 2 grin at us) have `fps: 0`:
  pick the pose by steering and speed. `drive-side-3`, a two-finger salute, is an extra outside the clips.
- Views: `jump-in` 34 degrees, `drive-back` 68 degrees, `drive-side` 0 degrees from a strict side view.
- Rebuild: `guides_kart.py`, `runner.py kart`, `loops.py json`, `kart_proof.py`.

## Looking up

`face-up` (still air), `face-up-1`, `face-up-2` (the jacket hem lifts) are the fourth sheet `face` (`lazy: true`, loads together with `kart`). They follow the standing poses: pivot midway between the shoes,
on the ground, same `unit`.
- Seen from behind and from his right, he looks to the picture's upper right. Mirror the sprite if the giant is on the other side.
- Clip `face-up`: 4 poses a second, held. Body and head stand still; only hem and hair tips change, so holding `face-up` alone is fine too.
- Plate: `gen.sh` with `prompts/runner/face-up.txt`, its result through `face-up-edit.txt`, that result through `face-up-head.txt`.
  Rebuild: `K=4 upscale.py gen/up4 src/plates/runner-face-up.png`, `runner.py face`, `loops.py json`, `face_proof.py [scene screenshot]`.

# Finale (`public/art/finale/`)

`manifest.json`, canvas 3072x2048, same conventions as the main picture. Stack: room 0, live screen 1, desk 2, items 3, body 4, chair 5.
- **Screen:** the desk layer has a real hole where the screen is. Draw the live film behind it on `screen.quad`
  (top left, top right, bottom right, bottom left), pushed out by `screen.bleed` px, and the bezel covers its edge.
  The quad is a perspective view of a screen of about 1.8:1, so map the picture with a projective transform, not two affine triangles.
- **States:** swap `body-away` for `body-turned` in one cut; chair, desk and items stay. The hands of both states rest within 25 px of each other.
- `body-*`, `chair` and `desk` are cut by the bottom edge and `room`, `desk` fill the canvas: zoom in or cover the frame, never show their edges.
- `items` holds the keyboard, its red cable and the paper kart with the fox from Kağıt Kart.

Rebuild: `prompts/finale/`, plates in `src/plates/finale-*.png`, `upscale.py gen/up src/plates/finale-*.png`, `finale.py`, `finale_proof.py`.

# Night street (`public/districts/klip/night/`)

Shop fronts, figures, lamp, tree and the view through the carriage door: the owner's drawings from music-video-lab/her-sabah-bastan (MIT), packed by
`tools/art/night.py <her-sabah-bastan/video/public>`, which also writes `src/districts/clips/night/cast.json` (x, y, w, h, foot x, foot y in px of the sheet).
Wave, foam, ink, notes, rain, road, moon and water are drawn in code.

# Clips (`public/districts/klip/`)

The owner's own layers and videos (music-video-lab, MIT). Sources in `ref/clips`, not in git.
Rebuild: `tools/art/.venv/bin/python tools/art/klip.py [name...]` (cut, upscale, pack) and `sh tools/klip-clips.sh` (silent loops).
`sweet` and `wrong` are the girl of You're Absolutely Wrong (`klip.py pair`, from `ref/yaw-repo/stil/rig`): one pose, one crop, so either can stand exactly under the other;
The edge of `wrong` is redrawn by `poses.py first`.
`shut` is only her closed eyes, laid over at `SHUT` in `districts/clips/wrong.ts`. `sweet.mp4` and `wrong.mp4` are the two pictures of her own screen.
`claw` is his left one, mirrored in code for the right. Every cut-out has a clear rim, because the outline is drawn in the shader.

## Key poses (`pose-*.webp`)

Drawn with `gen.sh w-<pose> <_same.txt + pose.txt> <model sheet> ...` from `prompts/wrong`, `prompts/sweet` and `prompts/roofs`, then `ART=<folder with .venv and models> poses.py [name...]`.
`poses_spec.py` holds what a person has to see in a drawing: how much larger it came out than the model sheet, where it stands, neck, wrists, hair ends, the two pieces of the shell.
- The pastel half of her face is a second drawing: the finished pose repainted as her sweet self (`prompts/wrong/sweet-repaint.txt`), cut along `kept`. So it fits any angle of the head.
- The white edge (the girl) and the dark one (the singers) are drawn by `contour`, once and evenly, not by the shader round every hair.
- `like` puts a clean copy on the canvas of an earlier cut-out: extract `blue1`, `orange1`, `roof-BD1`, `roof-OF1` and `wrong` of commit d50948b to `gen/poses/ready/*.png` first.
- `pose-b-base` and `pose-o-base` are enlarged in the cut to the microphone, so they keep the full size; all others are 13 pixels a metre.
- Check every new drawing next to the model sheet: five fingers, two ends of string, which shoe is pastel, one quiet mouth.

# Vorathul's fight (`public/districts/klip/v-*.webp`)

Fourteen full figures, his sword alone and one brush smear, drawn after the owner's kneeling layer `v-G44` (and `v-G37` for the last one). Prompts: `prompts/vorathul/_common.txt` + `<name>.txt`;
make a drawing with `gen.sh` (first reference the kneeling layer on #00ff00, second a standing frame of the clip at 28.7 s; for a pose after a wound the drawing before it as third).
Check against the original at full size: one visor, five stars on the crown, two on the chest, seven pipes a wing, one sword, and which horn and wing are already gone (both on the right of the picture).
`vorathul.py plate <name> <file.png>` pulls the colours flat and stores the plate in `src/vorathul/`, `vorathul.py [name...]` cuts and packs. Steel that ends in the open gets a line of ink there, bone on the cream sky has no edge of its own.

# First screen (`public/art/first.webp`)

Who stands in the letters of DÜNYA, cut out of the film's own pictures by `tools/art/first.py`; places in `src/first.json`. The hare is a grab of the running film
(`tools/art/src/first/hare-raw.png`), so a change to `districts/kaynak/hare.ts` needs a new grab. The worlds behind them are drawn in the shader, the letters come from the font's outlines.

# Harness

The stallion is drawn in the same 1000 × 600 coordinate system as the clockwork hare, with the ground at y = 600.
`src/districts/kaynak/stallion.ts` draws the cut-outs. `gallop.ts` sets the four legs in ten exposures.
The contact reference is [Muybridge, Sallie Gardner (1878)](https://commons.wikimedia.org/wiki/File:Eadweard_Muybridge-Sallie_Gardner_1878.jpg).
The extended pose carries weight on a forefoot. Suspension comes as the legs gather. No photographic material is shipped.
The four wing drawings in `ravens.ts` share the original head. The near talon registers on the fittings at (240, 811).
`misprint.ts` supplies the opposing neck, inverted hoof, slipping fifth leg and pencil strokes.
The driver holds `ride-side-0`. The trace runs from the collar to the red frame, separately from the reins at the bit.
`team.ts` registers the front boot against the knee and fetlock and chooses the gait by distance on departure.
For the moon shot `moon.ts` inks the same ten poses in silhouette. It projects the bit, collar, hand
and film hook onto a single near plane before drawing the two straps. This keeps the connections closed
while the driver's sprite faces the lens and the horse runs along the strip.
