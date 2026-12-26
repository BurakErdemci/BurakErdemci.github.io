"""Old set against new set at film sizes on the city's tones. usage: compare.py old_dir new_dir out.png"""
import sys, json, cv2, numpy as np
def load(d):
    J = json.load(open(d + '/runner.json')); return J, {k: cv2.imread(f'{d}/{v["src"]}', -1).astype(np.float32) for k, v in J['sheets'].items()}
def put(c, S, n, x, y, h):
    J, I = S; X, Y, w, hh, px, py = J['frames'][n]; q = I[J['sheetOf'][n]][Y:Y + hh, X:X + w].copy(); q[..., :3] *= q[..., 3:] / 255; s = h / J['unit']
    q = cv2.resize(q, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); t = cv2.warpAffine(q, np.float32([[1, 0, x - px * s], [0, 1, y - py * s]]), (c.shape[1], c.shape[0])); c[:] = c * (1 - t[..., 3:] / 255) + t[..., :3]
old, new = load(sys.argv[1]), load(sys.argv[2]); F = ['run-side-0', 'run-side-3', 'run-back-0', 'run-back-3', 'leap-stretch', 'leap-land', 'ride-side-1', 'ride-back-1', 'perch-0', 'stomp-hit', 'stomp-proud']
rows = []
for h, tones in ((200, ((28, 0, 232), (80, 74, 74))), (120, ((28, 0, 232), (80, 74, 74), (36, 35, 35), (150, 156, 158)))):
    for t in tones:
        for S, tag in ((old, 'OLD'), (new, 'NEW')):
            c = np.empty((int(h * 1.32), 2640, 3), np.uint8); c[:] = t; cv2.putText(c, f'{tag} {h}px', (8, 24), 0, .6, (255, 255, 255), 2, cv2.LINE_AA); c = c.astype(np.float32)
            for i, n in enumerate(F): put(c, S, n, 150 + i * 236, h * 1.32 - 16 - (h * .16 if n == 'leap-stretch' else 0), h)
            rows.append(c)
cv2.imwrite(sys.argv[3], np.clip(np.vstack(rows) + .5, 0, 255).astype(np.uint8))
