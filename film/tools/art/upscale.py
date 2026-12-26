"""Upscale flat cel art 2x (RealESRGAN x4 anime, then area-down). usage: upscale.py out_dir in.png..."""
import sys, os, numpy as np, torch, cv2
from spandrel import ModelLoader
here = os.path.dirname(os.path.abspath(__file__))
dev = 'mps' if torch.backends.mps.is_available() else 'cpu'
model = ModelLoader().load_from_file(os.path.join(here, 'models/anime6b.pth')).to(dev).eval()
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
T, P = 256, 24
for f in sys.argv[2:]:
    im = cv2.imread(f)[:, :, ::-1].astype(np.float32) / 255
    h, w = im.shape[:2]
    big = np.zeros((h * 4, w * 4, 3), np.float32)
    pad = np.pad(im, ((P, P), (P, P), (0, 0)), 'reflect')
    for y in range(0, h, T):
        for x in range(0, w, T):
            hh, ww = min(T, h - y), min(T, w - x)
            t = torch.from_numpy(pad[y:y + hh + 2 * P, x:x + ww + 2 * P].transpose(2, 0, 1).copy())[None].to(dev)
            with torch.no_grad(): r = model(t)[0].clamp(0, 1).cpu().numpy().transpose(1, 2, 0)
            big[y * 4:(y + hh) * 4, x * 4:(x + ww) * 4] = r[P * 4:(P + hh) * 4, P * 4:(P + ww) * 4]
    k = int(os.environ.get('K', 2))
    if k != 4: big = cv2.resize(big, (w * k, h * k), interpolation=cv2.INTER_AREA)
    o = os.path.join(out, os.path.basename(f))
    cv2.imwrite(o, (big[:, :, ::-1] * 255 + .5).astype(np.uint8)); print(o, big.shape, flush=True)
