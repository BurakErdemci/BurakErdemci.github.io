"""The night street of Her Sabah Bastan: the owner's own drawings (music-video-lab, MIT) packed for the wave.
Usage: tools/art/.venv/bin/python tools/art/night.py <path to her-sabah-bastan/video/public>
Writes public/districts/klip/night/*.webp and src/districts/clips/night/cast.json."""
import json, pathlib, sys
from PIL import Image

src = pathlib.Path(sys.argv[1])
root = pathlib.Path(__file__).resolve().parents[2]
out = root / 'public/districts/klip/night'
out.mkdir(parents=True, exist_ok=True)

# name: file, scale, foot (x, y of the ground under him, in px of the original)
CAST = {
    'run3': ('living/p4/h-run3', .78, (430, 872)), 'swept': ('living/p4/a-swept', .9, (505, 449)), 'run2': ('living/p4/h-run2', .78, (400, 882)),
    'run1': ('living/p4/h-run1', .78, (410, 855)), 'leap': ('living/p4/h-leap', .85, (375, 886)), 'arun': ('living/p4/a-run', .5, (440, 815)),
    'give': ('poses/h04-el-uzatma', .8, (75, 798)), 'hail1': ('living/ai-wave-a', .8, (200, 893)), 'hail2': ('living/ai-wave-b', .8, (185, 893)),
    'stand': ('living/ai-stand', .8, (80, 893)), 'lamp': ('living/p3/st-lamp', .7, (86, 892)), 'tree': ('living/p3/st-tree', .62, (373, 893)),
}
W, GAP = 2048, 10
ims = {k: Image.open(src / (f + '.png')).convert('RGBA') for k, (f, _, _) in CAST.items()}
ims = {k: im.resize((round(im.width * CAST[k][1]), round(im.height * CAST[k][1])), Image.LANCZOS) for k, im in ims.items()}
x = y = GAP; row = 0; rect = {}
for k in sorted(ims, key=lambda k: -ims[k].height):
    im = ims[k]
    if x + im.width + GAP > W: x, y, row = GAP, y + row + GAP, 0
    rect[k] = (x, y); x += im.width + GAP; row = max(row, im.height)
H = (y + row + GAP + 3) // 4 * 4
sheet = Image.new('RGBA', (W, H))
for k, (a, b) in rect.items(): sheet.paste(ims[k], (a, b))
sheet.save(out / 'cast.webp', quality=82, alpha_quality=90, method=6)
cast = {k: [*rect[k], *ims[k].size, round(CAST[k][2][0] * CAST[k][1], 1), round(CAST[k][2][1] * CAST[k][1], 1)] for k in CAST}

def save(im, name, q): im.save(out / name, quality=q, alpha_quality=85, method=6)
for s in 'ab': save(Image.open(src / f'living/p3/st-shops-{s}.png').convert('RGBA'), f'shops-{s}.webp', 72)
# Only what is seen through the open door.
save(Image.open(src / 'living/p4/bus-door.png').convert('RGB').crop((528, 58, 1143, 822)), 'door.webp', 76)
(root / 'src/districts/clips/night').mkdir(exist_ok=True)
(root / 'src/districts/clips/night/cast.json').write_text(json.dumps({'size': [W, H], 'rect': cast}, separators=(',', ':')) + '\n')
print(H, {f.name: f.stat().st_size for f in out.iterdir()})
