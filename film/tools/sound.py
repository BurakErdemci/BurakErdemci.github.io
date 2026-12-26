"""Measure shots/sound-visit.wav: python tools/sound.py   (numpy scipy soundfile pyloudnorm)"""
import json, os, sys, numpy as np, soundfile as sf, pyloudnorm as pl
from scipy.signal import resample_poly, butter, sosfilt
d = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'shots'); x, sr = sf.read(d + '/sound-visit.wav'); j = json.load(open(d + '/sound-visit.json'))
db = lambda v: 20 * np.log10(v + 1e-9); P = np.array(j['P']); fps = j['fps']; meter = pl.Meter(sr)
tp = max(np.abs(resample_poly(x[i:i + sr * 10], 4, 1, axis=0)).max() for i in range(0, len(x), sr * 10)); print(f'whole visit: {meter.integrated_loudness(x):.1f} LUFS, true peak {db(tp):.1f} dBTP')
w = sr // 20; r = np.array([np.sqrt((x[i:i + w] ** 2).mean()) for i in range(0, len(x) - w, w)]); pk = np.array([np.abs(x[i:i + w]).max() for i in range(0, len(x) - w, w)])
print('loudest 50 ms:', [(round(i / 20, 2), round(float(P[min(len(P) - 1, int(i / 20 * fps))]), 4), round(db(pk[i]), 1)) for i in sorted(np.argsort(-pk)[:12])])
# Songs one by one, only where each is wide open, in stretches of at least two seconds.
for k, st in enumerate(j['stage']):
  st = np.array(st); name = ['wrong', 'merge', 'sabah', 'vorathul'][k]; run = []; a = None
  for i, v in enumerate(np.append(st, 0)):
    if v >= 1.99 and a is None: a = i
    if v < 1.99 and a is not None:
      if i - a > 2 * fps: run.append((a, i))
      a = None
  for a, b in run: y = x[int(a / fps * sr):int(b / fps * sr)]; print(f'{name}: open {a / fps:.1f}-{b / fps:.1f} s, {meter.integrated_loudness(y):.1f} LUFS, peak {db(np.abs(y).max()):.1f}')
marks = {}
for t, n in j['marks']: marks.setdefault(n, t)
if 'crack' in marks and 'drop' in marks:
  c, q = marks['crack'], marks['drop']; seg = lambda a, b: meter.integrated_loudness(x[int(a * sr):int(b * sr)])
  print(f'sweet {seg(c - 6, c - .05):.1f} LUFS | scream lasts {q - c:.2f} s | drop {seg(q, q + 6):.1f} LUFS')
  h = np.abs(x[int((q - .1) * sr):int((q + .15) * sr)]).max(1); f = sr // 1000; e = np.array([h[i:i + f].max() for i in range(0, len(h) - f, f)]); print('level around the drop frame, 10 ms steps, dB:', [int(db(e[i:i + 10].max())) for i in range(0, 250, 10)])
# A click is a jump in the signal that its surroundings do not explain: compare the second difference with its neighbourhood.
y = x.mean(1); dd = np.abs(np.diff(y, 2)); n = 480; m = np.array([np.median(dd[i:i + n]) for i in range(0, len(dd) - n, n)]); M = np.array([dd[i:i + n].max() for i in range(0, len(dd) - n, n)]); k = np.where((M > 0.25) & (M > 60 * (m + 1e-5)))[0]; print('suspicious jumps:', [(round(i * n / sr, 2), round(float(M[i]), 2)) for i in k][:20])
s = db(r); gaps = []; a = None
for i, v in enumerate(np.append(s, 0)):
  if v < -58 and a is None: a = i
  if v >= -58 and a is not None:
    if i - a > 30: gaps.append((round(a / 20, 1), round(i / 20, 1)))
    a = None
print('silent for more than 1.5 s:', gaps)
