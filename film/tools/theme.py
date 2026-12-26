"""Cut the film's own song into layers: public/sound/theme/*.m4a and src/sound/theme.json.

  python tools/theme.py <dir of the take: song.wav katman/ analysis.json>   (needs numpy scipy soundfile pyloudnorm; macOS afconvert)

Layers are drums, bass and `band` (brass, keys and the rest). Every layer of a chunk is cut at the same sample. Times are seconds of the song.
"""
import json, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf, pyloudnorm as pl
from scipy.signal import butter, iirpeak, lfilter, sosfilt
src, SR, PAD = sys.argv[1], 48000, 0.08
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); out = os.path.join(root, 'public/sound/theme'); os.makedirs(out, exist_ok=True)
rd = lambda n: sf.read(os.path.join(src, n), dtype='float32')[0]
beats = [b for b in json.load(open(src + '/analysis.json'))['beats']]
bars = [b['time_s'] for b in beats if b['bar_position'] == 1]; T = lambda n: bars[n - 1]
song, vox, bvox, drums, bass = (rd(n) for n in ('song.wav', 'katman/vocals.wav', 'katman/backing-vocals.wav', 'katman/drums.wav', 'katman/bass.wav'))
n = min(map(len, (song, vox, bvox, drums, bass))); song, vox, bvox, drums, bass = (x[:n] for x in (song, vox, bvox, drums, bass))
# Not what is left of the record when the rest is taken away: that still has the singer in it, faintly, and he would sing where he must not.
band = sum(rd(f'katman/{k}.wav')[:n] for k in ('guitar', 'keyboard', 'percussion', 'brass', 'strings', 'synth', 'woodwinds')); inst = drums + bass + band
# Is the grid where the drums are?
e = np.abs(drums.mean(1)); f = 48; e = e[:len(e) // f * f].reshape(-1, f).max(1); d = np.maximum(0, np.diff(e))
off = [int(np.argmax(d[max(0, round(b['time_s'] * 1000) - 40):round(b['time_s'] * 1000) + 40])) - 40 for b in beats if 15 < b['time_s'] < 81]; print('drum attack against the grid, ms: median', np.median(off), 'quartiles', np.percentile(off, [25, 75]))
lufs = pl.Meter(SR).integrated_loudness; g = 10 ** ((-20.5 - lufs(inst[int(T(29) * SR):int(T(37) * SR)])) / 20); print('gain', round(20 * np.log10(g), 1), 'dB')
# id: first bar, bar after the last
CHUNKS = {'a': (9, 17), 'b': (17, 37), 'race': (72, 89), 'last': (97, 107), 'out': (111, 118.7)}
# The band plays the long instrumental harder than the rest of the record; in the film a part must not be a jump in level.
TRIM = {'race': -3.5, 'last': -2, 'out': -2.5}
RATE = {'drums': 80000, 'bass': 64000, 'band': 56000}
total, info = 0, {}
def enc(x, name, rate):
  global total
  with tempfile.TemporaryDirectory() as t:
    w = t + '/a.wav'; sf.write(w, x, SR, subtype='PCM_24'); o = f'{out}/{name}.m4a'
    subprocess.run(['afconvert', w, o, '-f', 'm4af', '-d', 'aac', '-b', str(rate), '-s', '2', '-q', '127'], check=True)
  total += os.path.getsize(o); print(f'  {name}: {os.path.getsize(o) // 1024} KB')
for k, (a, b) in CHUNKS.items():
  t0 = T(a) - PAD; t1 = (T(int(b)) + (b % 1) * 1.86 if b % 1 else T(b)) + PAD; s, z = round(t0 * SR), min(n, round(t1 * SR)); info[k] = {'at': round(s / SR, 5), 'first': a, 'last': int(np.ceil(b)) - 1}
  fade = np.ones(z - s); 
  if k == 'out': fade[-SR // 4:] = np.linspace(1, 0, SR // 4) ** 2
  for name, x in (('drums', drums), ('bass', bass.mean(1, keepdims=True)), ('band', band)): enc(x[s:z] * g * 10 ** (TRIM.get(k, 0) / 20) * fade[:, None], f'{k}-{name}', RATE[name])
# The sung joke: "One key down" and the neighbour are the chorus voices, the line between them is hers. She goes on, the cut does not.
def ramp(x, a, b, r=0.012):
  y = np.zeros_like(x); s, z, q = round(a * SR), round(b * SR), round(r * SR); y[s:z] = x[s:z]; y[s:s + q] *= np.linspace(0, 1, q)[:, None]; y[z - q:z] *= np.linspace(1, 0, q)[:, None]; return y
def voice(name, x, a, b):
  s, z = round(a * SR), round(b * SR); enc(x[s:z] * g, name, 96000); info[name] = {'at': round(s / SR, 5), 'end': round(z / SR, 5)}
# The neighbour lives above: his answer comes through a ceiling, from the right, and a little louder than the record has it.
up = sosfilt(butter(2, [420, 2600], 'band', fs=SR, output='sos'), ramp(bvox, 55.78, 57.08, .05).mean(1)) * 2.3; room = up.copy()
for ms, a in ((23, .35), (41, .28), (67, .2), (103, .12)): room[round(ms * SR / 1000):] += up[:-round(ms * SR / 1000)] * a
voice('sung', ramp(vox, 52.79, 55.8) + ramp(bvox, 52.7, 55.78) + np.stack([room * .55, room], 1), 52.65, 57.25)
y = ramp(vox, 187.25, 198.15) + ramp(bvox, 188.9, 198.15); f = round(1.4 * SR); z = round(198.15 * SR); y[z - f:z] *= np.linspace(1, 0, f)[:, None]
voice('head', y, 187.2, 198.2)
# Verse two, for the race in the book: "I drew a road across a book / The binding made a curb / The first car took the corner wide / And underlined a verb".
# It lies over the same four bars of verse one, 28 bars earlier, whose band is already here.
back = T(45) - T(17); LINE = ramp(vox, 82.0, 89.75, .02); voice('road', LINE, 81.95, 89.8); info['road'] = {k: round(v - back, 5) for k, v in info['road'].items()}
# The finale: he, then the city. His last word trails off on the record; here it is what the joke hangs on.
y = ramp(vox, 199.6, 201.42, .02); s0, s1 = round(200.72 * SR), round(201.42 * SR); y[s0:s1] *= np.linspace(1, 2.6, s1 - s0)[:, None]
pk = sosfilt(butter(2, [1800, 5200], 'band', fs=SR, output='sos'), y, axis=0); voice('undo', y + .7 * pk, 199.55, 201.5)
voice('dare', ramp(bvox, 204.55, 206.5, .02), 204.5, 206.55)
# Page colours, one instrument each, small and mono: laid under bass and light drums where somebody reads.
six = lambda a, b: [(beats[i]['time_s'] + (beats[i + 1]['time_s'] - beats[i]['time_s']) * q / 4, (beats[i]['bar_position'] - 1) * 4 + q) for i in range(len(beats) - 1) if T(a) - 1e-3 <= beats[i]['time_s'] < T(b) - 1e-3 for q in range(4)]
flt = lambda x, f, kind, o=2: sosfilt(butter(o, f, kind, fs=SR, output='sos'), x, axis=0)
stem = {k: rd(f'katman/{k}.wav')[:n].mean(1) for k in ('keyboard', 'guitar', 'synth', 'brass', 'percussion')}
def colour(name, a, b, x, db):
  s, z = round((T(a) - PAD) * SR), round((T(b) + PAD) * SR); y = x[s:z] * 10 ** (db / 20) / np.sqrt((x[round(T(a) * SR):round(T(b) * SR)] ** 2).mean()); enc(y[:, None], 'c-' + name, 32000 if name == 'gallop' else 40000); info['c-' + name] = {'at': round(s / SR, 5), 'first': a, 'last': b - 1}
even = lambda x, w: x / (np.sqrt(np.convolve(x ** 2, np.ones(w) / w, 'same')) + 2e-4)
x = even(flt(stem['keyboard'], [220, 5200], 'band') + .6 * flt(stem['guitar'], [300, 5000], 'band'), 9600); y = np.zeros(n); clip = np.arange(int(.095 * SR)); clip = np.exp(-clip / SR / .045) * np.minimum(1, clip / 96) * np.minimum(1, (len(clip) - clip) / 300)
for t, k in six(25, 33):
  if k in (2, 5, 8, 10, 13): i = round(t * SR); y[i:i + len(clip)] += x[i:i + len(clip)] * clip * {2: 1, 5: .7, 8: .5, 10: 1, 13: .75}[k]
colour('keys', 25, 33, y, -31)
hat, rim = flt(drums.mean(1), 5200, 'high'), flt(drums.mean(1), [1500, 3600], 'band'); y = np.zeros(n)
def best(x, ln):
  s, z = round(T(81) * SR), round(T(85) * SR); i = s + int(np.argmax(np.abs(x[s:z]))) - 60; c = x[i:i + ln]; return c / np.abs(c).max() * np.exp(-np.arange(ln) / SR / .012)
h, r = best(hat, int(.03 * SR)), best(rim, int(.05 * SR)); tick, tock = (lfilter(*iirpeak(f, 9, fs=SR), r) * 3 for f in (1950, 2620))
for t, k in six(81, 88):
  v, q = (tick, .8) if k % 4 == 0 else (tock, .45 if k == 14 else .65) if k % 4 == 2 else (h, .2); i = round(t * SR); y[i:i + len(v)] += v * q
colour('clock', 81, 88, flt(y, 7000, 'low', 1), -33.5)
# Gallop: the record's own kick, two short and one long, for the last run to the house.
low = flt(drums.mean(1), [55, 900], 'band'); hoof = best(low, int(.09 * SR)); hoof = hoof * np.exp(-np.arange(len(hoof)) / SR / .03); y = np.zeros(n)
for t, k in six(81, 88):
  q = {0: 1, 2: .55, 3: .75}.get(k % 4)
  if q: i = round(t * SR); y[i:i + len(hoof)] += hoof * q
colour('gallop', 81, 88, y, -29)
x = even(flt(stem['keyboard'] + stem['synth'], [160, 3400], 'band'), 24000); y = x.copy()
for ms, q in ((61, .5), (97, .42), (151, .36), (223, .3), (331, .24), (467, .18)): d = ms * SR // 1000; y[d:] += x[:-d] * q
colour('hold', 97, 105, flt(y, 2600, 'low'), -31)
# A hand in the bell: no bottom, no top, the nose of a harmon mute, and the attack rounded off.
x = flt(flt(stem['brass'], 850, 'high', 4), 3600, 'low', 2); x = x + 1.6 * lfilter(*iirpeak(1650, 3.5, fs=SR), x) + .5 * lfilter(*iirpeak(2900, 5, fs=SR), x)
env = np.sqrt(np.convolve(x ** 2, np.ones(960) / 960, 'same')) + 1e-5; soft = np.zeros(n // 240 + 1); e = env[::240][:len(soft)]; v = 0
for i in range(len(e)): v += (e[i] - v) * (.12 if e[i] > v else .5); soft[i] = v
x = x * np.interp(np.arange(n), np.arange(len(e)) * 240, np.minimum(1, soft[:len(e)] / e)) / (1 + env / np.percentile(env, 97))
colour('answer', 111, 116, x, -37); colour('answer2', 12, 16, x, -37)
json.dump({'chunks': info, 'beats': [[round(b['time_s'], 4), b['bar_position']] for b in beats], 'bars': [round(b, 4) for b in bars]}, open(root + '/src/sound/theme.json', 'w'), separators=(',', ':'))
print('total', total, 'bytes')
for a, b, nm in ((29, 37, 'chorus'), (17, 25, 'verse'), (73, 81, 'race'), (81, 89, 'cool'), (9, 16, 'groove')):
  k = slice(int(T(a) * SR), int(T(b) * SR)); print(nm, 'LUFS all', round(lufs(inst[k] * g), 1), 'bass', round(lufs(bass[k] * g), 1), 'drums', round(lufs(drums[k] * g), 1), 'band', round(lufs(band[k] * g), 1))
