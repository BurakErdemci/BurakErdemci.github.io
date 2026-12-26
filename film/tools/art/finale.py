"""Finale layers at 3072x2048: the room, the desk with a real hole for the screen, the man away / turned, chair, small things."""
import os, json, subprocess, cv2, numpy as np
from scipy import ndimage as ndi
from keying import key_green
W, H = 3072, 2048; OUT = '../../public/art/finale'; os.makedirs(OUT, exist_ok=True); os.makedirs('src/finale', exist_ok=True)
R = lambda n: cv2.imread(f'gen/up/finale-{n}.png')[:, :, ::-1].astype(np.float32)
def flat(im, m, lo, hi): return np.median(im[m & (im > np.float32(lo)).all(2) & (im < np.float32(hi)).all(2)], 0)
# the main picture's printed inks are the target for everything he wears
ref = cv2.imread('src/body.png', -1); rf, ra = ref[:, :, 2::-1].astype(np.float32), ref[..., 3] > 250
INKS = [((110, 55, 20), (185, 105, 75)), ((225, 160, 105), (256, 215, 170)), ((215, -1, -1), (256, 40, 50)), ((-1, -1, -1), (22, 22, 22)), ((235, 235, 235), (256, 256, 256)), ((50, 20, 8), (95, 60, 45)), ((30, 26, 26), (52, 50, 50))]
COLLAR = {'away': (231, 157, 105), 'turned': (205, 144, 97)}
def pull(im, pairs, sig=30.):
    """move each printed ink onto its target; tones between inks move by the mix of their neighbours"""
    A = np.float32([p[0] for p in pairs]); D_ = np.float32([p[1] for p in pairs]) - A; out_ = np.empty_like(im)
    for y in range(0, im.shape[0], 256):
        t = im[y:y + 256]; w = np.exp(-((t[:, :, None] - A) ** 2).sum(3) / (2 * sig * sig)) + 1e-6; out_[y:y + 256] = t + (w[..., None] * D_).sum(2) / w.sum(2)[..., None]
    return out_.clip(0, 255)
def match(im, m, n):
    P = [(flat(im, m, l, h), flat(rf, ra, l, h)) for l, h in INKS] + [(COLLAR[n], (174, 123, 82))]
    return pull(im, [p for p in P if not np.isnan(np.r_[p[0], p[1]]).any()])
BONE = [((255, 240, 225), (244, 241, 234)), ((255, 252, 250), (246, 243, 236)), ((235, 0, 12), (235, 0, 12)), ((10, 10, 10), (10, 10, 10)), ((120, 115, 118), (118, 116, 118)), ((240, 120, 30), (240, 120, 30))]
out = {}
room = R('room'); room = pull(room, BONE); out['room'] = (np.maximum(room, 10. * (room.max(2) < 40)[..., None]), np.ones((H, W), np.float32))
# desk: green outside, cyan inside
d = R('desk'); rgb, a = key_green(d)
cy = np.minimum(d[..., 1], d[..., 2]) - d[..., 0]; inside = np.zeros((H, W), bool); inside[400:1400, 260:1800] = True; cy = np.where(inside, cy, 0)
hot = (cy > 128) & inside
lb, n = ndi.label(hot); hot = lb == np.bincount(lb.ravel())[1:].argmax() + 1
def side(pts): return np.polyfit(*pts, 1)
ys = np.arange(620, 1200, 4); xs = np.arange(420, 1660, 4)
sub = lambda v, i, up: i + (0.5 - v[i - 1]) / (v[i] - v[i - 1]) - .5 if up else i - 1 + (v[i - 1] - .5) / (v[i - 1] - v[i]) + .5   # sub-pixel crossing
c = np.clip(cy / 250, 0, 1)
L = side((ys, [sub(c[y], np.where(hot[y])[0][0], True) for y in ys])); Q = side((ys, [sub(c[y], np.where(hot[y])[0][-1] + 1, False) for y in ys]))
T = side((xs, [sub(c[:, x], np.where(hot[:, x])[0][0], True) for x in xs])); B = side((xs, [sub(c[:, x], np.where(hot[:, x])[0][-1] + 1, False) for x in xs]))
def meet(v, h): y = (h[0] * v[1] + h[1]) / (1 - h[0] * v[0]); return [round(float(v[0] * y + v[1]), 1), round(float(y), 1)]     # x = v(y), y = h(x)
quad = [meet(L, T), meet(Q, T), meet(Q, B), meet(L, B)]; print('screen quad', quad)
S = 8; hole = np.zeros((H, W), np.uint8); cv2.fillPoly(hole, [np.round((np.float32(quad)) * 2 ** S).astype(np.int32)], 255, cv2.LINE_AA, S); hole = hole / 255.
solid = ~ndi.binary_dilation((cy > 10) & inside, iterations=2); ix = ndi.distance_transform_edt(~solid, return_distances=False, return_indices=True)
near = ndi.binary_dilation(hole > 0, iterations=8); rgb = np.where(near[..., None], rgb[tuple(ix)], rgb); a = np.where(near, 1, a)       # bezel ink right up to the hole
out['desk'] = (rgb, a * (1 - hole))
for n in ('away', 'turned'):
    src = R(n)
    if n == 'turned':                        # his moustache is short: take the two curled tips off
        for p in ([(2400, 692), (2426, 688), (2426, 716), (2410, 716)], [(2203, 748), (2217, 748), (2222, 767), (2203, 767)]):
            m_ = np.zeros((H, W), np.uint8); cv2.fillPoly(m_, [np.int32(p)], 255); m_ = cv2.GaussianBlur(m_, (0, 0), .8)[..., None] / 255.; src = src * (1 - m_) + np.float32([252, 182, 130]) * m_
    if n == 'away':                          # his right sleeve touches the edge of the plate: move him in and close the white outline
        src = cv2.warpAffine(src, np.float32([[1, 0, -22], [0, 1, 0]]), (W, H), borderValue=(0, 250, 0)); src[:, W - 23:] = (0, 250, 0)
    rgb, a = key_green(src)
    if n == 'away':
        ink = (a > .5) & (rgb.min(2) < 190); ink[:, :2950] = False                # redraw the outline there from the ink outward
        ring = np.clip(15.5 - ndi.distance_transform_edt(~ink), 0, 1); ring[:, :3020] = 0; ring *= ~ink
        new = ring > a; rgb[new] = 253; a = np.maximum(a, ring)
    out['body-' + n] = (match(rgb, a > .99, n), a)
rgb, a = key_green(R('chair')); out['chair'] = (rgb, a)
src = R('items'); rgb, a = key_green(src)
box = np.s_[1440:1660, 470:790]; t = src[box].copy(); g_ = t[..., 1] - np.maximum(t[..., 0], t[..., 2]); a[box] = 1 - np.clip(g_ / 245, 0, 1); t[..., 1] = np.minimum(t[..., 1], np.maximum(t[..., 0], t[..., 2])); rgb[box] = t   # hairline cable outline: plain unmixing
edge = [int(np.where(out['desk'][1][1400:, x] > .5)[0][0]) + 1400 for x in range(W)]                       # the cable drops behind the desk's far edge
cut = np.arange(H)[:, None] < np.array(edge)[None] + 7; cut[:, 1000:] = False; cut[:, :480] = False
out['items'] = (pull(rgb, BONE), a * ~cut)
Q_ = dict(room=76, desk=80, chair=80, items=84); Q_['body-away'] = Q_['body-turned'] = 82; tot = 0
for n, (c_, al) in out.items():
    al8 = (al * 255).round().clip(0, 255).astype(np.uint8); im = np.dstack([c_.round().clip(0, 255).astype(np.uint8)[:, :, ::-1], al8]); im[al8 == 0] = 0
    cv2.imwrite(f'src/finale/{n}.png', im if n != 'room' else im[..., :3])
    subprocess.run(['cwebp', '-quiet', '-preset', 'drawing', '-sharp_yuv', '-m', '6', '-q', str(Q_[n]), '-alpha_q', '90', f'src/finale/{n}.png', '-o', f'{OUT}/{n}.webp'], check=True)
    s = os.path.getsize(f'{OUT}/{n}.webp'); tot += s; print(n, s // 1000, 'kB')
print('total', tot, 'bytes')
piv = {'room': [1536, 600], 'desk': [1010, 1500], 'items': [900, 1700], 'body-away': [2500, 2048], 'body-turned': [2500, 2048], 'chair': [2540, 2048]}
m = {'canvas': [W, H], 'layers': {n: {'src': f'{n}.webp', 'z': z, 'pivot': piv[n]} for n, z in (('room', 0), ('desk', 2), ('items', 3), ('body-away', 4), ('body-turned', 4), ('chair', 5))},
     'screen': {'quad': quad, 'z': 1, 'order': 'top left, top right, bottom right, bottom left', 'bleed': 6, 'placeholder': '#0A0A0A',
                'note': 'the desk layer has a real hole here: draw the live picture behind it, pushed out by bleed px on every side, and the bezel ink covers the edge'},
     'states': {'away': ['room', 'screen', 'desk', 'items', 'body-away', 'chair'], 'turned': ['room', 'screen', 'desk', 'items', 'body-turned', 'chair']}}
json.dump(m, open(f'{OUT}/manifest.json', 'w'), indent=2)
