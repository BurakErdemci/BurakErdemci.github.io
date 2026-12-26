"""The two singers at the line (Merge Conflict, the calm before the merge): green sheets from gen.sh (prompts/hush, kept in src/plates), upscaled, keyed and packed.
usage: ART=<dir with .venv and models> $ART/.venv/bin/python tools/art/hush.py [duet]
calm and breath are whole figures. voice (eyes half open, lips parted) and round (a soft oo) are only the face of the calm one, drawn again and registered on it."""
import os, sys, json, subprocess, numpy as np, cv2
from scipy import ndimage
here = os.path.dirname(os.path.abspath(__file__)); root = f'{here}/../..'; art = os.environ.get('ART', here)
out, tmp = f'{root}/public/districts/klip', f'{here}/gen/hush'; os.makedirs(tmp + '/up', exist_ok=True); sys.path.insert(0, here)
H = 1960
# Which sheets; the box of the face that is redrawn (source px) and the row under which only the lips of `round` are taken; the rows in which fingers and fist meet the line.
SPEC = {
  'blue':   {'calm': 'hush-blue-calm', 'breath': 'hush-blue-breath', 'voice': 'hush-blue-voice', 'round': 'hush-blue-round', 'face': (640, 400, 890, 760), 'lips': 590, 'palm': (590, 800), 'fist': (770, 900)},
  'orange': {'calm': 'hush-orange-calm', 'breath': 'hush-orange-breath', 'voice': 'hush-orange-voice', 'round': 'hush-orange-round', 'face': (150, 340, 420, 700), 'lips': 530, 'palm': (570, 790), 'fist': (740, 850)},
}
def big(n):
    f = f'{tmp}/up/{n}.png'; src = f'{here}/src/plates/{n}.webp'
    if not os.path.exists(f) or os.path.getmtime(f) < os.path.getmtime(src): cv2.imwrite(f'{tmp}/{n}.png', cv2.imread(src)); subprocess.run([sys.executable, f'{art}/upscale.py', f'{tmp}/up', f'{tmp}/{n}.png'], check=True)
    return cv2.imread(f)
def key(im):
    f = im.astype(np.float32); b, g, r = f[..., 0], f[..., 1], f[..., 2]; over = g - np.maximum(r, b)
    a = 1 - np.clip((over - 20) / 150, 0, 1); f[..., 1] = np.minimum(g, np.maximum(r, b))
    lab, k = ndimage.label(a > .5); size = ndimage.sum(a > .5, lab, range(1, k + 1)); a[np.isin(lab, 1 + np.where(size < 300)[0])] = 0
    i = ndimage.distance_transform_edt(a < .96, return_distances=False, return_indices=True); return f[i[0], i[1]], a
def pack(n, rgb, a, w, h, q, pad=True):
    im = cv2.resize(np.dstack([rgb, a * 255]), (w, h), interpolation=cv2.INTER_AREA)
    if pad: im[:3, :, 3] = 0; im[:, :3, 3] = 0; im[:, -3:, 3] = 0
    cv2.imwrite(f'{tmp}/{n}.png', np.clip(im + .5, 0, 255).astype(np.uint8))
    subprocess.run(['cwebp', '-quiet', '-q', str(q), '-alpha_q', '88', '-m', '6', '-sharp_yuv', f'{tmp}/{n}.png', '-o', f'{out}/{n}.webp'], check=True); print(n, w, h, os.path.getsize(f'{out}/{n}.webp') // 1024, 'KB')
book = {}
only = sys.argv[1:]
for c, s in SPEC.items() if only != ['duet'] else []:
    calm = big(s['calm']); k = H / calm.shape[0]; W = round(calm.shape[1] * k); rgb, a = key(calm)
    def touch(a, rows): ys, xs = np.where(a[2 * rows[0]:2 * rows[1]] > .5); return [round(float(np.percentile(xs, 99.95) if c == 'blue' else np.percentile(xs, .05)) * k, 1), round((rows[0] + rows[1]) * k, 1)]
    pack(f'hush-{c}', rgb, a, W, H, 70); b, ba = key(big(s['breath'])); pack(f'hush-{c}-breath', b, ba, W, H, 66)
    x0, y0, x1, y1 = [2 * q for q in s['face']]; w, h = round((x1 - x0) * k), round((y1 - y0) * k); book[c] = {'size': [W, H], 'palm': touch(a, s['palm']), 'fist': touch(ba, s['fist']), 'face': [round(x0 * k, 1), round(y0 * k, 1), w, h]}
    g = lambda i: cv2.cvtColor(i, cv2.COLOR_BGR2GRAY).astype(np.float32); p = 160; box = np.s_[max(0, y0 - p):y1 + p, max(0, x0 - p):x1 + p]
    for n in ('voice', 'round'):
        # A redrawn face never sits on the very same pixels: line it up on what did not change.
        v = big(s[n]); cc, m = cv2.findTransformECC(g(calm)[box], g(v)[box], np.eye(2, 3, dtype=np.float32), cv2.MOTION_AFFINE, (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 200, 1e-6), None, 5); print(c, n, 'lies on calm', round(float(cc), 4), m.round(3).tolist())
        full = calm.copy(); full[box] = cv2.warpAffine(v[box], m, (calm[box].shape[1], calm[box].shape[0]), flags=cv2.INTER_LANCZOS4 | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
        if n == 'round': full[:2 * s['lips']] = calm[:2 * s['lips']]
        f, fa = key(full[y0:y1, x0:x1]); pack(f'hush-{c}-{n}', f, fa, w, h, 84, False)
# The merged picture: three more drawings of each face, as whole pieces of the picture and not as paint over it. Corner of the sheet in the big cut-out, the box that travels, and the outline of the face in sheet px.
DUET = {
  'blue':   ((1540, 940), [(250, 250), (560, 195), (735, 250), (765, 420), (775, 560), (715, 700), (560, 790), (430, 760), (330, 560), (290, 420)]),
  'orange': ((300, 306), [(215, 300), (330, 215), (470, 190), (590, 250), (640, 400), (650, 560), (590, 720), (470, 800), (330, 760), (235, 620), (200, 450)]),
}
for c, ((bx, by), poly) in DUET.items():
    im = cv2.imread(f'{out}/duet-{c}2.webp', cv2.IMREAD_UNCHANGED); X, Y = bx - 172, by - 192; sheet = np.zeros((1024, 1024, 4), np.uint8); part = im[max(0, Y):Y + 1024, max(0, X):X + 1024]; sheet[max(0, -Y):max(0, -Y) + part.shape[0], max(0, -X):max(0, -X) + part.shape[1]] = part
    al = sheet[..., 3:] / 255.; flat = (sheet[..., :3] * al + np.array([0, 255, 0]) * (1 - al)).astype(np.uint8); g = lambda i: cv2.cvtColor(i, cv2.COLOR_BGR2GRAY).astype(np.float32)
    m = np.zeros((1024, 1024), np.uint8); cv2.fillPoly(m, [np.array(poly)], 255); m = cv2.GaussianBlur(cv2.erode(m, np.ones((9, 9))), (0, 0), 3)[..., None] / 255.; rows = []
    look = np.full((1024, 1024), 255, np.uint8); cv2.fillPoly(look, [np.array(poly)], 0)
    for n in ('shut', 'half', 'breath'):
        v = cv2.imread(f'{here}/src/plates/duet-{c}-{n}.webp'); v = cv2.resize(v, (1024, 1024), interpolation=cv2.INTER_AREA)
        # Lined up on hair and jewellery, not on the face that was changed.
        cc, w = cv2.findTransformECC(g(flat), g(v), np.eye(2, 3, dtype=np.float32), cv2.MOTION_AFFINE, (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 300, 1e-6), look, 5); print('duet', c, n, round(float(cc), 4), w.round(3).tolist())
        f, a = key(cv2.warpAffine(v, w, (1024, 1024), flags=cv2.INTER_LANCZOS4 | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)); a = a[..., None]; old = sheet[..., :3].astype(np.float32); oa = al
        A = a * m + oa * (1 - m); rgb = (f * a * m + old * oa * (1 - m)) / np.maximum(A, 1e-3); solid = A[..., 0] > .02; i = ndimage.distance_transform_edt(~solid, return_distances=False, return_indices=True); rows.append((rgb[i[0], i[1]], A[..., 0]))
    rows = [(r[192:832, 172:852], q[192:832, 172:852]) for r, q in rows]; pack(f'duet-{c}-faces', np.vstack([r for r, _ in rows]), np.vstack([q for _, q in rows]), 544, 1536, 80, False)
if book: json.dump(book, open(f'{root}/src/districts/clips/hush.json', 'w'), separators=(',', ':')); print(book)
