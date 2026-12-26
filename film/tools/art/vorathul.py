"""Vorathul's key drawings for the fight (round 19): green plates in src/vorathul -> public/districts/klip/v-*.webp.
usage: .venv/bin/python vorathul.py [name...]            cut, trim, pack
       .venv/bin/python vorathul.py plate name file.png  store a new drawing as a plate, its colours pulled flat
Prints the lines for POSES in src/districts/clips/fighter.ts: size of the file and where the plate's ground point went.
The drawings come from the owner's kneeling layer (ref/clips/layers/v-G44) with prompts/vorathul/_common.txt + <name>.txt."""
import os, subprocess, sys, tempfile
import cv2, numpy as np
from keying import key_green
here = os.path.dirname(os.path.abspath(__file__)); src, out = f'{here}/src/vorathul', os.path.join(here, '../../public/districts/klip')
INK, BONE, VIOLET, GREEN = np.array([10, 8, 7.]), np.array([246, 231, 205.]), np.array([144, 44, 248.]), np.array([0, 255, 0.])
# height in px of the whole plate after scaling, webp quality. The picture is as sharp as the figure stands big on a 1440 screen at double density.
JOBS = {'rise': 1000, 'wind': 1080, 'slam': 1536, 'cock': 1000, 'sweep': 1000, 'look': 1000, 'arm': 1100, 'guard': 960, 'horn': 960, 'last-try': 960, 'knee': 960, 'struck': 960, 'topple': 860, 'down': None, 'sword': 1000, 'arc': 760}
Q = 62

def flat(c):
    """The model leaves paper noise in its flat colours. Black stays black, violet is his violet; edges keep their blend."""
    c = c.astype(np.float64); mx, mn = c.max(2), c.min(2); green = c[..., 1] - np.maximum(c[..., 0], c[..., 2])
    vio = np.clip((c[..., 2] - c[..., 1] - 20) / 90, 0, 1)[..., None]; light = np.clip((c[..., 1] - 58) / 150, 0, 1)[..., None]
    o = INK * (1 - light) + BONE * light; o = o * (1 - vio) + (INK * (1 - np.clip((mx - 60) / 150, 0, 1))[..., None] + VIOLET * np.clip((mx - 60) / 150, 0, 1)[..., None]) * vio
    g = np.clip(green / 40, 0, 1)[..., None]; o = o * (1 - g) + c * g
    return np.where(green[..., None] > 205, GREEN, o)

if sys.argv[1:2] == ['plate']:
    n, f = sys.argv[2:]; os.makedirs(src, exist_ok=True)
    im = flat(cv2.imread(f, cv2.IMREAD_COLOR)[:, :, ::-1]); t = tempfile.mktemp('.png'); cv2.imwrite(t, np.clip(im + .5, 0, 255).astype(np.uint8)[:, :, ::-1])
    subprocess.run(['cwebp', '-quiet', '-lossless', '-m', '6', t, '-o', f'{src}/{n}.webp'], check=True); os.remove(t); print(n, os.path.getsize(f'{src}/{n}.webp') // 1024, 'KB'); sys.exit()

total = 0
for n, H in JOBS.items():
    if sys.argv[1:] and n not in sys.argv[1:]: continue
    c = cv2.imread(f'{src}/{n}.webp', cv2.IMREAD_COLOR)[:, :, ::-1].astype(np.float32); h, w = c.shape[:2]; k = (H or h) / h
    rgb, a = key_green(c)
    # Bone on a cream sky has no edge: where the blade ends in the open it gets a line of ink, like the crossguard has.
    if n != 'arc':
        edge = 1 - np.clip((cv2.distanceTransform((a > .5).astype(np.uint8), cv2.DIST_L2, 5) - 2.6) / 1.4, 0, 1); edge[a < .02] = 1
        rgb = rgb * (1 - edge[..., None]) + INK.astype(np.float32) * edge[..., None]
    ys, xs = np.where(a > .1); p = 6; x0, x1, y0, y1 = max(0, xs.min() - p), min(w, xs.max() + p), max(0, ys.min() - p), min(h, ys.max() + p)
    im = np.dstack([rgb, a * 255])[y0:y1, x0:x1].astype(np.float32); W2, H2 = round(im.shape[1] * k), round(im.shape[0] * k)
    im = cv2.resize(im, (W2, H2), interpolation=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC); im = np.clip(im, 0, 255); im[[0, -1], :, 3] = 0; im[:, [0, -1], 3] = 0
    t = tempfile.mktemp('.png'); cv2.imwrite(t, im[:, :, [2, 1, 0, 3]].astype(np.uint8)); f = f'{out}/v-{n}.webp'
    subprocess.run(['cwebp', '-quiet', '-preset', 'drawing', '-sharp_yuv', '-q', str(Q), '-alpha_q', '80', '-m', '6', t, '-o', f], check=True); os.remove(t)
    b = os.path.getsize(f); total += b
    print(f"{n:9} plate {w}x{h} box {x0},{y0},{x1},{y1} file {W2}x{H2} {b // 1024} KB")
print('total', total // 1024, 'KB')
