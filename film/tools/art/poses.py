"""Key poses of the drawn people (You're Absolutely Wrong, the roofs of Merge Conflict): cut out, scaled to the figure
they are swapped with, the two pastel pieces of the shell glued on, packed to public/districts/klip/pose-*.webp.
Numbers for the film go to src/districts/clips/poses.json.
usage: poses.py [name...]   (reads gen/<name>/<name>.png from gen.sh; ART=<dir with .venv and models> for the upscaler)"""
import os, sys, json, subprocess, numpy as np, cv2
from scipy import ndimage
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, '../..'); art = os.environ.get('ART', here)
out, tmp, book = f'{root}/public/districts/klip', f'{here}/gen/poses', f'{root}/src/districts/clips/poses.json'
os.makedirs(tmp + '/up', exist_ok=True)
K = 2
from poses_spec import POSES, FAMILY

def raw(n): return f'{here}/gen/{n}/{n}.png'
def big(n):
    """Twice as many pixels, flat cel edges kept."""
    f = f'{tmp}/up/{n}.png'
    if not os.path.exists(f) or os.path.getmtime(f) < os.path.getmtime(raw(n)):
        subprocess.run([sys.executable, f'{art}/upscale.py', f'{tmp}/up', raw(n)], check=True, env={**os.environ, 'K': '2'}, stdout=subprocess.DEVNULL)
    return cv2.imread(f)
def matte(im, key, air, erase=(), ink=()):
    """Paper reached from the edge is paper; so is what shows between her hair inside the boxes of `air`. The white of eyes, socks and shoes is not."""
    for q in erase: cv2.fillPoly(im, [np.round(np.array(q) * K).astype(np.int32)], (0, 255, 0) if key == 'green' else (254, 254, 254))
    for q in ink: cv2.polylines(im, [np.round(np.array(q) * K * 16).astype(np.int32)], False, (6, 6, 8), round(3.6 * K), cv2.LINE_AA, 4)
    if key == 'green':
        f = im.astype(np.float32); b, g, r = f[..., 0], f[..., 1], f[..., 2]; over = g - np.maximum(r, b)
        a = 1 - np.clip((over - 24) / 150, 0, 1)
        # Her hair took on the green of the screen: nothing on either of them is greener than its own light allows,
        # and what it lost comes back as her own colour.
        clean = np.minimum(np.minimum(g, np.maximum(r, b)), np.where(r > b, .64 * r + .36 * b, .55 * b + .45 * r) + 8); lost = (g - clean) * .9; warm = r > b
        f[..., 1] = clean; f[..., 2] = np.minimum(255, r + lost * warm); f[..., 0] = np.minimum(255, b + lost * ~warm); solid = a > .5
        lab, k = ndimage.label(solid); size = ndimage.sum(solid, lab, range(1, k + 1)); crumbs = np.isin(lab, 1 + np.where(size < 60 * K * K)[0]); a[crumbs] = 0
        return f, a
    paper = im.min(2) >= 246
    lab, k = ndimage.label(paper); keep = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    for i, (y, x) in enumerate(ndimage.find_objects(lab)):
        cx, cy = (x.start + x.stop) / 2 / K, (y.start + y.stop) / 2 / K
        if any(a <= cx <= c and b <= cy <= d for a, b, c, d in air) and np.sum(lab[y, x] == i + 1) > 36 * K * K: keep.add(i + 1)
    solid = ~np.isin(lab, list(keep)); solid = ndimage.binary_opening(solid, iterations=1)
    lab, k = ndimage.label(solid); size = ndimage.sum(solid, lab, range(1, k + 1)); solid = np.isin(lab, 1 + np.where(size > 60 * K * K)[0])
    a = cv2.GaussianBlur(cv2.erode(solid.astype(np.float32), np.ones((3, 3))), (0, 0), .8)
    return im.astype(np.float32), a
def bleed(rgb, a):
    """Colour runs on under the edge, so scaling never mixes in the paper."""
    i = ndimage.distance_transform_edt(a < .93, return_distances=False, return_indices=True); return rgb[i[0], i[1]]
def contour(rgb, a, fam, px, hands=()):
    """The white edge, drawn once here instead of round every hair in the shader: gaps narrower than `close` are closed with the dark of
    that hair, and the edge runs evenly round what is left."""
    solid = a[..., 0] > .5; far = cv2.distanceTransform((~solid).astype(np.uint8), cv2.DIST_L2, 5); wide = (far <= fam['close'] * px).astype(np.uint8)
    closed = cv2.distanceTransform(wide, cv2.DIST_L2, 5) > fam['close'] * px
    free = np.zeros(solid.shape, np.uint8)
    for x0, y0, x1, y1, r in hands: cv2.line(free, (round(x0), round(y0)), (round(x1), round(y1)), 1, round(2 * r))
    closed = closed & (free == 0) | solid
    # A hole the edge would fill to the brim is no hole.
    lab, n = ndimage.label(~closed); deep = ndimage.maximum(cv2.distanceTransform((~closed).astype(np.uint8), cv2.DIST_L2, 5), lab, range(1, n + 1)); closed |= np.isin(lab, 1 + np.where(np.array(deep) < 1.5 * fam['rim'] * px)[0]) & (free == 0)
    d = cv2.GaussianBlur(cv2.distanceTransform((~closed).astype(np.uint8), cv2.DIST_L2, 5), (0, 0), .3 * fam['rim'] * px)
    ring = np.clip(fam['rim'] * px - d + .5, 0, 1)[..., None]; fill = np.where(closed[..., None], np.array(fam['gap'][::-1], np.float32), np.array(fam['edge'][::-1], np.float32))
    fill = cv2.GaussianBlur(fill.astype(np.float32), (0, 0), .6)
    return rgb * a + fill * (1 - a), np.maximum(a, ring)
def cover(poly, shape, grow=0.):
    m = np.zeros(shape[:2], np.uint8); cv2.fillPoly(m, [np.round(np.array(poly) * K).astype(np.int32)], 255); d = cv2.distanceTransform(m, cv2.DIST_L2, 5) - cv2.distanceTransform(255 - m, cv2.DIST_L2, 5)
    return np.clip(d - grow + .5, 0, 1)[..., None]

def note(n, s, had, at, r, px, w, h):
    """Everything the film needs, in pixels of the packed picture, y down."""
    had[n] = {'foot': at(s['foot']), 'x': s.get('x', 0), 'px': px, 'size': [w, h], **{key: at(s[key]) for key in ('neck', 'left', 'right') if key in s},
              'head': [*at(s['head'][:2]), r(s['head'][2])], **{key: [[*at(c[:2]), *at(c[2:4]), r(c[4])] for c in s.get(key, [])] for key in ('hair', 'hands', 'strings')}, **({'glass': [at(q) for q in s['kept'][0]]} if 'kept' in s else {})}
    if len(had[n]['hands']) not in (0, 2): raise SystemExit(n + ': two hands')
def build(n, s, had):
    fam = FAMILY[s['of']]
    if 'edge' in s:
        # Her first picture (klip.py pair, as gen/poses/ready/wrong.png) gets the same drawn edge as the poses; nothing else changes.
        im = cv2.imread(f"{tmp}/ready/{s['edge']}.png", cv2.IMREAD_UNCHANGED).astype(np.float32); a = im[..., 3:] / 255; rgb, a = contour(bleed(im[..., :3], a[..., 0]), a, fam, im.shape[0] / 106, s['hands'])
        cv2.imwrite(f'{tmp}/{n}.png', np.clip(np.dstack([rgb, a * 255]) + .5, 0, 255).astype(np.uint8)); subprocess.run(['cwebp', '-quiet', '-q', '80', '-alpha_q', '90', '-m', '6', f'{tmp}/{n}.png', '-o', f"{out}/{s['edge']}.webp"], check=True); return print(n, os.path.getsize(f"{out}/{s['edge']}.webp") // 1024, 'KB')
    if 'like' in s:
        # A clean copy of an earlier cut-out goes on the canvas of that one, so everything measured there still holds.
        old = cv2.imread(f"{tmp}/ready/{s['like']}.png", cv2.IMREAD_UNCHANGED)[..., 3] > 128; h, w = old.shape; box = lambda m: (*np.where(m.any(1))[0][[0, -1]], *np.where(m.any(0))[0][[0, -1]])
        rgb, a = matte(big(s['src']), fam['key'], []); m = 60; y0, y1, x0, x1 = box(a > .5); Y0, Y1, X0, X1 = box(old); kx, ky = (X1 - X0) / (x1 - x0), (Y1 - Y0) / (y1 - y0); print('  registered', round(kx / ky, 4))
        rgb, a = contour(bleed(rgb, a), a[..., None], fam, h / 72 / ky); k = s.get('scale', 1); M = np.float32([[kx, 0, X0 - x0 * kx], [0, ky, Y0 - y0 * ky]]) ; soft = cv2.GaussianBlur(np.dstack([rgb, a * 255]).astype(np.float32), (0, 0), max(.01, .38 / (ky * k)))
        im = cv2.warpAffine(soft, M * k, (round(w * k), round(h * k)), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT); im = np.clip(im, 0, 255)
        cv2.imwrite(f'{tmp}/{n}.png', (im + .5).astype(np.uint8)); subprocess.run(['cwebp', '-quiet', '-q', str(fam['q']), '-alpha_q', '85', '-m', '6', f'{tmp}/{n}.png', '-o', f'{out}/pose-{n}.webp'], check=True)
        print(n, im.shape[1], 'x', im.shape[0], os.path.getsize(f'{out}/pose-{n}.webp') // 1024, 'KB')
        u = im.shape[0] / 1404; return note(n, s, had, lambda q: [round(v * u, 1) for v in q], lambda v: round(v * u, 1), im.shape[0] / 72, im.shape[1], im.shape[0])
    rgb, a = matte(big(s['src']), fam['key'], s.get('air', []), s.get('erase', []), s.get('ink', [])); rgb = bleed(rgb, a); a = a[..., None]
    px = K * s['size'] * fam['px']                       # pixels of the big picture for one metre of the film
    if 'sweet' in s:
        srgb, sa = matte(big(s['sweet']), 'white', s.get('air', [])); srgb = bleed(srgb, sa); sa = sa[..., None]
        for poly in s['kept']:
            # What was behind her comes along on the piece: sky, in one flat tone. Then its white edge and its ink line.
            piece = srgb * sa + np.array([255, 204, 227.]) * (1 - sa); piece = np.where(cover(poly, a.shape, .42 * px) < .5, 255., piece); piece = np.where(cover(poly, a.shape, .12 * px) < .5, 10., piece)
            c = cover(poly, a.shape); rgb = rgb * (1 - c) + piece * c; a = np.maximum(a, c)
    pad = int(fam['rim'] * px) + 6
    rgb, a = (cv2.copyMakeBorder(v.astype(np.float32), pad, pad, pad, pad, cv2.BORDER_REPLICATE if v is rgb else cv2.BORDER_CONSTANT) for v in (rgb, a)); rgb, a = contour(rgb, a.reshape(*a.shape[:2], 1), fam, px, [[v * K + (pad if i < 4 else 0) for i, v in enumerate(c)] for c in s.get('hands', [])])
    k = fam['tex'] / px; im = np.dstack([rgb, a * 255]); ys, xs = np.where(a[..., 0] > .1); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    w, h = round((x1 - x0) * k), round((y1 - y0) * k); im = cv2.resize(im[y0:y1, x0:x1], (w, h), interpolation=cv2.INTER_AREA)
    p = 14; im = cv2.copyMakeBorder(im, p, p, p, p, cv2.BORDER_REPLICATE); im[:p, :, 3] = im[-p:, :, 3] = 0; im[:, :p, 3] = im[:, -p:, 3] = 0
    cv2.imwrite(f'{tmp}/{n}.png', np.clip(im + .5, 0, 255).astype(np.uint8))
    subprocess.run(['cwebp', '-quiet', '-q', str(fam['q']), '-alpha_q', '85', '-m', '6', f'{tmp}/{n}.png', '-o', f'{out}/pose-{n}.webp'], check=True)
    note(n, s, had, lambda q: [round((q[0] * K + pad - x0) * k + p, 1), round((q[1] * K + pad - y0) * k + p, 1)], lambda v: round(v * K * k, 1), fam['tex'], im.shape[1], im.shape[0])
    print(n, im.shape[1], 'x', im.shape[0], os.path.getsize(f'{out}/pose-{n}.webp') // 1024, 'KB')

had = json.load(open(book)) if os.path.exists(book) else {}
for n, s in POSES.items():
    if not sys.argv[1:] or n in sys.argv[1:]: build(n, s, had)
json.dump({n: had[n] for n in POSES if n in had}, open(book, 'w'), separators=(',', ':'))
