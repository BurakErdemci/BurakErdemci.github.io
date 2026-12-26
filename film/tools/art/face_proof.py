"""Proof sheet of the looking-up poses: full size beside his neighbours, black silhouette, 60 px (1x and enlarged 4x), and in the scene.
usage: face_proof.py [screenshot of the Vorathul scene, 1000x650]"""
import json, os, sys, cv2, numpy as np
S = os.environ.get('STAGE', '../../public/art/runner'); J = json.load(open(S + '/runner.json')); I = {k: cv2.imread(f'{S}/{v["src"]}', -1).astype(np.float32) for k, v in J['sheets'].items()}
CREAM, INKC = (214, 241, 253), (10, 10, 10)
def put(c, n, x, y, body, dark=False):
    X, Y, w, h, px, py = J['frames'][n]; q = I[J['sheetOf'][n]][Y:Y + h, X:X + w].copy(); s = body / J['unit']
    if dark: q[..., :3] = 10
    q[..., :3] *= q[..., 3:] / 255
    if s < 1: q = cv2.resize(q, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    t = cv2.warpAffine(q, np.float32([[1, 0, x - px * s], [0, 1, y - py * s]]), (c.shape[1], c.shape[0])); c[:] = (c * (1 - t[..., 3:] / 255) + t[..., :3]).round().astype(np.uint8)
def strip(h, w): c = np.empty((h, w, 3), np.uint8); c[:] = CREAM; return c
ROW = ['run-back-0', 'face-up', 'face-up-1', 'face-up-2', 'run-back-3', 'ride-back-1', 'perch-0', 'stomp-proud']; W = 330 * len(ROW); out = []
for dark in (False, True):
    c = strip(580, W); cv2.line(c, (0, 552), (W, 552), (120, 170, 190), 1)
    for i, n in enumerate(ROW): put(c, n, 165 + 330 * i, 550, 512, dark)
    out.append(c)
a = strip(80, W // 4)
for i, n in enumerate(ROW[:6]): put(a, n, 32 + 54 * i, 72, 60); put(a, n, 358 + 54 * i, 72, 60, True)
out += [cv2.resize(a, (W, 320), interpolation=cv2.INTER_NEAREST), np.hstack([a, strip(80, W - W // 4)])]
if len(sys.argv) > 1:
    b = cv2.imread(sys.argv[1]); b[532:590, 470:530] = CREAM; put(b, 'face-up', 501, 586, 60); cv2.ellipse(b, (501, 587), (15, 2), 0, 0, 360, INKC, -1, cv2.LINE_AA); put(b, 'face-up', 501, 586, 60)
    crop = cv2.resize(b[400:650, 330:700], None, fx=2.6, fy=2.6, interpolation=cv2.INTER_CUBIC); r = strip(650, W); r[:, :1000] = b; r[:, 1020:1020 + crop.shape[1]] = crop[:650]; out.append(r)
cv2.imwrite('proof/runner/face-up.png', np.vstack(out))
