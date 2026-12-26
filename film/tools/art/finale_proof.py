"""Proofs from the shipped files: both states with a real frame of the film in the screen, single layers on three grounds, exploded."""
import json, cv2, numpy as np
D = '../../public/art/finale/'; M = json.load(open(D + 'manifest.json')); W, H = M['canvas']; IM = {}
for n, l in M['layers'].items():
    i = cv2.imread(D + l['src'], -1); i = i if i.shape[2] == 4 else np.dstack([i, np.full(i.shape[:2], 255, np.uint8)]); i = i.astype(np.float32); i[..., :3] *= i[..., 3:] / 255; IM[n] = i
shot = cv2.imread('../../shots/best/best-1440x900-p04700.png'); q = np.float32(M['screen']['quad']); c = q.mean(0); b = M['screen']['bleed']
big = q + np.sign(q - c) * b; h, w = shot.shape[:2]; ar = 1.72; ch = int(w / ar); s0 = shot[(h - ch) // 2:(h - ch) // 2 + ch] if ch < h else shot; h, w = s0.shape[:2]
live = cv2.warpPerspective(s0, cv2.getPerspectiveTransform(np.float32([[0, 0], [w, 0], [w, h], [0, h]]), big), (W, H), flags=cv2.INTER_AREA).astype(np.float32); lm = np.zeros((H, W), np.uint8); cv2.fillPoly(lm, [np.int32(big)], 255)
def comp(names, bg=(10, 10, 10), mv={}, pad=0, screen=True):
    o = np.empty((H + 2 * pad, W + 2 * pad, 3), np.float32); o[:] = bg
    for n in names:
        dx, dy = mv.get(n, (0, 0)); i = np.dstack([live * (lm[..., None] / 255), lm.astype(np.float32)]) if n == 'screen' else IM[n]
        if pad or dx or dy: i = cv2.warpAffine(i, np.float32([[1, 0, dx + pad], [0, 1, dy + pad]]), (o.shape[1], o.shape[0]))
        o = o * (1 - i[..., 3:] / 255) + i[..., :3]
    return o.round().clip(0, 255).astype(np.uint8)
import os; os.makedirs('proof/finale', exist_ok=True); w_ = lambda n, i: cv2.imwrite(f'proof/finale/{n}.jpg', i, [cv2.IMWRITE_JPEG_QUALITY, 90])
for s in ('away', 'turned'): w_(s, comp(M['states'][s]))
ex = {'screen': (-140, -120), 'desk': (-140, 60), 'items': (-60, 260), 'body-away': (60, -60), 'chair': (240, 200)}; w_('exploded', comp(M['states']['away'], mv=ex, pad=300))
g = [comp(['desk', 'items', b_, 'chair'], bg) for b_, bg in (('body-away', (28, 0, 232)), ('body-turned', (10, 10, 10)), ('body-turned', (234, 241, 244)))]; w_('grounds', np.hstack([cv2.resize(x, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA) for x in g]))
