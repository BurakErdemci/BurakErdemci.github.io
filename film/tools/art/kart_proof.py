"""Seat him in a stand-in kart built from the dimensions of the game's own model (dart hull, wheels, steering wheel)."""
import json, os, cv2, numpy as np
from guides import rot, D
S = os.environ.get('STAGE', '../../public/art/runner'); J = json.load(open(S + '/runner.json')); I = {k: cv2.imread(f'{S}/{v["src"]}', -1).astype(np.float32) for k, v in J['sheets'].items()}
RINGS = [[-1.0, .44, .44, .17], [-.62, .45, .48, .22], [.28, .43, .48, .2], [.8, .36, .3, .12], [1.12, .3, .1, .05]]; SEAT, RIM = -.3, .66
def polys():
    out = []; ring = lambda z, y, rx, ry: [np.array([z, y + ry * np.sin(t), rx * np.cos(t)]) for t in np.arange(6) * np.pi / 3]
    R = [ring(*r) for r in RINGS]
    for a, b in zip(R, R[1:]): out += [([a[i], a[(i + 1) % 6], b[(i + 1) % 6], b[i]], (28, 0, 232)) for i in range(6)]
    out += [(R[0], (20, 10, 150)), ([np.array([x, RIM, z]) for x, z in ((-.55, -.3), (-.55, .3), (.22, .3), (.22, -.3))], (12, 12, 12))]
    for s in (-1, 1):
        for x, y, z, r, w in ((.72, .27, .6, .27, .2), (-.66, .31, .62, .31, .26)):
            c = [[np.array([x + r * np.cos(t), y + r * np.sin(t), s * z + q * w / 2]) for t in np.linspace(0, 2 * np.pi, 13)[:-1]] for q in (-1, 1)]
            out += [([c[0][i], c[0][(i + 1) % 12], c[1][(i + 1) % 12], c[1][i]], (34, 32, 32)) for i in range(12)] + [(c[0], (24, 22, 22)), (c[1], (24, 22, 22))]
    return out
def scene(c, name, x, y, body, yaw, pitch):
    u = body / 2; cam = lambda v: rot(rot(np.array(v, float) - (SEAT, RIM, 0), 'y', yaw * D), 'x', pitch * D); P = lambda v: (x + cam(v)[0] * u, y - cam(v)[1] * u)
    L = sorted(polys(), key=lambda p: np.mean([cam(v)[2] for v in p[0]]))
    def dr(ps, col): q = np.int32([P(v) for v in ps]); cv2.fillPoly(c, [q], col, cv2.LINE_AA); cv2.polylines(c, [q], True, (10, 10, 10), 2, cv2.LINE_AA)
    front = lambda p: np.mean([cam(v)[2] for v in p[0]]) > .22          # nearer than his body
    for p in L:
        if not front(p): dr(*p)
    w = [np.array([.14 + .11 * np.sin(t) * .5, .84 + .11 * np.sin(t), .12 * np.cos(t)]) for t in np.linspace(0, 6.283, 9)[:-1]]
    if yaw > 40: dr(w, (60, 60, 60))
    X, Y, W, H, px, py = J['frames'][name]; q = I[J['sheetOf'][name]][Y:Y + H, X:X + W].copy(); s = body / J['unit']; q[..., :3] *= q[..., 3:] / 255
    t = cv2.warpAffine(q, np.float32([[s, 0, x - px * s], [0, s, y - py * s]]), (c.shape[1], c.shape[0]), flags=cv2.INTER_AREA); c[:] = (c * (1 - t[..., 3:] / 255) + t[..., :3]).astype(np.uint8)
    if yaw <= 40: dr(w, (60, 60, 60))
    for p in L:
        if front(p): dr(*p)
R1 = [('jump-in-0', 34, 6), ('jump-in-1', 34, 6), ('jump-in-2', 34, 6), ('drive-side-0', 0, 0), ('drive-side-1', 0, 0), ('drive-side-2', 0, 0)]
R2 = [(f'drive-back-{i}', 68, 10) for i in range(4)] + [('drive-side-3', 0, 0)]
rows = []
for b, bg in ((420, (234, 241, 244)), (420, (28, 0, 232)), (150, (80, 74, 74))):
    for R in (R1, R2):
        c = np.empty((int(b * 1.45), int(b * 6.6), 3), np.uint8); c[:] = bg
        for i, (n, yw, pt) in enumerate(R): scene(c, n, b * .5 + i * b * 1.1, b * 1.05, b, yw, pt)
        rows.append(c)
W = max(r.shape[1] for r in rows); small = np.vstack(rows[4:]); rows = rows[:4] + [np.hstack([small, np.full((small.shape[0], W - small.shape[1], 3), 74, np.uint8)])]
cv2.imwrite('proof/runner/kart-poses.png', np.vstack(rows))
