"""Proof renders. usage: compose.py out_dir [--webp]"""
import sys, json, os, cv2, numpy as np
out = sys.argv[1]; os.makedirs(out, exist_ok=True); webp = '--webp' in sys.argv
Z = ['back', 'body', 'keyboard', 'key', 'keyboard-front', 'impact', 'hand', 'shards-front']
def load(n):
    f = f'../../public/art/{n}.webp' if webp else f'src/{n}.png'
    i = cv2.imread(f, cv2.IMREAD_UNCHANGED)
    if i.shape[2] == 3: i = np.dstack([i, np.full(i.shape[:2], 255, np.uint8)])
    i = i.astype(np.float32); i[..., :3] *= i[..., 3:] / 255; return i
L = {n: load(n) for n in Z}; H, W = L['back'].shape[:2]
PIV = (1330, 1010)
BG = dict(red=(28, 0, 232), black=(10, 10, 10), bone=(234, 241, 244))
def render(bg, move={}, skip=(), pad=0, scale=1.):
    c = np.empty((H + 2 * pad, W + 2 * pad, 3), np.float32); c[:] = BG[bg]
    for n in Z:
        if n in skip: continue
        dx, dy, rot, s = (*move.get(n, (0, 0, 0, 1)),)
        i = L[n]
        if (dx, dy, rot, s, pad) != (0, 0, 0, 1, 0):
            M = cv2.getRotationMatrix2D(PIV, rot, s); M[:, 2] += (dx + pad, dy + pad)
            i = cv2.warpAffine(i, M, (c.shape[1], c.shape[0]), flags=cv2.INTER_LINEAR)
        c = c * (1 - i[..., 3:] / 255) + i[..., :3]
    return c
UP, DN = (0, -60, 0, 1), (0, 25, 0, 1)
P = {}
P['rest'] = render('black')
for bg in BG: P[f'rest-noback-{bg}'] = render(bg, skip=('back',))
P['up60'] = render('red', {'hand': (0, -60, 3, 1)}, skip=('impact', 'shards-front'))
P['up120'] = render('red', {'hand': (-10, -120, -4, 1)}, skip=('impact', 'shards-front'))
P['down25'] = render('red', {'hand': (0, 25, -3, 1), 'key': (0, 20, 0, 1)})
P['down50'] = render('red', {'hand': (0, 50, 4, 1), 'key': (0, 20, 0, 1)}, skip=('impact', 'shards-front'))
kb = (120, 330, 0, 1)
ex = {'back': (0, -40, 0, 1), 'body': (0, -220, 0, 1), 'hand': (-620, -60, 0, 1), 'keyboard': kb, 'keyboard-front': kb, 'key': (60, 130, 0, 1), 'impact': (60, 20, 0, 1), 'shards-front': (330, 40, 0, 1)}
for bg in BG: P[f'exploded-{bg}'] = render(bg, ex, skip=('back',), pad=300)
P['exploded-full'] = render('black', ex, pad=300)
for n, c in P.items(): cv2.imwrite(f'{out}/{n}.png', np.clip(c + .5, 0, 255).astype(np.uint8))
