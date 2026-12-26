"""Cut the loops of the clips district out of the owner's songs: one m4a per clip and src/sound/cuts.json.

  python tools/songs.py <songs> <stems>
  songs: dir with merge-conflict.wav her-sabah-bastan.wav vorathul-nerfed.wav yaw.wav   (needs numpy scipy soundfile pyloudnorm)

stems: what `demucs -n htdemucs_ft` made of the same recordings, one dir per song, each beginning at STEMS seconds: the voices tell
where a singer breathes, so nobody is cut off in a word, and Vorathul's chorus is kept in four layers, because he loses them.
48 kHz stereo sources: the sound of the owner's three public videos (ref/clips has them without sound), and ref/yaw-repo/audio.
All times are seconds of the song. A loop is cut on the bar and its join is an equal power crossfade baked in just before
the downbeat; behind the loop the file goes on with the loop's own beginning, so a decoder that shifts everything by its
start-up delay still turns a clean corner.
"""
import json, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf, pyloudnorm as pl
from scipy.signal import resample_poly, butter, fftconvolve, sosfilt
SR, XF, TAIL, GAP = 48000, 0.022, 0.15, 0.12
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
# id: (seconds to start from, loop start, loop end, loudness); no loop: (start, end, None, loudness follows the next part)
SONGS = {
  # The sweet line goes round on "You're | absolutely right". The scream alone, then the band.
  'wrong': ('yaw', {'sweet': (49.435, [(49.435, 50.836), (26.899, 32.553)], 26.899, -23), 'scream': (58.575, [(58.575, 59.25)], None, 'drop'), 'drop': (59.25, [(59.25, 86.703)], 59.25, -16)}),
  # Merge Conflict in four. The fight. The calm: the record's own break (140.04, one bar shorter), the two small voices from 142.90, and when
  # "different times" is over (155.66) the piano alone, round and round. The rise runs to the word of the hit; engine.ts chooses where it comes
  # in, and if the picture is not there yet the singer's own stutter holds. Then "Accept both changes!" (160.335, behind a gap) and on in its own
  # order to "it's a gradient now"; from there six bars are left out, to "Equals": "resolved inside my soul" comes after eight and a half
  # seconds. Whoever stays hears all of it, 160.515 to 183.234, round and round.
  'merge': ('merge-conflict', {'main': (38.75, [(38.75, 65.128)], 43.798, ('gain', -2.4)), 'calm': (140.04, [(140.04, 141.04), (142.376, 155.66), (240.315, 245.66)], 240.315, 'both'),
    'rise': (155.66, [(155.66, 160.335)], 160.17, 'both'), 'both': (160.335, [(160.335, 183.234)], 160.515, -17.6)}),
  # Her verse in the train. The man before her holds his last syllable to 144.6; her "Ben" begins at 144.68 (its pitch jumps from 155 to 470 Hz there). When it is over only the keys go round. "Seni buraya o getirdi" from behind the gap at 155.43,
  # straight on into the wave, which holds on four bars. The bar that falls. And the light refrain: first she alone, or it would begin with a crash.
  # Line ends are where the last consonant is.
  'sabah': ('her-sabah-bastan', {'main': (144.66, [(144.66, 155.41), (242.71, 250.159)], 242.71, 'run'), 'run': (155.43, [(155.43, 170.748)], 163.32, -17.6),
    'fall': (170.748, [(170.748, 173.2)], None, 'run'), 'morning': (174.25, [(174.25, 181.68)], 174.25, 'run')}),
  # Fifteen bars: the sixteenth is where the next verse already begins to talk.
  'vorathul': ('vorathul-nerfed', {'notes': (78.75, [(78.75, 98.5)], 78.75, -23), 'main': (98.545, [(98.545, 120.695)], 101.39, -18.8)}),
}
def join(x, parts):
  f, out, at = int(XF * SR), None, []
  for a, b in parts:
    s, e = round(a * SR), round(b * SR); y = x[max(0, s - f):e].copy()
    if out is None: out = y[min(s, f):]; at.append(0); continue
    w = np.sin(np.linspace(0, np.pi / 2, f))[:, None]
    out[-f:] = out[-f:] * w[::-1] + y[:f] * w; at.append(len(out) / SR); out = np.concatenate([out, y[f:]])
  return out, at
def peak(x): return 20 * np.log10(np.abs(resample_poly(x, 4, 1, axis=0)).max())
STEMS = {'yaw': ('d-yaw', 58), 'merge-conflict': ('d-merge-conflict', 38), 'her-sabah-bastan': ('d-sab2', 184), 'vorathul-nerfed': ('vs', 90)}
LAYERED = {('vorathul', 'main'): {'voice': ('vocals', 72000), 'drums': ('drums', 64000), 'bass': ('bass', 40000), 'band': ('other', 72000)}}
def stem(src, k):
  d, at = STEMS[src]; y, sr = sf.read(os.path.join(sys.argv[2], d, k + '.wav')); y = resample_poly(y, 160, 147, axis=0) if sr == 44100 else y
  return np.concatenate([np.zeros((at * SR, 2)), y, np.zeros((SR, 2))])
# Where a sung line is over, in seconds of the song: read off word timings (whisper on the separated voices; YAW's own timing.json).
# Loudness does not show it, these singers hardly breathe.
LINES = {
  'yaw': [64.3, 68.8, 72.76, 74.89, 77.74, 79.98, 83.55, 86.42], 'merge-conflict': [45.06, 46.48, 49.46, 53.86, 55.65, 57.45, 59.96, 64.12, 145.42, 150.12, 155.66, 161.8, 163.28, 166.6, 170.7, 174.5, 176.05, 182.58],
  'her-sabah-bastan': [147.95, 151.5, 155.4, 157.16, 158.98, 163.25, 165.2, 167.1, 169.0, 176.4, 177.54, 181.66], # Every word: he is cut down, he does not finish verses.
  'vorathul-nerfed': [101.82, 102.33, 102.83, 103.03, 103.41, 104.13, 105.63, 107.47, 107.66, 108.0, 108.29, 108.6, 108.97, 109.25, 110.66, 111.54, 112.33, 112.83, 113.24, 113.77, 113.99, 114.34, 115.02, 115.66, 116.69, 116.89, 117.61, 118.27, 118.52, 119.1, 119.61, 120.22, 120.62],
}
# Words, start and end, where somebody may leave in the middle of a line: whisper on the separated voice, each end moved to the nearest dip.
WORDS = {'merge-conflict': [[38.65, 39.46], [39.61, 40.1], [40.27, 40.8], [40.99, 41.41], [41.49, 42.34], [42.35, 42.62], [42.65, 43.41], [43.53, 43.8], [43.81, 44.09], [44.1, 44.55], [44.59, 45.27], [45.28, 45.64], [45.65, 46.1], [46.11, 46.39], [46.61, 46.83], [46.84, 47.16], [47.31, 47.83], [47.84, 47.99], [48.0, 48.33], [48.34, 48.83], [48.89, 49.41], [49.71, 50.46], [50.59, 51.46], [51.69, 51.97], [51.98, 52.43], [52.44, 53.93], [53.94, 54.44], [54.45, 54.74], [54.75, 55.47], [55.48, 55.91], [55.92, 56.24], [56.25, 56.72], [56.73, 57.3], [57.31, 57.61], [57.62, 57.94], [57.95, 58.24], [58.27, 58.43], [58.44, 58.71], [58.72, 59.09], [59.1, 59.48], [59.53, 60.02], [60.03, 61.08], [61.21, 62.26], [62.27, 62.57], [62.58, 63.05], [63.11, 64.27], [64.28, 65.06]]
  + [[142.55, 143.31], [143.32, 143.66], [143.67, 144.03], [144.04, 144.75], [144.76, 145.53], [145.6, 146.0], [146.01, 146.48], [146.49, 147.01], [147.09, 147.29], [147.3, 147.66], [147.67, 148.03], [148.09, 148.59], [148.65, 150.22], [150.23, 150.72], [150.73, 151.29], [151.35, 152.57], [152.67, 153.0], [153.01, 153.33], [153.39, 154.62], [154.63, 155.66]]}
def breaths(src, a, b): return [t for t in LINES[src] if a < t < b]
def hurt():
  """What he has instead of a scream when he is hit: the growl with which he comes out (98.55 to 99.25), read slower and lower. Four of them, 1.2 s apart; the last sinks and sinks."""
  v = stem('vorathul-nerfed', 'vocals').mean(1); out = np.zeros(round(4.9 * SR)); lp = butter(2, 6500, 'low', fs=SR, output='sos'); hp = butter(2, 70, 'high', fs=SR, output='sos')
  for i, (a, r0, r1, sec, g) in enumerate([(98.56, .92, .74, .36, .8), (98.72, .98, .72, .34, .85), (98.56, .86, .6, .5, 1), (98.58, .84, .5, 1.1, .9)]):
    n = round(sec * SR); u = np.linspace(0, 1, n); at = np.cumsum(r0 * (r1 / r0) ** u) + a * SR; y = np.interp(at, np.arange(len(v)), v); y = y / np.abs(y).max()
    low = np.interp(np.cumsum(.5 * r0 * (r1 / r0) ** u) + a * SR, np.arange(len(v)), v); y = np.tanh(1.5 * (y + .35 * low / np.abs(low).max()))
    e = np.minimum(1, u * sec / .025) * (np.exp(-u * 2.2) if i < 3 else (1 - .45 * u) * np.minimum(1, (1 - u) * sec / .015)); y = sosfilt(hp, sosfilt(lp, y * e)) * g; s = round((.05 + 1.2 * i) * SR); out[s:s + n] += y / np.abs(y).max() * g * .7
  return encode(out[:, None], 'vorathul-hurt', 56000)
def encode(x, name, rate):
  with tempfile.TemporaryDirectory() as t:
    w = os.path.join(t, 'a.wav'); sf.write(w, x, SR, subtype='PCM_24'); out = os.path.join(root, 'public/sound', name + '.m4a')
    subprocess.run(['afconvert', w, out, '-f', 'm4af', '-d', 'aac', '-b', str(rate), '-s', '2', '-q', '127'], check=True)
  return os.path.getsize(out)
meter, cuts, total = pl.Meter(SR), {}, 0
for name, (src, parts) in SONGS.items():
  x = sf.read(os.path.join(sys.argv[1], src + '.wav'))[0]
  if src == 'yaw':
    # The first kick of the drop stands a little in front of the guitars, and only the first.
    s = round(59.243 * SR); low = sosfilt(butter(2, 130, 'low', fs=SR, output='sos'), x[s:s + SR // 5], axis=0); x[s:s + SR // 5] += low * (10 ** (1.25 / 20) - 1) * 1.6 * np.linspace(1, 0, SR // 5)[:, None] ** .5
  if src == 'merge-conflict':
    # The crowd's first shout after "soul" would run into the word the loop begins with: there the band plays alone (demucs, from 150 s).
    y, sr = sf.read(os.path.join(sys.argv[2], 'd-merge-chorus@150', 'no_vocals.wav')); y = resample_poly(y, 160, 147, axis=0) if sr == 44100 else y
    a, b, f = round(182.6 * SR), round(183.42 * SR), round(.09 * SR); w = np.ones(b - a); w[:f] = np.linspace(0, 1, f); w = w[:, None]; o = round(150 * SR)
    x[a:b] = x[a:b] * (1 - w) + y[a - o:b - o] * w
    # Her last note rings on round the corner of the loop, into the break in which the first word stands alone.
    v, sr = sf.read(os.path.join(sys.argv[2], 'd-merge-chorus@150', 'vocals.wav')); v = resample_poly(v, 160, 147, axis=0) if sr == 44100 else v
    s, e, corner, head, n = round(181.9 * SR), round(182.76 * SR), round(183.234 * SR), round(160.515 * SR), round(1.9 * SR); r = np.random.default_rng(5); q = np.arange(n) / SR
    room = sosfilt(butter(2, [260, 4200], 'band', fs=SR, output='sos'), r.standard_normal((n, 2)) * (np.exp(-q / .34) * np.minimum(1, q / .012))[:, None], axis=0); room /= np.sqrt((room ** 2).sum(0))
    dry = v[s - o:e - o].copy(); dry[-960:] *= np.linspace(1, 0, 960)[:, None]; wet = np.stack([fftconvolve(dry[:, i], room[:, i]) for i in (0, 1)], 1) * .62; wet[:round(.55 * SR)] *= np.linspace(0, 1, round(.55 * SR))[:, None]
    k = corner - s; x[s:corner] += wet[:k]; z = wet[k:k + round(1.3 * SR)]; z = z * np.linspace(1, 0, len(z))[:, None] ** .5; x[head:head + len(z)] += z
  if src == 'merge-conflict':
    # Her last note ends in a scream that would be louder than ENOUGH.
    a, b = round(180.6 * SR), round(183.6 * SR); u = np.arange(b - a) / SR; x[a:b] *= (10 ** (-1.7 / 20 * np.minimum(1, np.minimum(u / .8, (3 - u) / .15))))[:, None]
    # Loudness tells the story here: the calm lies far under the fight, the rise climbs out of it, the hit is above both.
    c0, c1 = round(139.9 * SR), round(155.62 * SR); down = 10 ** (-7.2 / 20); y, sr = sf.read(os.path.join(sys.argv[2], 'd-merge-calm@120', 'no_vocals.wav')); y = resample_poly(y, 160, 147, axis=0) if sr == 44100 else y
    x[c0:c1] *= down; 
    # When their lines are over the same four bars go on without them, pulse and all, so that nothing starts anew: second 150 stands at 240.
    z = np.zeros((round(252 * SR), 2)); z[:min(len(x), len(z))] = x[:len(z)]; o = round(240 * SR); p = y[round(30 * SR):round(37 * SR)] * down * .85; z[o:o + len(p)] = p; x = z
    # Fight and calm keep voice and band apart: whoever moves on in the middle of a word hears it to its end, over whatever comes.
    vox = np.zeros_like(x)
    for d, o, a, b, q in (('d-merge-conflict', 38, 38.3, 65.6, 1), ('d-merge-calm@120', 120, 140, 155.62, down)):
      y, sr = sf.read(os.path.join(sys.argv[2], d, 'vocals.wav')); y = resample_poly(y, 160, 147, axis=0) if sr == 44100 else y; a, b, o = round(a * SR), round(b * SR), o * SR; vox[a:b] = y[a - o:b - o] * q
    x = x - vox
  if src == 'her-sabah-bastan':
    d = lambda k: (lambda y, sr: resample_poly(y, 160, 147, axis=0) if sr == 44100 else y)(*sf.read(os.path.join(sys.argv[2], 'd-sabah-night@140', k + '.wav'))); y, keys, o = d('vocals'), d('no_vocals'), round(140 * SR)
    # The riff before the light refrain runs into its first word; there she sings alone.
    a, b = round(174.2 * SR), round(174.64 * SR); w = np.minimum(1, np.arange(b - a)[::-1] / (.03 * SR))[:, None]; dry = y[a - o:b - o].copy(); dry[:round(.08 * SR)] = 0; f = round(.02 * SR); dry[round(.08 * SR):round(.08 * SR) + f] *= np.linspace(0, 1, f)[:, None]; q = x.copy(); q[a:b] = x[a:b] * (1 - w) + dry * w
    c = round(173.7 * SR); x = np.concatenate([x[:c], q[c:] * 10 ** (-5 / 20)])
    # The fall: this one bar loses its light and its strength while it runs out.
    a, b = round(170.7 * SR), round(173.3 * SR); f, z, u = x[a:b].copy(), np.zeros((b - a, 2)), np.linspace(0, 1, b - a); last = np.zeros(2)
    for i in range(b - a): last += (f[i] - last) * (1 - np.exp(-2 * np.pi * 9000 * (180 / 9000) ** min(1, u[i] * 1.35) / SR)); z[i] = last
    x[a:b] = z * ((1 - u) ** 1.7)[:, None] * .75; a, b = round(143.5 * SR), round(155.42 * SR); x[a:b] *= 10 ** (-1.5 / 20)
    # The keys without her stand behind the song, as if it were second 240 and on: 142.0 is there 240.0.
    e = np.zeros((round(256 * SR), 2)); e[:min(len(x), len(e))] = x[:len(e)]; p = keys[round(2 * SR):round(15 * SR)] * 10 ** (4 / 20); e[round(240 * SR):round(240 * SR) + len(p)] = p; x = e
  file, info, gains = [np.zeros((int(GAP * SR), 2))], {}, {}; voices = [np.zeros((int(GAP * SR), 2))]
  built = {}
  for k, (_, pieces, loop, lufs) in parts.items():
    y, at = join(x, pieces + ([(loop, loop + TAIL)] if loop else []))
    n = len(pieces) - 1; start = at[n] + (loop - pieces[n][0] if loop else 0); end = at[-1] if loop else len(y) / SR
    body = y[round(start * SR):round(end * SR)]
    if isinstance(lufs, tuple): gains[k] = lufs[1]
    elif loop and not isinstance(lufs, str): gains[k] = lufs - meter.integrated_loudness(body)
    built[k] = (y, start, end, loop)
  for k, (y, start, end, loop) in built.items():
    g = gains.get(k, gains.get(parts[k][3])); y = y * 10 ** (g / 20); off = sum(map(len, file)) / SR
    if (name, k) in LAYERED:
      files, pad = {}, np.zeros((int(GAP * SR), 2))
      for l, (st, rate) in LAYERED[(name, k)].items():
        z, _ = join(stem(src, st), parts[k][1] + [(loop, loop + TAIL)]); z = np.concatenate([pad, z * 10 ** (g / 20), pad]); total += encode(z.mean(1, keepdims=True) if l in ('bass', 'drums') else z, f'{name}-{l}', rate); files[l] = f'/sound/{name}-{l}.m4a'
      info[k] = {'files': files, 'at': GAP, 'from': parts[k][0], 'end': round(GAP + end, 5), 'loop': [round(GAP + start, 5), round(GAP + end, 5)], 'breaths': [round(GAP + start + t - loop, 4) for t in breaths(src, loop, parts[k][1][-1][1])]}; continue
    if not loop: y[-96:] *= np.linspace(1, 0, 96)[:, None]
    info[k] = {'at': round(off, 5), 'from': parts[k][0], 'end': round(off + end, 5), **({'loop': [round(off + start, 5), round(off + end, 5)]} if loop else {})}
    # Where in the file which second of the song stands, when the way into the loop leaves something out.
    if len(parts[k][1]) > 2 or parts[k][1][-1][0] >= 240: info[k]['map'] = [[round(off + sum(q - p for p, q in parts[k][1][:i]), 5), *([p] if p < 240 else [142.2 if src == 'merge-conflict' else 144.6, 0])] for i, (p, _) in enumerate(parts[k][1])]
    a, b = parts[k][1][-1]
    if loop and (src == 'her-sabah-bastan' or b > STEMS[src][1] and a >= STEMS[src][1]): info[k]['breaths'] = [round(off + start + t - loop, 4) for t in breaths(src, a, b)]
    if 'map' in info[k]: info[k]['breaths'] = [round(at + t - p, 4) for (at, *_), (p, q) in zip(info[k]['map'], parts[k][1]) for t in breaths(src, p, q + .001)]
    if name == 'merge' and k in ('main', 'calm'):
      z, _ = join(vox, parts[k][1] + [(loop, loop + TAIL)]); voices += [z * 10 ** (g / 20), np.zeros((int(GAP * SR), 2))]; info[k]['files'] = {'band': '/sound/merge.m4a', 'voice': '/sound/merge-voice.m4a'}
      spots = info[k].get('map') or [[info[k]['at'], parts[k][0]]]; info[k]['words'] = [[round(spots[i][0] + t - p, 3) for t in w] for i, (p, q) in enumerate(parts[k][1]) if p < 240 for w in WORDS[src] if p <= w[0] and w[1] <= q + .05]
    print(f'{name}/{k}: gain {g:+.1f} dB, loop {end - start:.2f} s, true peak {peak(y):.1f} dBTP'); file += [y, np.zeros((int(GAP * SR), 2))]
  if len(voices) > 1: total += encode(np.concatenate(voices).mean(1, keepdims=True), name + '-voice', 40000)
  if name == 'vorathul': total += hurt()
  size = encode(np.concatenate(file), name, {'vorathul': 96000, 'merge': 76000, 'sabah': 80000}.get(name, 96000)); total += size; print('  ', size // 1024, 'KB', round(sum(map(len, file)) / SR, 1), 's'); cuts[name] = {'file': f'/sound/{name}.m4a', 'parts': info}
json.dump(cuts, open(os.path.join(root, 'src/sound/cuts.json'), 'w'), indent=1)
print('all songs', total, 'bytes')
