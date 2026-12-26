"""Cut the bare feet of Her Sabah Baştan out of the owner's chosen recording: one m4a with six single steps, STEP seconds apart.

  python tools/steps.py <yagmurda-kosu-1.wav>     (needs numpy scipy soundfile)

The recording, somebody running barefoot over a wet street, was made with OpenAI's Sound tool and picked by the owner by ear.
"""
import os, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
STEP, LEN = .5, .33
x, sr = sf.read(sys.argv[1]); assert sr == 48000; x = x.mean(1); x = sosfilt(butter(2, 60, 'high', fs=sr, output='sos'), x)
h = sr // 1000; e = np.sqrt(np.convolve(x ** 2, np.ones(3 * h) / (3 * h), 'same'))
# About where the nine lie; the skin touches where the level first leaves the quiet between two steps.
rough = [.14, .48, .78, 1.10, 1.42, 1.76, 2.08, 2.40, 2.74]; on = []
for t in rough:
  a, b = round((t - .06) * sr), round((t + .1) * sr); top = e[a:b].max(); on.append((a + int(np.argmax(e[a:b] > top * .16))) / sr)
print('onsets', [round(t, 3) for t in on])
# In the order in which he uses them: the two he is alone with first, neighbours in the recording never next to each other.
out = np.zeros(round(6 * STEP * sr))
for k, i in enumerate([5, 3, 7, 4, 2, 6]):
  a = round((on[i] - .006) * sr); n = min(round(LEN * sr), round((on[i + 1] - .012) * sr) - a if i + 1 < len(on) else len(x) - a); y = x[a:a + n].copy()
  y[:round(.003 * sr)] *= np.linspace(0, 1, round(.003 * sr)); f = round(.09 * sr); y[-f:] *= np.cos(np.linspace(0, np.pi / 2, f)) ** 2
  loud = np.sqrt((y[:round(.12 * sr)] ** 2).mean()); y = .85 * np.tanh(y * .17 / loud / .85);  # equally loud, and the slap rounded off: it would eat all the room the rest needs
  s = round((.02 + k * STEP) * sr); out[s:s + n] = y; print(k, 'from', round(on[i], 3), round(n / sr, 2), 's, peak', round(float(np.abs(y).max()), 2))
with tempfile.TemporaryDirectory() as t:
  w = os.path.join(t, 'a.wav'); sf.write(w, out, sr, subtype='PCM_24'); o = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public/sound/steps.m4a')
  subprocess.run(['afconvert', w, o, '-f', 'm4af', '-d', 'aac', '-b', '80000', '-s', '2', '-q', '127'], check=True); print(os.path.getsize(o), 'bytes')
