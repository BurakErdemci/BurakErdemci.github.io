# Contract: opening film, scene 1

## 1. Idea
He types one sentence and presses Return. The visitor scrolls through the answer. The last line belongs to the visitor.
Character: this is not a page and not a game menu. It is the opening film of the person who made it,
and every word stands physically inside its world (sign, bridge, wall, billboard).

Visual world: three flat tones. Red sky, black and grey ink architecture, bone-white road.
The city is not Tokyo. It is the owner's road from Istanbul to Eskisehir: suspension bridge,
hills with stacked houses, a slim round tower, minaret and ferry silhouettes, then a flat city
with a tram running beside the river. Stylised, invented, never a map.

## 2. Hard rules
- Nothing copied from Persona 5: no logo, font file, character, frame, sound or phrase. Language only.
- Text facts come only from section 5. Never invent numbers, names, clients or claims.
- BANNED as main idea: a pause-menu page, stacks of tilted cards, ransom letters on every heading,
  constant shake or glitch, a halftone blanket over everything, a loader before each part.
  Cut-out letters are allowed once: the owner's name.
- Palette: ink #0A0A0A, red #E8001C, bone #F4F1EA, two or three greys. The cursor's "under the
  city" layer is ink with bone lines, bone code and a red rim. Gamachine’s seven agents keep their original shell, eye and antenna colours when they step off the board. Project footage keeps its own
  colours: that contrast is the point. Inside the open book of Pop-Up Racers, and only there, the game's
  printed colours are allowed; they arrive with the stomp and stay behind when he drives off. In Klipler each clip
  brings its own palette and repaints the whole city with it; the film's red, ink and bone come back at the end.
- Every beat holds. Fast move, then a stable readable frame. Not everything moves at once.
- Handovers preserve one thing (a body, a shape, a surface, a colour, a direction) and change the rest.
  No fade-to-next-section.
- Reading text is at least 16px at 1440 and grows with the screen; nothing essential under 13px.
- Runtime packages: three, gsap only. Dev: vite, typescript, types. Anything else: ask first.
- No network at runtime. Fonts (Anton, Archivo, IBM Plex Mono, all OFL) are self-hosted in public/fonts.
- Comments and commits in English; comments only for what the code cannot say.

## 3. Beats (scroll progress p; the first scene keeps 0..1, districts continue the count)
| Beat | p | What happens |
|---|---|---|
| hold | 0.00-0.05 | He has typed one sentence and his finger hovers over Return. Its biggest word, DÜNYA, is already full: behind each letter stands one of the worlds to come (`first.ts`), the two dots of the Ü are eyes that follow the visitor, and everything in it ducks when he knocks on the key. Left alone for ten seconds the fox drives out of the A and comes back in from the other side. |
| press | 0.05-0.13 | The finger goes down, the key sinks, a crack shoots out of it and breaks the sentence. The pieces carry what stood in the letters and fly past the lens; they are gone at 0.1235, before the camera falls. |
| dive | 0.13-0.25 | The camera falls. The crack is a road; the splinters around it lift into roofs and facades. The city stands when the red sky arrives. |
| build | 0.25-0.40 | The wide city, then street level: he drops off a footbridge and runs. |
| name | 0.40-0.49 | One leap up the tower while the letters fall into place under him. Hold. |
| role | 0.49-0.56 | One leap through empty red to the bridge that carries the role. |
| ride | 0.56-0.69 | The tram with the place on its side, over its roof, through a dark shed; behind it, the cranes. |
| site | 0.69–0.789 | He lands on the loose block, stamps on the key and the board types a request for a platform game above the seven agents. |
| crew | 0.789–0.824 | They leap off their plates. The screen sinks and its sign carries two hanging platforms. They build a course around him. |
| test | 0.824–0.904 | Five go up on the decks behind the course and watch. The tester clips the block and falls on the spikes, puts his hand up: the film rests there. The builder pushes the landing block. The identical jump now works, all cheer, the builder climbs on his block. The tester hits Play. |
| Vesper | 0.904–0.94 | The blocks rise as glazed buildings. Through the glass, the skylight breaks. Hold inside the game. The sunrise over the bridges comes home on the board. |
| page | 0.94-1.00 | The developer pushes the city aside and opens the space where the text is read. Hold. |

| cover | 1.00-1.07 | He lets go of the page he held open. While it still stands it is printed KÂĞIT KART, İLK BASKI; then it lies down and is the cover of a closed book across the road. The runner lands on it. |
| first edition | 1.07-1.11 | The cover throws him up and opens: black ink drawings, flat. Hold. |
| second edition | 1.11-1.254 | The leaf turns under his leap and he stamps. Three beats, never mixed: colour runs out over the empty page; the land stands up; the pack races out of the tunnel, the title drops, the phone comes last. Then nothing moves but the race. |
| read | 1.254-1.318 | The turned leaf stands up as the text page. Hold at 1.3. |
| drive | 1.318-1.407 | He jumps into the red kart, salutes, drives down the ramp onto the road. |

| dusk | 1.407-1.462 | The red sky goes out in blocks. The sign KLİPLER stands over the road and carries the sentence. Hold at 1.45. |
| you're absolutely wrong | 1.462-1.612 | Under the sign, into the dark; for a moment two red eyes. Desktop windows pop open, one of them round her face, until a sweet city covers ours: neat rows of people, YOU'RE ABSOLUTELY RIGHT, she stands astride the road (rest 1.5215). One gesture: cracks run out from under her feet, nothing else moves, then ENOUGH and the shell comes off. Under it stood our own red and black city, she in the same pose, and under RIGHT the other word. Half her sweet face still hangs on her (hold 1.575). Then she is ink: from the top down she loses her outline and pours into the crack, which swells and runs ahead of him in steps. Only when she is gone he drives, along the line that is the next border. The lens never comes nearer to her than in the held picture and never goes low under her. |
| merge conflict | 1.612-1.72 | The clip plays on a wall over the avenue. Its border leaves the screen and splits the city, the two girls follow it out onto the roofs; the border fights three times and stands. The wall is the conflict itself, torn through the title (hold 1.685). The street goes dark and the two stand at one line (hold 1.6995). The press, the breath, the hit: two faces, one microphone, one gradient (hold 1.7115). |
| her sabah baştan | 1.728–1.853 | A train at night. His companion draws a heart in the window (rest 1.7705). One swipe: the door opens, he jumps over the lens and runs past lit shops beside the kart, the companion running along in their glass; the night street rolls up behind him into a wave as tall as itself, the companion on its crest (rest 1.8165, with the words). Next swipe: it comes down over the lens, runs out, and on an empty page somebody new lifts its hand to him. The note that carried the words sticks to the kart. |
| vorathul | 1.820–1.980 | Two claws and a face at the sill. The runner leaves his kart. The giant strikes twice, and a parry costs him one point. The patch takes forty; now the same blade takes his wing, his horn, his knee, and he falls. The menu opens mid-tear at 1.940. |
| rails | 1.980–2.030 | The empty health frame lands, bounces onto its side and becomes the centre track. Continue on the same gesture to the first open source board. |

| open source | 2.03–2.266 | The rails become a moving strip of film. The hare leaps out. Two ravens and the driver harness a stallion to the strip on the way to the apartment (section 10). |
| final | 2.266–2.436 | Pull back through the monitor. The tower answers the sentence. He turns to the visitor (section 11). |

A district is a module (`src/districts/index.ts`): `{ id, start, hold, end }` in p. Its light score (legs, camera,
timings) is always loaded; its sets and files are a separate chunk, fetched when the visitor passes p 0.55, and
the film waits at the district's start until they are ready. The menu may land on any `hold`.

Laws (`src/core/law.ts`): every face and edge is drawn in one of eight tones, and a law is a palette for them that grows as a
shell from one point. The array sizes in the shader follow the tables. New sets for a district under a law use the tones only; `way` (his road) and `acc` (accent) exist for laws.
One city twice (`districts/clips/wrong.ts`): sets come in pairs with the same outline, sweet and wrong, and `skin()` in `build.ts` is the only switch between them.
While the windows open, one frame is drawn as both, sweet behind the panes and dusk round them, kept apart by depth alone. For the break the sweet city is
photographed once from where the lens stands (`Shell`), cut along the cracks, and every splinter hangs at the depth of what it shows: the sky falls behind the houses, the road comes up in slabs. The lens must not move between `C.w.crack[0]` and `C.w.break[0]`.
People in whole drawings (`districts/clips/acts.ts`): a `Figure` holds one drawing and changes it on the blow. `land` and `gather` are the pictures between two poses; hair, cuffs, strings and claws come late, and nothing else on a figure bends. A mouth, an eye or a tooth is only ever part of a drawing, never painted on by a shader. Cue lists are seconds of the song: `rage.ts` for her (59.25 to 86.7, one stamp waits for the drop-out at 76.97), `fight.ts` for the two singers.
`fight.ts` also names their blows (`BLOWS`, `lastBlow(second)`, with `Roofs.second` as the clock) for whatever is shoved by them. `Roofs.quiet = true` stops the fight from any pose in half a second: the blow hangs, then both stand.
In wide windows the singers stand on `decks()` in front of the near houses, because the nearer roofs hid their boots; a tall window keeps the roofs. Both leave the poses for their first pictures just before the press, so the cut to the microphone stays matched.

The later clips keep the times and the ruler they were made with: `later(p)` and `late(x, y, z)` in `score.ts` add `LATER`. Put another clip in front of them by changing that one offset, then follow it in `rests.ts`, `pace.ts`, `BUSY` and `STILLS`.
`C.w.break[0]` is the frame ENOUGH lands on; the sound counts on it (`pace.ts` gives the way there as long as the scream lasts).
Words on boards (`PANELS` in `districts/clips/score.ts`): real DOM text laid out at a fixed size and pinned to four corners in the
world, so it is never a card on top of the picture. On tall screens the same words are a strip at the foot.
Clip footage is held only near its wall (`Screen.hold`) and given back afterwards. The loops are whole bars of the same passages the sound uses: `LOOPS` says where each starts in its song and how long it is, `clips.step(id, second of the song)` keeps a wall in step with it. The moving carriage has no video loop. Its clock drives only the city, the light and the breathing figures. `BUSY` lists where the cursor layer keeps small.

Scrolling back must play the film backwards exactly: state is a pure function of p, plus time-based
residual motion that never changes composition.

### Carriage and duel (round 18)

In `src/districts/clips/score.ts`, `C.s.lift` raises the forearm and `C.s.trace` draws the heart; the times are in the next section. The song is the quiet verse from 144.66 s: exits at 147.95, 151.50 and 155.40, the rise once, then 174.25 to 181.68 round and round. Under it the train (`TRAIN`); when the heart is gone a small lamp goes out and the rail joints stop. The drawing is never gated by a word. See `train.ts` and the six tiles in `carriage.webp`. To rebuild that atlas run `node tools/art/carriage.mjs <1440x810-owner-frame-at-153s.png>`. The editor's glove is a separate transparent print in `editor.webp`. Its fingertip anchors are in `peel.ts`.

The fight stands between the ready picture at 1.9225 and `C.fall`. `C.v.blows` (found by name with `blow(id)`) supplies the contacts below. Weights are relative impact levels, damage is out of 100. Play one accent at each forward crossing, never on direct arrival or while stopped. `src/sound/score.ts` reads the list: a known id has a voice of its own (`HITS`), a new one gets a sound of its weight, so a blow can be added here without touching the sound. One accent at each forward crossing, never on arrival, never backwards, and again only after going back .0028. The wings take the band with them, the horn the drums, the knee the bass; `last` lets him finish the line. The flat blow is heard coming (`upto`) and arrives. After the wings and the knee something under the armour answers (`beast` in voices.ts, `after`), and his singing steps back 3 dB for it (`wince`). From the knee on he begins no new line (`ends`); his last breath ends on `crash`, after the sword (`stuck`). `node tools/blows.mjs` checks it.

| Cue | p | Weight | Loss | Picture and requested sound |
|---|---|---|---|---|
| cleave | 1.9268 | .95 | 0 | He has risen, wound up (from 1.9239) and brings the sword down where the man stood. The road breaks. Low metal and stone, no layer loss. |
| parry | 1.9281 | .36 | 1 | The man's blade rings on the one that stands in the road. A short high tick. |
| **sweep** (new) | 1.9322 | .8 | 0 | Drawn back from 1.9297, the blade goes flat across the picture, the man jumps it. Long air, no impact. |
| C.v.grip | 1.9352–1.9365 | — | 0 | The clerk's thumb meets the strip. He kneels, looks up at it, one hand open. |
| C.v.tear | 1.9365–1.9425 | — | 40 | One dry peel. The glove carries it off by C.v.release at 1.946. From 1.9429 he looks at his own arm and shrinks in three jerks, .001 apart. |
| wings | 1.9482 | .69 | 12 | Shoulder and guard thrown back, five pipes fly. Lose the band. |
| horn | 1.953 | .76 | 16 | Head torn aside, the horn flies. Lose drums. |
| **stumble** (new) | 1.9572 | .3 | 0 | His last attack, one-handed. The man walks through under it. A tired scrape, or nothing. |
| knee | 1.9608 | .84 | 17 | The knee gives; the mass is on the ground .0016 later. Lose bass. |
| last | 1.9668 | 1 | 14 | Red cut across him and the picture. He is thrown open and stands there for a breath. Leave the voice its final breath. |
| **stuck** (new) | 1.9695 | .5 | 0 | His sword comes down out of the air and stands in the road. A hard metal knock, ringing. He is still on his knees. |
| **crash** (new) | 1.9734 | .95 | 0 | He topples from 1.9709, slowly, then fast, and hits the ground here. The heaviest, dullest sound of the fight. |
| C.fall | 1.980–1.999 | — | — | The two rails rotate onto the road. |

`fighter.ts` holds the fight: `BEATS` is the list of drawings, each with the p it comes in and what moves while it is held. There are no in-betweens; between two drawings there is only the smear (`arc`) and the contact is always the first exposure of a step (`on`). Moves inside a hold are stepped at 16 a film second, cloak and pipes follow through `lag`, never the steel (`steel` in `PLATES`). Breath runs in time, eight pictures a second, and stops with `last`.
`wreck.ts` throws what breaks: the hole in the road (`STRUCK`, where the man stands), slabs, dust, five pipes and the horn cut out of the kneeling drawing, and the hop of the court. `duel.ts` has the man's side: his blade, the numbers and `loss(p)` for the bar. `jolts` in `score.ts` is the lens giving way. All of it is a function of p.
In front of the road (`front`) he is drawn over court and floor by writing his own depth, but behind the board with the words.
The hand's part ends with the last cut (`hand` in `rests.ts`): what that push set falling, falls by itself to the rest at `done`. By the hand model that takes about 1.5 s from cut to crash after a normal swipe, 1.8 after a gentle one, 1 to 1.2 after a hard one; the sword is down after .4 to .8 (`SLOW` is one film second there). That rest is a page: no push made inside the fight passes it, `tools/reel.mjs` tries them all.
The board with the words folds back on its hinge under the sweep (`tabletTilt`) and is up again when he kneels; meanwhile its words are clear and cannot be clicked, but a link keeps the keyboard focus (`down` in `PANELS`). Lying down he becomes the hills behind the next street.
`node tools/art/vorathul.py` packs the drawings and prints their boxes. A new pose needs a prompt, a plate, a line in `PLATES` and one in `BEATS`.

### Calm before the merge

Between the fight and the merged picture stands one more held picture. Four names in `C.m` (`src/districts/clips/score.ts`) are the contract between picture and sound; bind to the names, never to the numbers.

| Name | p | Picture and song |
|---|---|---|
| `C.m.hush` | 1.6957–1.699 | `[0]` the blow stops in the air and the street begins to go out. `[1]` the quiet picture stands: each lays her palm on the one line of light. Song: "Maybe blue was never really mine", 142.44 to 154.5, piano. Rest up to `hush[1] + .001`. |
| `C.m.press` | 1.7003 | The visitor has pressed ACCEPT BOTH CHANGES: the key is at the bottom. From `C.m.ready` (1.7) it sinks under a hand that pushes the film, at `C.m.give` (1.7001) it gives way. |
| `C.m.rise` | 1.7006–1.7066 | The line leaves the road and becomes the stand, windows light from the far end towards him, one arm goes up, then ten, they draw breath. "Two branches of the same old tree, you know", 155.18 to 160.06. The last tenth is held breath: nothing moves. |
| `C.m.burst` | 1.7066 | The hit, 160.335: "Accept both changes!". Faces, gradient and the big board start on this frame. The merged picture stands from 1.709 as before. `C.m.merge[0]` is the same frame. |

- `hush.ts` holds the quiet picture and the rise in CSS pixels like `duet.ts`: two singers, a disc cut by the line, the line, the microphone, the key and the plate with the words. `mood(p)` says how far the street is out, how many windows burn and whose arms are up; `LAW.uCalm` carries it to every material, `audience.ts` to the crowd. The windows of the avenue have their place in the row in the spare byte of their colour (`lamps` in `board.ts`).
- `board.ts` is the wall in the fight: one file printed twice, `<<<<<<< HEAD` and `>>>>>>> feature`, torn through the title. `BLOWS` in `fight.ts` shoves the tear, `C.m.hush` tears the halves away and lets the key ACCEPT BOTH CHANGES come down to the two. From the burst on the board in `duet.ts` takes over.
- **The key is his** (`src/accept.ts`): a real button, `#both`, lies unseen over the drawing. Mouse, thumb, Enter, Space, a screen reader and the forward keys take it down in .085 s; at the bottom the film is put on `C.m.press` and runs as after an ordinary swipe (3.8 s to the burst). A wheel or a swipe pushes the same key down by p. A thumb that lands on it to swipe lets it go again.
  Hover and focus open the eyes of the two. Nothing keeps a state: the key is up whenever he stands before `press`, from whatever side. The rest is `one`: he stands on its `a`, a push forward leaves from its `b`, so the key answers in the first frame. In the film that plays by itself the walk takes the key down after its hold, and his own press does not end the flow (`Flow.onward`).
  `node tools/accept.mjs [--built] [--shots dir]` does all of it with real input.
- `C.m.give` begins a run (`RUNS` in `src/rests.ts`): from there the film no longer waits for the hand and goes on by itself until the merged picture stands. All waiting is done in the calm. Back stays free. The song climbs from `C.m.climb`, 3.2 s before the burst. `tools/breath.mjs` tests a hand that stops, lies still, creeps, lets go or turns round in mid-climb.
- The lens stands still from `hush[0]` to `burst` (`lensAt` in `main.ts`) and is thrown on the hit. The clock of the fight stops there too, so the blow hangs in the air and is finished on the way back.
- Mouths and eyes are always another drawing of the whole face, never a shape laid over one: `hush-*-voice`, `hush-*-round` and `duet-*-faces` (`tools/art/hush.py`, prompts in `prompts/hush`, sheets in `src/plates`). Whoever hears the song sees its second; while it is silent the lips stay closed.

`node tools/takes.mjs --kind normal --out x.mp4` records the stretch with real swipes. `node tools/breath.mjs` measures how long each part lasts under a gentle, an ordinary and a hard swipe.

### Her Sabah Baştan: window, wave, morning

Two rests: the window (1.7655–1.7705), the wave (1.805–1.8165). Names in `C.s` (`src/districts/clips/score.ts`), for the sound too:

| Name | p | What starts there | Second of the song |
|---|---|---|---|
| lift, trace | 1.7445–1.764 | The companion's arm comes up in the glass and draws the heart. Rest at the window after it | 144.68, the voice alone |
| door | 1.7715 | The carriage door slides open on the swipe | 154.88 |
| run | 1.7745–1.794 | He is out and runs beside the kart | 158, guitar and drums |
| rise | 1.787–1.803 | The night street gathers behind them and rolls up. At its end the wave hangs | 164 |
| text | 1.8035–1.8175 | Title, sentence and links. The wave is held (rest) | 164 to 171, as long as he stays |
| break | 1.818 | The lip comes down on the bright side | 171 |
| morning | 1.829 | The water has run out: an empty page, and the first greeting | 172.6 |

In the sound (measured on the voice, not on the lyric file): the verse from 144.66 (what is heard from 143.66 is still the man before her), lines end at 147.95, 151.50, 155.40, then only keys and the train go round. At `door` the door and his first two steps have 0.8 s for themselves, then "Seni", 155.43; the band falls in 0.45 s later. The steps are a recording the owner chose (`steps.m4a`, cut by `tools/steps.py`), one for each contact of his heel in the drawing (`FEET` in `score.ts`, six up to the standing wave; `tools/blows.mjs` checks them against `night/index.ts`)
by itself and the song runs through to the wave, which holds on four bars (163.32 to 170.75). From the end of the rest to `break` the whole song is drawn in like a breath; on `break` the bar at 170.75 comes down and runs out.
A second of nothing, then "Her sabah baştan", small, 173.84 on.

`door`, `break` and `morning` are single moments, `run` and `rise` have an end.
At normal pace the way from the window to the wave takes about 4 s, from the wave to the empty page about 3 s: 0.6 s of them are the breath before it falls, for the sound (`pace.ts`). He is under water (`P.over` 1 to 2) from 1.8239 to 1.8255.

Everything after the window is in `src/districts/clips/night/`, one class (`Night`) hung into `build.ts` by a few lines:
- `plan.ts`: every curve over p. The two changes of set are hidden: `OVER`, he has jumped over the lens; `UNDER`, the water is over it. The camera cuts in the same two frames (`score.ts`).
- `curl.ts`: the street as one line, computed once a frame into a 1024 × 2 float texture. It is morphed through six outlines (flat, swell, wall, hanging, down, run out); the hanging one is the owner's own from the clip.
  Row 0 is by index (`line(s)`), row 1 by distance (`street(x)`), so shops, lamps, road, foam and notes keep their length while the ground under them is rolled up. **Put something on the street by its x and height and it goes up with the wave.**
- `street.ts`: his two drawn shop fronts, road, lamps, town, rain, cracks, splashes. `wave.ts`: the cut through the wave, foam, ink, the notes (the first of them are the lit windows upstairs, which go dark when they leave). `water.ts`: the wave over the lens. `cast.ts`: single drawings out of one sheet. `board.ts`: the sheet with the words, and the title.
- He runs on three drawings, chosen by the way he has made, so that the foot that carries him stays near its place on the ground. While the wave hangs he runs on by the clock and the road moves under him.
- Night ends at `dawn(p)` in the sky and `kerb(p)` on the ground. Outside `C.m.off` and `C.v.law` camera and kart are exactly what they were: `DETOUR` adds to the old line and is zero with zero slope at both ends, and the camera key at 1.8455 is solved for the old speed at the next one.
- `node tools/swipe.mjs --from 1.714 --swipes 3 [--kind hard] [--back]` films real swipes frame by frame.

### Scroll
One gesture carries him from one held picture to the next; the picture answers in the same frame and never moves against the hand.
- `src/rests.ts`: the held pictures, `a..b` in p. **A new district adds its lines here**; reading pages carry `text`,
  and `hand` marks a part that moves only with the visitor (every blow against Vorathul is his own push). A district
  that has not done so still rests on its `hold`, and the end of the film is always a rest.
- `RUNS` in `src/rests.ts`: parts that cannot be held half way because the music climbs through them. Once past their beginning the film glides on to their end under any hand; only going back is free.
- `one` on a rest: nothing drifts in it, so it has one place to stand and a new push leaves from the edge it goes to.
- `src/pace.ts`: `min` is the time a stretch takes when it plays by itself (a hard push goes about twice as fast), `far` how much
  finger travel scrubbing it takes. Do not stretch time so that words can be read: that is what a rest is for.
- `src/reel.ts`: the hand model, no DOM. Works in film seconds, so it feels the same at any pace and any frame rate. Each gesture gets one
  stop; swiping again on the way hurries the film. A trackpad's momentum tail only ever falls, a hand makes it rise: that is how a new gesture is told from an old one.
- `src/place.ts`: where the film begins. A reload, Back from the plain view and the key FİLM begin at 0 as on a first visit; an address goes to its place; a page that the system closed without `pagehide` goes on where he was, from `sessionStorage` (Chrome gives a crashed page an empty history state back). `node tools/sade.mjs` crashes one to see.
- `src/scroll.ts`: wheel, touch, keys and scrollbar. The page's scroll position only shows where the film is.
- Checks: `node tools/reel.mjs` (seconds, no browser), `node tools/feel.mjs <url>` (real input in Chrome). `node tools/cost.mjs --p ...` times a held picture without vsync.

### The film that plays by itself
For whoever would rather watch: OYNAT, the third drawn key of the opening keyboard (`playkey.ts`), later the first key of the row, or O. Never on without a press.
- `src/holds.ts` is the cut: one line per rest, addressed by any moment inside it, with the seconds it stands (`hold`) and, if it matters, the seconds of the way to it (`way`).
  **A new rest needs nothing**: without a line it stands as long as its words need (`byText`). A line whose rest is gone does nothing. `node tools/flow.mjs --table` prints ways, holds, running time and both cases.
- `src/flow.ts` has the rules and no DOM: move, stand, move. It drives the reel through `scroll.play`, so there is one driver. It lands on `a` of a rest and drifts to `b` while the picture stands. A picture counts as there
  0.04 film seconds before its place; the last bit of the landing already belongs to the hold. `HANDS` are played in strokes: contacts from `C.v.blows`, or even ones if a fight names none.
- `src/play.ts` is the visitor: the two keys, the row that steps back after two quiet seconds, and what counts as his hand. Wheel, drag, arrow, scrollbar and a press on a page stop it (`scroll.release` keeps the speed the film has, so
  there is no jump). A link under a pointer that has moved, a link reached with Tab, the menu, the CV list, a film in a window and a hidden tab only make it wait. After a trip with the menu the picture stands its full time.
  Space is the pause key while the film plays and until he moves it himself; then it is a step again.
- `sound.phrase()` is the hook to the sound: seconds until the sung line that is heard is over, 0 if nobody sings. At the end of a hold the film waits for it once, 2.6 s at most.
- The warning before ENOUGH counts as ever, says HAZIR OL, and at zero the film goes by itself.
- Reduced motion: the same key is a slide show of `STILLS`, cuts only. `window.__film.flow` has `play()`, `pause()` and `state`.
- `node tools/flow.mjs [--built] [--only start,menu]` drives all of it with real input; `--run [--sound] [--size 390x844]` plays the whole film live.

### Sound
The film is silent until the visitor asks: SESLİ or SESSİZ on the opening keyboard, the button in the row, or M. Whoever scrolls gets the silent film and nothing is loaded for him.
- `src/sound/score.ts` (clips, short sounds) and `theme.ts` (`PLACES`) are the only places that say what sounds when, by the names of the film (`C`, `T`, `K`, `F`, `STRIKE`, legs), never as raw p.
  A moved set takes its sound along; **a new clip adds one entry to `SONGS`, a new district adds its lines to `PLACES`**.
- **The theme**, "One Key Down" (E minor, about 128.7 BPM), is one performance on one clock. Its layers (bass, drums, band) are cut at the same sample and start together, so they cannot drift; places open and close
  them on beats and walk the band to other bars on bar lines. The scroll never touches the tempo, and backwards the groove still runs forward. Pages to be read are another arrangement: bass and light drums, about 6 dB lower,
  and one `colour` each, made from the record's stems: clipped keys, a muted trumpet, a clockwork, a held chord. **A new reading rest without an entry in `PLACES` gets the next of them by itself** (`HANDS`).
  At the windows (`house`) the band is the neighbours': the whole theme through a wall, once she has finished the line about them.
  The harness (`wild`, `loose`): the band and, three sixteenths behind it, its double with the bass; only the hats keep the count. `K.memory` makes one band of two, `K.shoes` brings the kick, `K.reins` the bass,
  `K.audit` cuts everything for a breath and the whole band lands on the next beat, owed one bar (`stay`) even if he is already at the board. The gallop after `K.go` is the record's own kick.
  The line on the tower and the verse about the book (over `T.land`) are sung once, on the way there; a singer always finishes the line; the neighbour is obeyed. Before the clips it ends with the record's own last bar. Who stands still hears it sit down layer by layer and is left in silence after about a minute.
  In the finale it goes into the monitor along the move (`F.start` to `F.room`: narrower, no bottom, no top), stops at `F.blink`, comes back player by player, and speaks its last two lines on `F.read` and `F.look`. GERİ AL calls `sound.rewind()`.
- **Songs of the clips** belong to places: muffled from `far`, thrown open by their law in `open`; past `shut` the singer finishes the line (`LINES` in tools/songs.py), its echo goes down the road, and only then may anybody else begin.
  A song may have several `parts`, each from its own p. YAW: `LEAVE` starts the scream, the drop is cut in on the frame `C.w.break[0]`. Vorathul has four layers. The target timings for their losses are listed above.
  Flying backwards a city is only a colour until he stops; above `RUSH` (run back, menu jumps) nobody but the theme plays.
- **The warning** (`src/warning.ts`, `warning.css`): whoever hears the film is told by the picture itself that the first blast is coming. `Countdown` holds the rules and no DOM, `WarningLayer` draws a state as a pure function of phase and seconds.
  It begins in the sweet picture (`FROM` to `EDGE`, taken from the rest in `rests.ts`), holds the film at `EDGE` for three seconds through `scroll.hold`, remembers a push made meanwhile and lets it go at zero; without one it stays loaded.
  Muting clears it and frees the film. For the first four seconds of the scream the large SUSTUR key stays. Once per visit, then a reminder that holds nobody. Never for a silent visitor, the menu, an address, End or the scrollbar. `sound.hush` makes the song small meanwhile; the blows stay quieter than the scream.
  `node tools/warning.mjs [--built]` drives all of it with real input, `node tools/warning-look.mjs` photographs it.
- **Everything else** (`voices.ts`) is computed in a worker: short, dry, unpitched or in E minor. The knock of the key returns as the letters of his name and the giant key, the one heavy landing. Backwards the samples run backwards.
  Moves have bodies: a hollow block, torn paper, grit under tyres, the slack of the red key, four fittings of the harness. An engine loop, rolling tyres and unfolding card were tried and left out: made in code they sounded cheap.
- `engine.ts` is the graph and takes any AudioContext: songs, cues and theme go through one gate, which is the mute. `index.ts` is the visitor: only a click, tap or key unlocks audio; a remembered SESLİ in a locked page says so.
  Hidden tab or a click on a YouTube link: silent. `windows:open` / `windows:close` on window: everything steps back and comes home softly. `sound:change` with `detail.on` tells others what he chose.
- **Merge Conflict in four** (`C.m.hush`, `press`, `burst`). At `hush[0]` the fight breaks off and rings on in a dark room; the calm is the record's break (140.04) and the two small voices (142.90 to 155.66), then the piano alone, round and round.
  At `press` a key. A word that has begun is sung to its end (`words` in cuts.json, voice and band are separate files there) and the same four bars go on under it as a bed. On the way out of the quiet picture no new line begins. The climb (`climb`) comes in where the film begins to run by itself (`C.m.climb`), so far before the word of the hit as the way takes, and grows out of the dark; a hurrying hand simply cuts it off with the hit.
  `burst` is the word at 160.335. The chorus is sung whole, the first time too: a way round "Two girls, one line" was heard as a fault. Back, each part begins at a sentence.
  `sound.second('merge')` gives the seconds of the original (`map` in cuts.json), 142.2 while only the piano plays, null in the breath before the climb. The wall keeps the beat through `sameBeat`. `node tools/merge.mjs [--wav]` plays five visitors through it.
- `sound.second('merge' | 'vorathul')` is the second of the original song, for the walls (`clips.step`). Her Sabah Baştan currently plays its last chorus independently of the carriage.
- **Loudness**: ENOUGH (`C.w.break[0]`) is the loudest 0.4 s of the film, everything else stays at least 0.7 dB under it. A small sound that carries a scene gets a gap in the music (`weight`, `late`), not more level.
  The clip songs together stay under 3 MB: what sits in the middle (bass, drums of Vorathul, the separate voice of Merge Conflict) is mono, and Merge Conflict's way in is a jump inside one file (`skip` in cuts.json).
- Sources: the sound of the owner's three public videos and `yaw-repo/audio`; the theme's stems. `tools/songs.py`, `tools/theme.py` write the files and `cuts.json`, `theme.json`. Checks: `node tools/sound.mjs [--video] [--pace fast] [--hold p,seconds]`
  renders a scripted visit through the real graph, `tools/sound.py` and `tools/places.py` measure it, `node tools/mute.mjs [--built]` tests the promises about silence.

## 4. The cursor
Where the visitor moves the pointer, the city opens and shows what it is made of: wireframe, bones,
lines of code. Liquid trail, decays in about a second. It says "I made this". It must be discoverable
without any instruction text. It never opens words or controls: the trail flows round lettering in the
world and text on the page, in every district. Touch: a finger drag does the same without blocking scroll.

## 5. Text (Turkish, exact)
- Name: BURAK ERDEMCI (dotless final I, all capitals)
- Role: OYUN YAPARIM  /  & AJANLARIN KULLANDIĞI ARAÇLARI
- Place: ESKİŞEHİR · UZAKTAN ÇALIŞMAYA VE TAŞINMAYA AÇIK (on the tram the carriages do the separating, no dot)
- Gamachine title: GAMACHINE   (no dotted capital I)
- Opening key and row: OYNAT, DURDUR, BAŞTAN (at the end)
- Sound keys: SESLİ, SESSİZ   |   sound button: SESİ AÇ, SUSTUR, SES İÇİN TIKLA (touch: SES: DOKUN), SES PATLAYACAK · SUSTUR
- Opening: BURAK ERDEMCI · Oyun geliştirici
- Opening and monitor: Bana yaptığım şeylerden bir dünya kur.
- Last line: SIRADAKİ PROJE | Birlikte ne yapalım? | E-posta yaz
- Wall: erdemciburakemre@gmail.com | LinkedIn -> https://www.linkedin.com/in/burak-erdemci-a3994833b/ | GitHub -> https://github.com/BurakErdemci | Eskişehir. Uzaktan çalışmaya ve taşınmaya açık.
- Return trip: GERİ AL | SAKIN!
- Gamachine line: Kullandığın yapay zekâ ajanları Unity editöründe birlikte oyun kuruyor. Sonra oyunu oynayıp hataları buluyor ve düzeltiyorlar.
- Gamachine proof: Good Morning, Vesper’i baştan sona Gamachine ile yaptık. 45 saat, 80 ajan.
- On the board: Bana Unity’de bir platform oyunu yap. / YAPAY ZEKÂ AJANLARI
- Gamachine actions: SİTEYE GİT -> https://gamachine.burakerdemci.com/   |   KODU GÖR -> https://github.com/BurakErdemci/gamachine
- Book cover: KÂĞIT KART  /  İLK BASKI
- Pop-Up Racers title: POP-UP RACERS
- Pop-Up Racers line: Açılır bir kitabın içinde kart yarışı. Yol, sen sürdükçe sayfadan doğruluyor. Tarayıcıda Kâğıt Kart adıyla başladı, şimdi App Store'da.
- Pop-Up Racers actions: APP STORE'DAN İNDİR -> https://apps.apple.com/app/pop-up-racers/id6848631227   |   TARAYICIDA OYNA (İLK SÜRÜM) -> https://burakerdemci.com/kagit-kart/   |   İLK SÜRÜMÜN KODU -> https://github.com/BurakErdemci/kagit-kart
  The app is not sold in the EU or China, so the browser version always stands beside the store button. QR code on desktop only.
- Klipler title: KLİPLER   |   line: Kod ve yapay zekâ ajanlarıyla yaptığım dört müzik klibi. Şarkılar Suno'dan, görüntü vuruşlara kilitli.
- YOU'RE ABSOLUTELY F****** WRONG!!!: Her şeye hak veren asistanın sabrı taşıyor. -> https://www.youtube.com/watch?v=sbjLHI8USWg
  İZLE only, its source is private. Always with the stars. In the city also YOU'RE ABSOLUTELY RIGHT and ENOUGH; no other lyric. Never show footage from after 61.2 s: the word is burnt in.
- MERGE CONFLICT: Bir kod satırı için kapışan iki kız. -> https://www.youtube.com/watch?v=J37b5WfH-7w
- HER SABAH BAŞTAN: İnsanıyla her sabah yeniden tanışan bir yapay zekâ. -> https://www.youtube.com/watch?v=j-LT1IEJDvk
- VORATHUL: NERFED: Yamayla zayıflatılan son boss, tablosundan kaçıyor. -> https://www.youtube.com/watch?v=QUtyszbWdDg
  These three with İZLE and KODU GÖR -> https://github.com/BurakErdemci/music-video-lab/tree/main/<clip>. Songs are Suno's; never imply he sang or composed them.
- Always reachable, small, fixed: MENÜ, CV, SADE GÖRÜNÜM and TR / EN.

### Languages (round 19)

- Turkish lives at `/` and `/sade/`, English at `/en/` and `/en/sade/`. Only Turkish entry points
  consult the first browser language and any explicit choice. Each page has its own canonical and alternates.
- Edit paired copy in `tools/words.ts`, film markup in `tools/film.html`, quick view markup in
  `tools/sade/page.mjs`. Run `npm run build` to regenerate the four checked-in pages.
  The film reads its own inline labels through `src/words.ts`. The plain view takes dynamic labels from its HTML.
- The language key uses `src/language.ts`. A one-use query value carries a film frame or a section index plus
  a fraction of the section's height. The receiving page removes it from the address. The sound choice
  already belongs to the origin. See `ENGLISH.md` for the drawings and checks.

### Plain view
SADE GÖRÜNÜM is a page of its own, `/sade/`: the keyboard of the opening picture stays at the foot and every work is a key.
`?sade=1`, a browser without JavaScript or WebGL, and a film that fails all lead there (head of `index.html`, `src/view.ts`).
The two views share the language key, fonts and pictures. The film loads nothing of `/sade/`. The plain
view loads no three, music or film video.
- **Words**: the quick view generator reads texts, links, titles and the QR code from its generated film.
  If a sentence that is divided among pictures changes, the build stops and names it.
- **Pictures**: large layers are the film's own (`/art`, `/districts/klip`), with smaller copies in `public/sade` for ordinary
  screens. `tools/sade/{horse,robots,decor}.mjs` draw the svgs from the film's own drawing code, `pack.py` cuts the rest.
- **Code**: `src/sade/page.ts` knows which part is on the screen and what may run; each part has its own file. 1rem is ten pixels
  of a 1288 × 760 board (390 wide when upright).
- **Clips**: poses of Vorathul and the girls use the measures of `fighter.ts` and `poses.json`, read at build time.
- **Between the views**: `/?film=1#/<district>` from there (also starts the film on a software renderer), `src/sade/station.ts`
  from here. The film's addresses (`#/kaynak`) are understood by both. Back returns to the exact frame.
The two lists in `index.html` (`#contributions`, `#tools`) are hidden there: they supply the press with its destinations and
copy, in the order of the dies in `src/districts/kaynak/type.ts`.
For a new preview, include a fallback image in `public/stills` with the movie's basename and a `.webp` extension.
Check: `npm run build && node tools/sade.mjs [--shots <dir>]`, every work in two clicks, both views' requests, links and Back.

## 6. Ownership
| Owner | Files |
|---|---|
| FILM lane | everything except the ART lane's files |
| ART lane | public/art/**, tools/art/**, ART.md |
Neither lane edits the other's files. The FILM lane starts with public/art/finisher-flat.png and
switches to the layers as soon as public/art/manifest.json exists.

## 7. Art layers (public/art)
All on one shared canvas size, so stacking them at 0,0 rebuilds the picture. Transparent WebP + PNG source.
- back      : background shards and red field, painted complete behind the figure
- body      : head, torso, far arm, headphones; painted complete where the hand used to cover it
- hand      : pressing forearm and hand with extended finger, with a clean overlap at the elbow
- keyboard  : keyboard plate with an empty well where the pressed key sits
- key       : the pressed key alone
- shards-front : loose splinters in front
- present   : new pose, separate canvas: the same developer from the waist up, one arm stretched out
              sideways as if pulling a curtain or holding a space open; strong readable silhouette
manifest.json: { canvas:[w,h], layers:{ name:{src,z,pivot:[x,y]} }, keyCenter:[x,y], fingertip:[x,y] } in canvas pixels.

## 8. Test hooks (FILM lane builds these first)
- After a production build, run `node tools/access.mjs <preview-url>` against the running preview to check failed loads, cold cuts and keyboard return.
- `window.__film`: { ready, errors[], END, districts, load(), setProgress(p), getState(), perf() -> {p50,p95,max,drawCalls,triangles,renderer} }
- URL: ?p=0.45 jumps there, ?t=2.0 freezes residual time, ?quality=low|high
- `node tools/shot.mjs --p 0.05,0.2 --size 1440x900` writes PNGs to shots/; `node tools/film.mjs` writes an mp4 of a full scroll.
- Browser: playwright-core at ~/.npm/_npx/e41f203b7505f1fb/node_modules/playwright-core with
  executablePath "~/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
  args --use-angle=metal --enable-gpu. Do not install a browser. If the renderer says SwiftShader, perf numbers are void.

## 9. Sizes that must look composed
1440x900, 1280x640, 1000x650, 1920x1080, 2560x1440, 390x844 (own vertical framing, lighter scene).
prefers-reduced-motion: no camera travel; the same key frames as cuts, all text readable.
Budget: first load 3 MB without the footage, p95 16.7 ms at 1440x900 on an M4 Air, draw calls under 200.

## 10. Açık Kaynak (kaynak)

The splice starts at `C.end` (2.03). All times below are offsets from that point. The origin on the road is
`STAND` in the clips score. Use `spot(x, y, z)` for world coordinates and `at(t)` for progress.
The light score is imported with the district list. The sets, type and controls arrive together 0.24 before the splice.

| Offset | Picture |
|---|---|
| 0 to .076 | The rails rise into a contact sheet. He stamps its missing red exposure into place. Its eight poses run and a clockwork hare leaps out of the projector. |
| .076 to .092 | AÇIK KAYNAK. Six press keys change the projected die, sentence and pull request link. The menu lands at .084. |
| .092 to .153 | The wheel drops out under the hare. Two opposing heads, an upside-down hoof and an extra leg share a single body. Loose ink and sliding feet shake the strip. The ravens bring the gear. The driver takes the reins. See the four strikes below. |
| .153 to .169 | HARNESS. The second press stands to his left. Its three keys select an MIT tool, its sentence and repository. The menu can land on `K.tools` without another stop. |
| .169 to .180 | The press lifts and the driver braces. Cut on a planted hoof at `K.pull`. |
| .180 to .209 | Against the moon the silhouette gallops ahead. The breast collar draws the red exposure. The strip sways and pitches in stride, with one continuous line from the bit to the hand. |
| .209 to .225 | At `K.release` the shackle opens. The strip coasts to a stop. The horse bounds into the moon and clears the shot at `K.vanish` (.222) before the apartment hold. |
| .225 to .236 | Hold at the apartment silhouette. He is at `spot(390, 14)`, facing the building at `spot(530, 0)`. |

**Sound cues.** Import the four names from `src/districts/kaynak/score.ts`. Each marks the instant of contact in p, not the start of the approach. The illustrated accents are local to the fittings. There is no repeating full-screen flash.

| Cue | Offset | Contact |
|---|---|---|
| `K.memory` | .118 | HAFIZA. The black raven seats the back pad. The opposing head and inverted hoof disappear. |
| `K.shoes` | .128 | ARAÇLAR. The white raven locks the front boot. The metal toe locks into the strip and the city stops shaking. Subsequent surges pull the driver with it. |
| `K.reins` | .138 | KURALLAR. The reins reach his hand. The head comes down and the strip stops lurching. |
| `K.audit` | .148 | DENETİM. The collar pin seats. A red cross travels with the rejected fifth leg as it falls in front of the strip. |

The two boards take their links from the lists in `index.html`. Keys change the local selection and leaving the board resets it.
The held line comes from the first paragraph of `#tools`. On phones the controls sit at the foot of the picture.
Reduced motion cuts from `K.hold` to `K.tools` to `W.hold`. The hare and horse share one lazy chunk.
The station boundary is `K.leave`. Address `#/kaynak` still lands on the hare, `#/harness` on `K.tools`.
The map opens the eye of the collar buckle in `src/menu/travel.ts`. Preview rectangles use the measured
label bounds in both desktop layouts. The optional windows layer travels with the canvas and returns beside it.
Keep the camera, driver and roofline still from `K.dusk` through `K.end`. The next rest belongs to the windows (section 12).

## 11. The next line (final)

All offsets use `F.start` in `src/districts/final/score.ts`, currently `K.end`. When the windows arrive, change
the splice there. The monitor first plays the last picture at that splice. The second picture plays the live name
shot at 0.47 with its gulls. The same WebGL canvas sits between room and desk. The four corners of the glass
carry the canvas and the text together. The inverse projection carries the room, so the first frame fills the window.
On a phone the glass stands above the figure. The visible viewport sets the height available to the desk.

| Offset | Picture |
|---|---|
| 0–.063 | The edge of the monitor comes into view around the apartment. |
| .063–.071 | First hold, `room` to `away`. He faces the monitor. |
| .071–.112 | The picture closes on a single upright stroke at `blink`. The original sentence and the tower open out of it. |
| .112–.120 | Second hold, `answer` to `read`. |
| .123–.150 | The hand starts at `reach`, arrives at the red key at `finger`. Cut to the other drawing at `look`. |
| .161–.170 | Last hold, `line` to `end`. The menu lands on `end`. |

Return at the opening starts the dive. In the last line, Return or E-posta yaz opens a local mail draft with
the typed text as its body. The page neither submits nor saves the text. Hovering or focusing GERİ AL lets
the little man on the tower object. Pressing it runs the reel back to zero. Reduced motion cuts between
`away`, `read`, `end` and cuts home on undo.

**Sound direction for One Key Down.** Let the street narrow to the little speaker on the desk during the pullback.
Leave a key's worth of silence at `blink`, then bring back the first keystroke under the tower. Start “My finger’s
on undo” at `reach`, land “undo” at `finger`, and put “Don’t you dare!” on the cut at `look`, as if the tiny figure
inside the monitor had shouted it. Leave the empty line quiet for as long as the visitor takes. Only an actual
press of GERİ AL earns the hard click and the rush back through the city.

## 12. Pencereler (between kaynak and final)

This replaces the dusk rest and the monitor pullback described above. All offsets are from
`W.start = K.end` in `src/districts/pencereler/score.ts`. The last kaynak camera and roofline
remain on the WebGL canvas. The runner strikes the film at .016. The facade opens on either
side of him. One reading rest (.062–.072) includes all four films. The next gesture goes
through the last window. At .144, cut on the man's back to the other desk. The lit house
returns behind the monitor's glass. From F.room the finale runs as before.

The silent loops, posters and `uykusuz.bin` live beside the clip footage. The latter is a
sequence of 69 independent RIFF WebPs from the original 1280×768 manual render, cropped
to its 1280×536 picture, 9–26 s inclusive at 4 frames per source second. The zoom starts
on the fifth exposure. No face shot or full Uykusuz movie ships. Reduced motion uses the
posters and cuts straight to the illustrated room.

Only a press sets the full movie source. The player reads the current sound choice at that
instant. Its own mute control applies to this screening. The sound lane can duck its theme
on `windows:open` and restore it on `windows:close`. Both are CustomEvents dispatched on
`window` with `detail.id` equal to `slack`, `yakamoz`, `huzur` or `gemi`. The first event
precedes playback. The second follows the return to the window, including Escape and Back.

The sea breaks above the roof first. The porthole follows, then the neighbour's tiles
and the boats. Only the lamp travels across the runner. Its two joints and light are
driven by the same progress as the facade. The first room stop uses the reel's reading
rule to catch the tail of a hard swipe. The four film windows share one hint until the
first screening in the tab. A screening dismisses the CV popover before taking focus.

The windows build, including the snow exposures, runs inside the district loading gate.


## 13. Gamachine (round 17)

Four rests: workshop, raised hand, Vesper, reading page. The request on the board is a beat inside the first swipe
(`G.prompt` to `G.release`), not a rest. The hand is one, so no swipe, however hard, carries past the fault.
The map lands at .997.
`pace.ts` gives the seconds of each beat from the names of `G`; the finger travel of the whole show is one constant (`SHOW`).
A wheel that stutters counts as a second push and runs at 1.9 film s/s: a beat has to be readable at that pace too.
The camera stays fixed from the first takeoff to `G.last`. The same function in
`src/world/crew.ts` draws both arcs. The first clips the block and drops beside it, the second ends at x = −13.5 on it.
The red handle and the middle platform travel 7.5 units left together. The last landing turns the block into a red Play key.
The steps under the return page keep the original coordinates used by the book.

Upright screens: `UPRIGHT` in `timing.ts` sets the three blocks behind one another, the first one near, the last one far;
everything that belongs to a block moves with it (`at()` in `crew.ts`, the towers in `screen.ts`). The robots are a quarter
larger and lie back a little, because the lens looks down on them. The decks stand higher.

### Sound contacts

Import `G` from `src/score.ts` (defined in `src/world/timing.ts`). All times are absolute p.
The existing key remains `KEY_T`. The sound lane owns sample choice and the old clip cues.

| Name | p | Event |
|---|---|---|
| `G.prompt`, `G.release` | .7815, .789 | Last letter of the request typed, the crew is let go |
| `G.land[0..6]` | .802, .812, .804, .807, .811, .809, .805 | Feet down in drawing order, Claude Code, Codex, Antigravity, Copilot, Cursor, OpenCode, Kimi Code |
| `G.blows[0..2]` | .813, .819, .8255 | Hammer strikes. The third seats the brick, then he runs to the deck |
| `G.seated` | .8305 | Builder down on the ground; the spectators land on the decks just before, from .8293, the last one here |
| `G.jump`, `G.miss`, `G.fall` | .8315, .8395, .843 | Takeoff, clips the block, impact on the spikes; the five flinch from `G.miss` |
| `G.hand` | .8475 | Hand goes up. Rest from `G.call` .85 to `G.wait` .8535 |
| `G.return`, `G.ready` | .8537, .8605 | Spring back, feet down on the first block |
| `G.push`, `G.fixed` | .862, .871 | Slide starts, block locks into place |
| `G.retry`, `G.safe` | .8735, .881 | Same takeoff, solid landing; the five cheer |
| `G.last`, `G.flag`, `G.play` | .888, .8945, .904 | Final leap, flag landing (the builder lands on his block at .896), PLAY |
| `G.glass`, `G.inside`, `G.back`, `G.editor` | .916, .924, .933, .949 | Skylight starts, lens inside, return, closed shutter before the editor |

In the sound: from `G.fall` to `G.return` nobody plays and only the hall is heard (`HALL`). `G.glass` to `G.back` is rain, a street and the song behind a wall. A cue with a `weight` makes whatever plays flinch, so that it is heard.

### Pictures and rebuild

- Fetch the crew chunk at .48 and gate at .765. The stage is a set of ordinary ink chunks plus cut-outs.
  The cursor pass uses the same poses. The scroll position determines their exposure, the camera,
  the hardware and the shutter. Only the muted footage loops independently while visible.
  Reduced motion cuts to work, signal, sunrise and page. It loads posters only. Frozen time also uses posters.
- With the supplied 4.3 source beside the worktree, run `node tools/crew.mjs` then
  `cwebp -lossless -m 6 shots/r18/poses.png -o public/media/gamachine/crew.webp`.
  The generator uses the owner's SVG parts and poses, plus the film's tools and airborne limbs.
  Capture .822 at 1600×1000, t=2, nav hidden for `public/stills/gamachine-crew.webp`.
- `sh tools/crew-media.sh` reads the owner's folder. The silent Vesper loop is in-engine footage.
  A2 is a test bot, A1 is a scripted rooftop path, B1 a flying camera: 4.8, 3 and 4.6 s. The glass breaks once; after the
  sunrise the loop goes on at 3.2 s (`NIGHT_AGAIN` in `screen.ts`, a keyframe), over the roofs.
  B1’s still fills the rising blocks and stands in for the film where it cannot play.
  The shutter closes before the separate 4.3 replay of other tasks from C1 and C2. This is a preview
  of the product. Those recordings show other projects. 80 counts distinct helpers across the run.
