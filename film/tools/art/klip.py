"""Cut-outs of the clips district: owner's own layers (music-video-lab, MIT) upscaled and packed to public/districts/klip.
usage: tools/art/.venv/bin/python tools/art/klip.py [name...]   (reads ref/clips/layers, needs models/anime6b.pth)
       ... klip.py pair   the girl of You're Absolutely Wrong, twice in one pose (reads ref/yaw-repo/stil/rig)"""
import os, sys, json, subprocess, numpy as np, cv2
from scipy import ndimage
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, '../..')
src, out, tmp = f'{root}/ref/clips/layers', f'{root}/public/districts/klip', f'{here}/gen/klip'
os.makedirs(out, exist_ok=True); os.makedirs(tmp + '/in', exist_ok=True); os.makedirs(tmp + '/up', exist_ok=True)
# name: file, crop box in source px (or None), height of the result in px, webp quality
JOBS = {
  'boss':   ('v-G44', None, 1900, 80),
  'head':   ('v-G43', (350, 0, 1165, 710), 1100, 80),
  'claw':   ('v-G43', (0, 380, 604, 1000), 900, 80),
  'knight': ('v-G07-1', 'first', 700, 78),
  'banner': ('v-G08-1', None, 900, 78),
  'pillar': ('v-G09-1', None, 1500, 74),
  'heap':   ('v-G10', None, 560, 74),
  'blue1':  ('m-BC1', None, 1350, 80), 'orange1': ('m-OC1', None, 1350, 80),
  'blue2':  ('m-BS1', None, 1350, 80), 'orange2': ('m-OS1', None, 1250, 80),
}
def pair():
    """Two full figures drawn on white in the same pose. They share one crop, so one can stand exactly under the other."""
    rig = f'{root}/ref/yaw-repo/stil/rig'; im = {n: cv2.imread(f'{rig}/{f}.png') for n, f in (('sweet', 'r1-tatli-tamboy'), ('wrong', 'r3-ofke-tamboy'))}
    # A third face for one blink: closed lids of the same rig, laid over the open eyes.
    shut = im['sweet'].astype(np.float32)
    for part, cx, cy in (('eye_b_l', 451, 232), ('eye_b_r', 565, 225)):
        e = cv2.imread(f'{rig}/parts/tatli/{part}.png', cv2.IMREAD_UNCHANGED); e = cv2.resize(e, None, fx=0.84, fy=0.84, interpolation=cv2.INTER_AREA).astype(np.float32); h, w = e.shape[:2]; x, y = cx - w // 2, cy - h // 2
        a = cv2.GaussianBlur(cv2.erode((e[:, :, 3] > 200).astype(np.float32), np.ones((5, 5))), (0, 0), 1.6)[..., None]; shut[y:y + h, x:x + w] = shut[y:y + h, x:x + w] * (1 - a) + e[:, :, :3] * a
    im['shut'] = shut.astype(np.uint8)
    for n in im: cv2.imwrite(f'{tmp}/in/{n}.png', im[n])
    subprocess.run([sys.executable, f'{here}/upscale.py', f'{tmp}/up', *[f'{tmp}/in/{n}.png' for n in im]], check=True)
    big = {n: cv2.imread(f'{tmp}/up/{n}.png') for n in im}; mask = {}
    for n in ('sweet', 'wrong'):
        lab, k = ndimage.label(big[n].min(2) >= 247); solid = lab != lab[5, 5]
        for i, s in enumerate(ndimage.find_objects(lab)):
            # Paper seen through loops of hair is paper; the white of her eyes, socks and shoes is not.
            y, x = s[0].start // 2, s[1].start // 2
            if y < 335 and (x < 385 or x > 660 or y < 30) and np.sum(lab[s] == i + 1) > 60 and big[n][s][lab[s] == i + 1][:, 1].mean() > 253.4: solid[s] &= lab[s] != i + 1
        mask[n] = cv2.erode(solid.astype(np.uint8), np.ones((3, 3)))
    ys, xs = np.where(mask['sweet'] | mask['wrong']); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1; H = 1700; k = H / (y1 - y0); W = round((x1 - x0) * k); p = 34
    for n, q in (('sweet', 82), ('wrong', 80), ('shut', 84)):
        m = mask['sweet' if n == 'shut' else n]; rgb = big[n]; idx = ndimage.distance_transform_edt(cv2.erode(m, np.ones((3, 3))) == 0, return_distances=False, return_indices=True); rgb = rgb[idx[0], idx[1]]
        o = cv2.resize(np.dstack([rgb, m * 255])[y0:y1, x0:x1], (W, H), interpolation=cv2.INTER_AREA); o = cv2.copyMakeBorder(o, p, p, p, p, cv2.BORDER_REPLICATE); o[:p, :, 3] = o[-p:, :, 3] = 0; o[:, :p, 3] = o[:, -p:, 3] = 0
        # Only the eyes of the blink travel. Kept in step with SHUT in districts/clips/wrong.ts.
        if n == 'shut': a, b, c, d = [round(v) for v in ((405 * 2 - x0) * k + p, (180 * 2 - y0) * k + p, (612 * 2 - x0) * k + p, (275 * 2 - y0) * k + p)]; print('SHUT', [a / o.shape[1], b / o.shape[0], c / o.shape[1], d / o.shape[0]]); o = o[b:d, a:c]
        cv2.imwrite(f'{tmp}/{n}.png', o); subprocess.run(['cwebp', '-quiet', '-q', str(q), '-alpha_q', '90', '-m', '6', f'{tmp}/{n}.png', '-o', f'{out}/{n}.webp'], check=True); print(n, o.shape, os.path.getsize(f'{out}/{n}.webp') // 1024, 'KB')

only = sys.argv[1:]
if only == ['pair']: pair(); sys.exit()
cut = {}
for n, (f, box, h, q) in JOBS.items():
    if only and n not in only: continue
    im = cv2.imread(f'{src}/{f}.png', cv2.IMREAD_UNCHANGED)
    if box == 'first':
        lab, k = ndimage.label(im[:, :, 3] > 40); sizes = ndimage.sum(im[:, :, 3] > 40, lab, range(1, k + 1)); print(n, 'parts', k)
        im = im[:, :310].copy()
    elif box: x0, y0, x1, y1 = box; im = im[y0:y1, x0:x1].copy()
    a = im[:, :, 3]
    if n in ('head', 'claw'):  # neighbours share the sheet: keep the largest body
        lab, k = ndimage.label(a > 30); s = ndimage.sum(np.ones_like(a), lab, range(1, k + 1)); keep = ndimage.binary_dilation(lab == 1 + int(np.argmax(s)), iterations=2); a = a * keep
    ys, xs = np.where(a > 20); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    rgb, a = im[y0:y1, x0:x1, :3], a[y0:y1, x0:x1]
    # Colour runs on under the edge, so scaling never mixes in the matte.
    idx = ndimage.distance_transform_edt(a < 200, return_distances=False, return_indices=True); rgb = rgb[idx[0], idx[1]]
    cv2.imwrite(f'{tmp}/in/{n}.png', rgb); cv2.imwrite(f'{tmp}/in/{n}-a.png', cv2.merge([a, a, a])); cut[n] = (h, q)
if cut:
    todo = [f'{tmp}/in/{n}{s}.png' for n in cut for s in ('', '-a') if not os.path.exists(f'{tmp}/up/{n}{s}.png')]
    if todo: subprocess.run([sys.executable, f'{here}/upscale.py', f'{tmp}/up', *todo], check=True)
size = json.load(open(f'{out}/sprites.json')) if os.path.exists(f'{out}/sprites.json') else {}
for n, (h, q) in cut.items():
    rgb, a = cv2.imread(f'{tmp}/up/{n}.png'), cv2.imread(f'{tmp}/up/{n}-a.png')[:, :, 0]
    w = round(rgb.shape[1] * h / rgb.shape[0])
    a = np.clip((a.astype(np.float32) - 60) / 135, 0, 1) * 255
    im = cv2.resize(np.dstack([rgb, a.astype(np.uint8)]), (w, h), interpolation=cv2.INTER_AREA)
    # A clear rim, or the outline drawn in the shader would be cut off at the frame.
    p = round(h * 0.02); im = cv2.copyMakeBorder(im, p, p, p, p, cv2.BORDER_REPLICATE); im[:p, :, 3] = im[-p:, :, 3] = 0; im[:, :p, 3] = im[:, -p:, 3] = 0
    cv2.imwrite(f'{tmp}/{n}.png', im); subprocess.run(['cwebp', '-quiet', '-q', str(q), '-alpha_q', '90', '-m', '6', f'{tmp}/{n}.png', '-o', f'{out}/{n}.webp'], check=True)
    size[n] = [im.shape[1], im.shape[0]]; print(n, size[n], os.path.getsize(f'{out}/{n}.webp') // 1024, 'KB')
json.dump(size, open(f'{out}/sprites.json', 'w'))
