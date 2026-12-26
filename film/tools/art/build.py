"""Build the finisher layers at 3072x2048 from the upscaled original and the aligned Codex plates (gen/up)."""
import os, cv2, numpy as np
from scipy import ndimage as ndi
from keying import key_green
W, H = 3072, 2048; os.makedirs('src', exist_ok=True)
R = lambda n: cv2.imread(f'gen/up/{n}.png')[:, :, ::-1].astype(np.float32)
blur = lambda a, s: cv2.GaussianBlur(a.astype(np.float32), (0, 0), s)
def shift(a, dx, dy): return cv2.warpAffine(a, np.float32([[1, 0, dx], [0, 1, dy]]), (a.shape[1], a.shape[0]), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
def poly(pts, soft=1.0):
    S = 4; m = np.zeros((H, W), np.uint8)
    cv2.fillPoly(m, [np.round(np.float32(pts) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4)
    return blur(m / 255., soft)

def fit_colour(gen, org, mask):
    """affine colour map taking the plate to the original's printed colours, learnt where both show the same thing"""
    ok = mask & (np.abs(gen - org).max(2) < 45); X = gen[ok][::7]; Y = org[ok][::7]
    X1 = np.c_[X, np.full(len(X), 255.)]
    lam = np.diag([1, 1, 1, .01]) * len(X) * 30
    I = np.vstack([np.eye(3), np.zeros(3)])
    M = np.linalg.solve(X1.T @ X1 + lam, X1.T @ Y + lam @ I)
    return np.clip(np.concatenate([gen, np.full(gen.shape[:2] + (1,), 255.)], 2) @ M, 0, 255).astype(np.float32)

def agree(gen, org, allow, thr=26):
    """weight of the original pixel: 1 where the plate draws the same thing, 0 where the original shows an occluder"""
    d = np.abs(blur(gen, 3) - blur(org, 3)).max(2)
    bad = ndi.binary_dilation(ndi.binary_opening(d > thr, iterations=2), iterations=14) | ~allow
    return blur(1 - blur(bad, 1.5).clip(0, 1), 5) * (~bad)

org = R('finisher'); out = {}

# ---- back: repainted whole, no silhouette left in it
out['back'] = (np.maximum(R("back"), 10. * (R("back").max(2) < 40)[..., None]), np.ones((H, W), np.float32))

# ---- hand + cuff + forearm, cut along a drawn fold
rgb, a = key_green(shift(R('hand'), -.3, -.95))
rgb = fit_colour(rgb, org, a > .99)
CUT = [(1040, 1068), (1072, 1047), (1100, 1037), (1150, 1015), (1190, 1002), (1262, 983), (1283, 980), (1320, 972), (1400, 981), (1450, 987),
       (1509, 984), (1517, 992), (1535, 1038), (1551, 1096), (1594, 1143), (1612, 1150)]
cut = poly(CUT + [(1760, 1150), (1760, 2047), (900, 2047), (900, 1068)], .8)
sil = a.copy(); a = a * cut
w = agree(rgb, org, ndi.binary_erosion(sil > .99, iterations=3))[..., None]
rgb = w * org + (1 - w) * rgb
# white sticker outline, only along the outside of the arm (the original has none against the jacket or on the finger)
R0 = 21.
do = ndi.distance_transform_edt(sil < .5)
side = poly([(900, 1040), (1076, 1040), (1300, 1300), (1300, 1500), (1372, 1560), (1372, 1700), (900, 1700)], .8)
taper = np.clip((1375 - np.arange(W)) / 130., 0, 1)[None, :]
grow = np.clip((np.arange(H) - 1062) / 70., 0, 1)[:, None]                  # the sleeve's own outline carries the top; a full-width start shows as a step
ring = np.clip(R0 * taper * grow + .5 - do, 0, 1) * side * cut
ha = a + ring * (1 - a)
hrgb = (rgb * a[..., None] + 253. * (ring * (1 - a))[..., None]) / np.maximum(ha, 1e-3)[..., None]
out['hand'] = (hrgb, ha)

# ---- body
rgb, ab = key_green(shift(R('body2'), .35, -1.2))
rgb = fit_colour(rgb, org, ab > .99)
allow = ndi.binary_erosion(ab > .99, iterations=4)
yy, xx = np.mgrid[:H, :W]
allow &= ~((ha > .02) & (yy > 1062)) & ~((yy > 1090) & (xx < 1640))
allow &= ~((yy > 1230) & (xx < 2700))      # sparks cross the shirt here: plate only, or they leave ghosts
w = agree(rgb, org, allow)[..., None]
out['body'] = (w * org + (1 - w) * rgb, ab)

# ---- keyboard, well, key
k0 = shift(R('keys'), .9, -1.1)
rgb, ak = key_green(k0)
fitm = ak > .99; fitm[:1720] = False
rgb = fit_colour(rgb, org, fitm)
KEY = np.float32([(1300, 1762), (1303, 1758), (1432, 1723), (1441, 1723), (1613, 1773), (1623, 1799), (1517, 1838), (1510, 1864), (1499, 1864), (1487, 1844), (1296, 1787)]) + [.9, -1.1]
# stray crumbs of the plate edge between the back keys
lb, n = ndi.label(rgb.min(2) > 175); sz = np.bincount(lb.ravel()); crumb = (sz < 700); crumb[0] = False
edge = ndi.distance_transform_edt(ak > .5) < 30
dots = np.zeros((H, W), bool); dots[1856:1876, 2340:2374] = rgb[1856:1876, 2340:2374].min(2) > 40
tint = ((rgb.max(2) - rgb.min(2)) > 22) & (rgb.max(2) < 170) & edge                  # warm smears on the plate edge: the keyboard is neutral
rgb = np.where(ndi.binary_dilation((crumb[lb] & edge) | dots | tint, iterations=1)[..., None], 12., rgb)
full = rgb.copy()
km = poly(KEY, .7)
top = blur((full.min(2) > 200), 1.) * km
krgb = np.clip(full + (252 - 243) * top[..., None], 0, 255)
out['key'] = (krgb, km)
wl = cv2.imread('src/plates/well2.png')[:, :, ::-1].astype(np.float32)
wl = cv2.resize(wl, (600, 400), interpolation=cv2.INTER_AREA)
well = np.zeros_like(full); well[1560:1960, 1160:1760] = wl; well = shift(well, .9, -1.1)
wm = poly(KEY, .5); wm = blur(np.clip(ndi.grey_dilation(wm, size=(5, 5)), 0, 1), 1.)[..., None]
kb = wm * well + (1 - wm) * full
out['keyboard'] = (kb, ak)
FRONT = np.float32([(1150, 1818), (1200, 1810), (1291, 1783), (1300, 1784), (1478, 1841), (1489, 1872), (1500, 1868), (1533, 1857), (1539, 1857), (1546, 1829), (1648, 1791), (1658, 1791),
         (1740, 1813), (1740, 1960), (1150, 1960)]) + [.9, -1.1]
out['keyboard-front'] = (full, poly(FRONT, .8) * ak)

# ---- close-up of the well for the dive: same art, 2.56x the pixels of the canvas over CLOSE
cu, ca = key_green(cv2.imread('src/plates/well2.png')[:, :, ::-1].astype(np.float32))
tgt = kb[1560:1960, 1160:1760]
close = fit_colour(cu, cv2.resize(tgt, (1536, 1024), interpolation=cv2.INTER_CUBIC), ca > .99)
cv2.imwrite('src/keyboard-close.png', np.dstack([close[:, :, ::-1], ca * 255]).round().clip(0, 255).astype(np.uint8))

# ---- impact burst and loose splinters
c = shift(R('impact'), 0, -3)
for p in ([(640, 1000), (1000, 1000), (1000, 1370), (955, 1450), (893, 1416), (866, 1396), (820, 1318), (640, 1290)],   # background shards
          [(500, 1500), (652, 1500), (766, 1561), (818, 1572), (818, 1602), (500, 1602)],                               # old plate edge
          [(1170, 1767), (1300, 1765), (1488, 1822), (1612, 1778), (1700, 1786), (1700, 1900), (1170, 1900)]):                                                   # flash stays on the key top
    cv2.fillPoly(c, [np.int32(p)], (0, 255, 0), cv2.LINE_AA)
rgb, ai = key_green(c)
t = np.clip((blur(rgb.min(2), .9) / 250 - .5) * 2.2 + .5, 0, 1)[..., None]      # two flat inks, antialiased join
rgb = t * 250 + (1 - t) * np.float32([232, 0, 18])
ai = np.clip((blur(ai, .9) - .5) * 1.7 + .5, 0, 1)
lab, n = ndi.label(ai > .3); lab = lab[tuple(ndi.distance_transform_edt(lab == 0, return_indices=True)[1])]
burst = np.zeros((H, W), bool); loose = burst.copy()
for i, s in enumerate(ndi.find_objects(lab * (ai > .02)), 1):
    y0, x0 = s[0].start, s[1].start; x1 = s[1].stop
    if (lab == i).sum() < 250: continue
    (loose if x0 > 1660 else burst)[lab == i] = True
    print('shard', i, 'loose' if x0 > 1660 else 'burst', x0, y0, x1, s[0].stop)
out['impact'] = (rgb, ai * burst); out['shards-front'] = (rgb, ai * loose)

# ---- present: own canvas, upscaled redraw, matched to the main picture's inks
if os.path.exists('gen/up/present2.png'):
    pc, pa = key_green(R('present2'))
    flat = lambda im, m, lo, hi: np.median(im[m & (im > np.float32(lo)).all(2) & (im < np.float32(hi)).all(2)], 0)
    fig = pa > .99; bfig = ab > .99; full_body = out['body'][0]
    pairs = [(flat(pc, fig, l, h), flat(full_body, bfig, l, h)) for l, h in
             (((110, 55, 25), (165, 100, 75)), ((225, 160, 105), (255, 215, 165)), ((215, -1, -1), (256, 40, 50)), ((15, 15, 15), (45, 45, 48)), ((235, 235, 235), (256, 256, 256)), ((60, 30, 12), (95, 60, 45)))]
    print('present ink pairs', [(a.round().tolist(), b.round().tolist()) for a, b in pairs])
    A = np.array([np.r_[a, 255] for a, _ in pairs]); D = np.array([b - a for a, b in pairs])
    M = np.linalg.solve(A.T @ A + np.eye(4) * 2000, A.T @ D)
    pc = np.clip(pc + np.concatenate([pc, np.full(pc.shape[:2] + (1,), 255.)], 2) @ M, 0, 255)
    out['present'] = (pc, pa)

for n, (c, al) in out.items():
    al8 = np.round(al * 255).clip(0, 255).astype(np.uint8); c8 = np.round(c).clip(0, 255).astype(np.uint8)
    im = np.dstack([c8[:, :, ::-1], al8]); im[al8 == 0] = 0
    cv2.imwrite(f'src/{n}.png', im if n != 'back' else im[:, :, :3]); print(n, os.path.getsize(f'src/{n}.png') // 1024, 'KB')
