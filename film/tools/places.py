"""Loudness of the theme in every place of the last rendered visit, and where the sung line meets the letters."""
import json, os, numpy as np, soundfile as sf, pyloudnorm as pl
d = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'shots'); x, sr = sf.read(d + '/sound-visit.wav'); j = json.load(open(d + '/sound-visit.json')); P = j['P']; fps = j['fps']; m = pl.Meter(sr)
q = j['theme'] + [[len(P) / fps, '-', 0, 0]]
for (t, k, b, p), (u, *_) in zip(q, q[1:]):
  y = x[int((t + .25) * sr):int(u * sr)]
  if len(y) > .45 * sr: print(f'{t:7.2f} {k:16s} {u - t:5.1f} s  {m.integrated_loudness(y):6.1f} LUFS')
i = next((i for i, p in enumerate(P) if p >= 0.448), None); n = next((t for t, k, *_ in q if k == 'name'), None)
if n and i: print(f'last letter lands at {i / fps:.2f} s; "stands up!" is sung {n + 2.1:.2f}-{n + 2.76:.2f} s, the neighbour {n + 3.0:.2f}-{n + 3.97:.2f} s')
