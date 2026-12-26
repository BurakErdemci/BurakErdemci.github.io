"""Who lives in the letters of the first screen: public/art/first.webp and the places in it (src/first.json).
usage: <venv>/bin/python tools/art/first.py
Everything comes from the film itself: the clips' cut-outs, the paper fox of the finale, and the hare, grabbed once from the running film (p 2.114)."""
import os, json, subprocess, numpy as np, cv2
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, '../..')
klip, fin = f'{root}/public/districts/klip', f'{root}/public/art/finale'
# name: file, box in shares of the picture, height in the sheet
JOBS = {
  'hare':   (f'{here}/src/first/hare-raw.png', (.42, .13, .95, .66), 420),
  'head':   (f'{klip}/head.webp', (.24, 0, .76, .66), 470),
  'blue':   (f'{klip}/pose-b-base.webp', (.36, 0, .86, .33), 400),
  'orange': (f'{klip}/pose-o-base.webp', (.22, 0, .84, .33), 400),
  'fox':    (f'{fin}/items.webp', (.022, .70, .205, .935), 260),
  'sweet':  (f'{klip}/sweet.webp', (.345, .125, .535, .222), 200),
  'wrong':  (f'{klip}/wrong.webp', (.455, .118, .645, .215), 200),
}
def read(f):
    if f.endswith('.webp'):
        t = '/tmp/_first.png'; subprocess.run(['dwebp', '-quiet', f, '-o', t], check=True); f = t
    return cv2.imread(f, cv2.IMREAD_UNCHANGED).astype(np.float32)
W, x, y, row, out = 1536, 4, 4, 0, {}; sheet = np.zeros((2048, W, 4), np.float32)
for n, (f, (u0, v0, u1, v1), h) in sorted(JOBS.items(), key=lambda j: -j[1][2]):
    im = read(f); H, B = im.shape[:2]; im = im[int(v0 * H):int(v1 * H), int(u0 * B):int(u1 * B)]
    if n != 'hare': im[:, :, :3] *= im[:, :, 3:] / 255   # the grab is premultiplied already
    if n == 'fox': q = im.shape; im[:int(q[0] * .3), int(q[1] * .66):] = 0   # the cable of the keyboard behind it
    w = round(im.shape[1] * h / im.shape[0]); im = cv2.resize(im, (w, h), interpolation=cv2.INTER_AREA)
    if x + w + 4 > W: x, y, row = 4, y + row + 6, 0
    sheet[y:y + h, x:x + w] = im; out[n] = [x, y, w, h]; x += w + 6; row = max(row, h)
sheet = sheet[:(y + row + 7) // 4 * 4]; a = sheet[:, :, 3:]; rgb = np.where(a > 0, sheet[:, :, :3] * 255 / np.maximum(a, 1), 0)
cv2.imwrite('/tmp/_sheet.png', np.dstack([rgb, a]).clip(0, 255).astype(np.uint8))
subprocess.run(['cwebp', '-quiet', '-q', '84', '-alpha_q', '92', '-m', '6', '/tmp/_sheet.png', '-o', f'{root}/public/art/first.webp'], check=True)
json.dump({'size': [W, sheet.shape[0]], 'at': out}, open(f'{root}/src/first.json', 'w'))
print(sheet.shape, os.path.getsize(f'{root}/public/art/first.webp') // 1024, 'KB', out)
