"""Runner sprites: key the pose plates, snap them to flat inks, put feet on one baseline, pack.
STAGE=dir writes the WebP sheets there instead of public/art/runner.
`runner.py kart` and `runner.py face` build only their own sheet and leave the others untouched."""
import os, sys, json, cv2, numpy as np
from scipy import ndimage as ndi
from keying import key_green
OUT = os.environ.get('STAGE', '../../public/art/runner'); os.makedirs(OUT, exist_ok=True); os.makedirs('src/runner', exist_ok=True)
BODY = 512                                   # standing height in the sheet, sole to hair, in px
INK = np.float32([(10, 10, 10), (42, 42, 44), (74, 74, 79), (201, 199, 192), (216, 207, 194), (232, 0, 28), (244, 241, 234)])
BLACK, FOLD, JACKET, WOOL, SKIN, RED, WHITE = range(7)
RIM = 2.2                                    # extra sticker edge in sheet px: the border is about 7 px, 1.6 px when he is 120 px tall
def snap(rgb, warm):
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]; L = rgb.max(2); M = rgb.mean(2)
    lab = np.select([(np.maximum(g, b) < .5 * r) & (r > 70), M < 24, M < 57, M < 135, (r - b > warm) & (L > 150), L < 222], [RED, BLACK, FOLD, JACKET, SKIN, WOOL], WHITE)
    # an antialiased black/white join passes through grey: majority vote eats those fringes, real lines are wider
    for s in (2.0, 1.4):
        lab = np.stack([cv2.GaussianBlur((lab == i).astype(np.float32), (0, 0), s) for i in range(7)], 2).argmax(2)
    return lab
def main_blob(a):
    lb, n = ndi.label(a > .3); sz = np.bincount(lb.ravel()); sz[0] = 0
    return a * ndi.binary_dilation(lb == sz.argmax(), iterations=6)
def soles(lab, solid):
    body = solid & (lab == BLACK); b = np.where(body.any(1))[0].max(); xs = np.where(body[b - 90:b + 1].any(0))[0]; return xs.min(), xs.max(), b
R = lambda n, a, b: [f'{n}-{i}' for i in range(a, b)]
SHEETS = {   # cols, rows, body height in plate px (as in guides.py), warmth that separates skin from shoe, x offset of the hips, names
    'run-side-a': (2, 2, 430, 38, 0, R('run-side', 0, 4)), 'run-side-b': (2, 2, 430, 43, 0, R('run-side', 4, 8)),
    'run-back-a': (2, 2, 430, 38, 0, R('run-back', 0, 4)), 'run-back-b': (2, 2, 430, 43, 0, R('run-back', 4, 8)),
    'leap': (3, 2, 400, 38, 0, ['leap-takeoff', 'leap-stretch', 'leap-tuck', 'leap-fall', 'leap-land', 'leap-rise']),
    'ride': (4, 2, 400, 34, -18, R('ride-back', 0, 4) + R('ride-side', 0, 4)),
    'acts': (3, 2, 400, 42, 0, ['perch-0', 'perch-1', 'stomp-up', 'stomp-hit', 'stomp-rise', 'stomp-proud'])}
FEET = {'leap-land', 'leap-rise', 'perch-0', 'perch-1', 'stomp-hit', 'stomp-rise', 'stomp-proud'} | set(R('ride-back', 0, 4) + R('ride-side', 0, 4))
KART = sys.argv[1:] == ['kart']; FACE = sys.argv[1:] == ['face']
if FACE: UP = ['face-up', 'face-up-1', 'face-up-2']; SHEETS = {'face-up': (3, 1, 920, 38, 0, UP)}; FEET = set(UP)
LINE = {}                                    # sprite -> (y of the cockpit rim in its cell, cut there?) in plate px, from guides_kart.py
if KART:
    J = lambda *k: [f'jump-in-{i}' if i in k else None for i in range(3)]
    SHEETS = {'jump-in-2': (3, 1, 500, 38, 0, J(0, 1)), 'jump-in-1': (3, 1, 500, 38, 0, J(2)),
              'drive-back-2': (2, 2, 620, 38, 0, R('drive-back', 0, 4)), 'drive-side-1': (2, 2, 620, 38, 0, R('drive-side', 0, 4))}
    LINE = {**{f'jump-in-{i}': (694, i == 2) for i in range(3)}, **{n: (442, True) for n in R('drive-back', 0, 4) + R('drive-side', 0, 4)}}
sprites = {}; EDGE = {}; P = 160
for sh, (cols, rows, bh, warm, off, names) in SHEETS.items():
    big = cv2.imread(f'gen/up4/runner-{sh}.png')[:, :, ::-1].astype(np.float32); f = BODY / bh / 4; cw, ch = 6144 // cols, 4096 // rows; got = []
    if sh.startswith('run-back'): big[..., 1] -= 14          # these two plates came back with a green cast
    if sh == 'run-side-a': big[3946:4000, 940:1030] = (0, 250, 0)      # a scrap of the guide's ground line under the toe
    if KART or FACE:                          # neutralise the green cast some plates come back with
        L_ = big.max(2); m_ = (L_ > 55) & (L_ < 100) & (big[..., 1] - np.maximum(big[..., 0], big[..., 2]) < 25); cast = float(np.median((big[..., 1] - np.maximum(big[..., 0], big[..., 2]))[m_])); print(sh, 'green cast', cast)
        if cast > 2: big[..., 1] -= cast
    A = key_green(big)
    lb, _ = ndi.label(cv2.resize(A[1], None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA) > .3); size = np.bincount(lb.ravel()); size[0] = 0
    com = ndi.center_of_mass(lb > 0, lb, range(len(size)))
    for i, nm in enumerate(names):
        if nm is None: continue
        c, r = i % cols, i // cols                # a reaching hand may cross the cell line, so take the whole figure, not the cell
        own = [k for k in range(1, len(size)) if size[k] > 2000 and int(com[k][1] // (cw / 4)) == c and int(com[k][0] // (ch / 4)) == r]
        m = cv2.resize(np.isin(lb, [max(own, key=lambda k: size[k])]).astype(np.uint8), None, fx=4, fy=4, interpolation=0); m = ndi.binary_dilation(m, iterations=8)
        ys, xs = np.where(m); y0, y1, x0, x1 = max(ys.min() - P, 0), ys.max() + P, max(xs.min() - P, 0), xs.max() + P
        rgb = A[0][y0:y1, x0:x1]; a = (A[1] * m)[y0:y1, x0:x1]
        pt, pl = P - (ys.min() - y0), P - (xs.min() - x0); hh, ww = ys.max() - ys.min() + 2 * P, xs.max() - xs.min() + 2 * P
        rgb = cv2.copyMakeBorder(rgb, pt, max(hh - pt - rgb.shape[0], 0), pl, max(ww - pl - rgb.shape[1], 0), cv2.BORDER_REPLICATE); a = cv2.copyMakeBorder(a, pt, max(hh - pt - a.shape[0], 0), pl, max(ww - pl - a.shape[1], 0), cv2.BORDER_CONSTANT)
        ox, oy = xs.min() - P - c * cw, ys.min() - P - r * ch          # figure origin inside its cell
        solid = a > .5; lab = snap(rgb, warm); lab[~solid] = WHITE; s0, s1, b = soles(lab, solid)
        cut = LINE.get(nm, (0, False)); rim_y = None
        if LINE:
            rim_y = np.where(solid.sum(1) > 60)[0].max() + 1 if cut[1] else cut[0] * 4 - oy        # a cut figure ends at the rim by itself: trust the drawing
            if cut[1]: rim_y -= 14; solid[rim_y:] = False
        g_ = (b - np.arange(lab.shape[0]))[:, None] * f / BODY                   # height above the lowest sole, in bodies
        light = np.isin(lab, (WHITE, SKIN, WOOL)) & ndi.binary_erosion(solid, iterations=22); lc, n = ndi.label(light); tot = np.bincount(lc.ravel(), minlength=n + 1); wh = np.bincount(lc[lab == WHITE], minlength=n + 1)
        shoe = wh > (.3 if KART else .1) * tot; shoe[0] = False; lab[shoe[lc] & (g_ < .45) & (not cut[1])] = WHITE             # shaded shoes are white shoes
        if nm != 'leap-land' and not KART: lab[(g_ < (.36 if sh.startswith('run-back') else .2)) & np.isin(lab, (SKIN, WOOL))] = WHITE
        got.append(dict(nm=nm, lab=lab, solid=solid, hip=cw / 2 + off * 4 - ox, s0=s0, s1=s1, b=b, oy=oy, rim=rim_y, cut=cut[1]))
    line = np.median([g['b'] + g['oy'] for g in got[1:2]]) if sh.startswith('run') else None      # the run: one ground line, from mid-stance
    for g in got:
        lab, solid, nm = g['lab'], g['solid'], g['nm']; do = ndi.distance_transform_edt(~solid); full = np.clip(RIM / f + .5 - do, 0, 1)
        if g['cut']: full[g['rim']:] = 0
        hole, _ = ndi.label(full < .5); hs = np.bincount(hole.ravel()); tiny = hs < 90 / f / f; tiny[0] = False
        full = np.where(ndi.binary_dilation(tiny[hole], iterations=3), 1, full)                    # pinholes sparkle when he is small
        h, w = lab.shape; sz = (round(w * f), round(h * f)); q = lambda im: cv2.resize(im.astype(np.float32), sz, interpolation=cv2.INTER_AREA)
        px = (g['s0'] + g['s1']) / 2 if nm in FEET else g['hip']; py = (line - g['oy']) if line is not None else g['b']
        if g['rim'] is not None: px, py = g['hip'], g['rim']                                    # kart poses: pivot = seat centre on the rim line
        if line is not None and nm[-1] in '37':      # both flight poses peak at the same height, a clear hop but not a jolt
            py = (np.where((lab == BLACK).any(1))[0][0] * f + (508 if 'side' in nm else 516)) / f
        sprites[nm] = (q(INK[lab]), q(full), px * f, py * f)
        top = np.where((lab == BLACK).any(1))[0][0]
        EDGE[nm] = ((g['s0'] - g['hip']) * f, (g['s1'] - g['hip']) * f)
        print(f"{nm:14s} hair {top * f - py * f:7.1f}  sole {(g['s0'] + g['s1']) / 2 * f - g['hip'] * f:7.1f} {g['b'] * f - py * f:6.1f}")
if not KART and not FACE:
  st = [v for h in (0, 4) for v in (EDGE[f'run-side-{h}'][0] - EDGE[f'run-side-{h + 1}'][0], EDGE[f'run-side-{h + 1}'][1] - EDGE[f'run-side-{h + 2}'][1])]
  print('planted foot travel per pose (heel to heel, toe to toe):', np.round(st, 1), 'stride', round(8 * np.mean(st) / BODY, 3))
def crop(s):
    c, a, px, py = s; ys, xs = np.where(a > .01); y0, y1, x0, x1 = ys.min() - 1, ys.max() + 2, xs.min() - 1, xs.max() + 2
    return c[y0:y1, x0:x1], a[y0:y1, x0:x1], px - x0, py - y0
frames, sheets = {}, {}
GROUPS = {'kart': list(sprites)} if KART else {'face': list(sprites)} if FACE else {'run': [n for n in sprites if n.startswith('run')], 'acts': [n for n in sprites if not n.startswith('run')]}
PACK = json.load(open('src/runner/packed.json')) if os.path.exists('src/runner/packed.json') else dict(sheets={}, frames={})
for si, (sn, names) in enumerate(GROUPS.items()):
    if KART: si = 2
    if FACE: si = 3
    items = sorted([(n, *crop(sprites[n])) for n in names], key=lambda t: -t[2].shape[0]); W = (sum(t[2].shape[1] + 4 for t in items) + 5) // 4 * 4 if FACE else 2048; x = y = 2; rowh = 0; pos = {}
    for n, c, a, px, py in items:
        h, w = a.shape
        if x + w + 2 > W: x = 2; y += rowh + 4; rowh = 0
        pos[n] = (x, y); x += w + 4; rowh = max(rowh, h)
    H = (y + rowh + 5) // 4 * 4; im = np.zeros((H, W, 4), np.uint8); im[..., :3] = INK[WHITE].astype(np.uint8)[::-1]
    for n, c, a, px, py in items:
        x, y = pos[n]; h, w = a.shape; im[y:y + h, x:x + w] = np.dstack([c[:, :, ::-1], a * 255]).round().clip(0, 255)
        frames[n] = [x, y, w, h, round(float(px), 1), round(float(py), 1), si]
    cv2.imwrite(f'src/runner/runner-{sn}.png', im)
    os.system(f'cwebp -quiet -preset drawing -m 6 -q {os.environ.get("Q", "68")} -sharp_yuv -alpha_q 80 src/runner/runner-{sn}.png -o {OUT}/runner-{sn}.webp')
    sheets[sn] = {'src': f'runner-{sn}.webp', 'size': [W, H]}; print(sn, W, H, os.path.getsize(f'{OUT}/runner-{sn}.webp') // 1024, 'KB')
for k, new in (('sheets', sheets), ('frames', frames)): PACK[k] = {**PACK[k], **new}
if FACE: PACK['sheets']['face']['lazy'] = True
if KART: PACK['sheets']['kart']['lazy'] = True; PACK['cut'] = [n for n in sprites if LINE[n][1]]
json.dump(PACK, open('src/runner/packed.json', 'w'))
