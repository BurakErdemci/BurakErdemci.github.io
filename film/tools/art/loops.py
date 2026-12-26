"""Clips, runner.json and looping previews for the runner. The film's rule: held key poses, no in-betweens."""
import json, os, subprocess, cv2, numpy as np
OUT = os.environ.get('STAGE', '../../public/art/runner'); P = json.load(open('src/runner/packed.json')); BODY = 512
names = list(P['sheets']); img = [cv2.imread(f'{OUT}/{P["sheets"][n]["src"]}', -1).astype(np.float32) for n in names]
STRIDE = 2.68                                # measured by runner.py: travel of the planted foot per pose, 8 poses
R = lambda b, n: [f'{b}-{i}' for i in range(n)]
C = {'run-side': dict(frames=R('run-side', 8), fps=12, loop=True, stride=STRIDE),
     'run-back': dict(frames=R('run-back', 8), fps=12, loop=True, stride=STRIDE),
     'leap': dict(frames=['leap-takeoff', 'leap-stretch', 'leap-tuck', 'leap-fall', 'leap-land', 'leap-rise'], fps=8, loop=False, stride=0),
     'ride-back': dict(frames=['ride-back-1', 'ride-back-2', 'ride-back-3', 'ride-back-2'], fps=8, loop=True, stride=0),
     'ride-side': dict(frames=R('ride-side', 4), fps=8, loop=True, stride=0),
     'perch': dict(frames=['perch-0', 'perch-1'], fps=1.5, loop=True, stride=0),
     'stomp': dict(frames=['stomp-up', 'stomp-hit', 'stomp-rise', 'stomp-proud'], fps=8, loop=False, stride=0),
     'jump-in': dict(frames=R('jump-in', 3), fps=8, loop=False, stride=0),
     'drive-back': dict(frames=R('drive-back', 4), fps=0, loop=False, stride=0),      # fps 0: the film picks the pose, by steering
     'drive-side': dict(frames=R('drive-side', 3), fps=0, loop=False, stride=0),
     'face-up': dict(frames=['face-up', 'face-up-1', 'face-up-2', 'face-up-1'], fps=4, loop=True, stride=0)}
KART = {'unitsPerBody': 2.0, 'rimAboveHip': .055, 'wheel': {'forward': .22, 'up': .1, 'halfGrip': .06}, 'cutAtRim': P['cut'],
        'note': 'kart poses: pivot = seat centre on the cockpit rim. unitsPerBody: 1 body height = 2.0 units of the Kagit Kart model. wheel is measured from the pivot, in body heights'}
json.dump({'unit': BODY, 'sheets': P['sheets'], 'sheetOrder': names, 'frames': {k: v[:6] for k, v in P['frames'].items()}, 'sheetOf': {k: names[v[6]] for k, v in P['frames'].items()}, 'clips': C, 'kart': KART},
          open(f'{OUT}/runner.json', 'w'), indent=1)
def put(c, n, x, y, s):
    X, Y, w, h, px, py, si = P['frames'][n]; q = img[si][Y:Y + h, X:X + w].copy(); q[..., :3] *= q[..., 3:] / 255
    M = np.float32([[s, 0, x - px * s], [0, s, y - py * s]]); t = cv2.warpAffine(q, M, (c.shape[1], c.shape[0]), flags=cv2.INTER_AREA if s < 1 else 1)
    if s < .6: q2 = cv2.resize(q, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); t = cv2.warpAffine(q2, np.float32([[1, 0, x - px * s], [0, 1, y - py * s]]), (c.shape[1], c.shape[0]))
    c[:] = c * (1 - t[..., 3:] / 255) + t[..., :3]
RED, GR, INKC = (28, 0, 232), (80, 74, 74), (10, 10, 10)
def film(name, fps, draw, w, h, secs=4):
    os.makedirs('gen/tmp', exist_ok=True); p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{w}x{h}', '-r', str(fps), '-i', '-', '-r', '60', '-pix_fmt', 'yuv420p', '-crf', '18', f'proof/runner/{name}.mp4'], stdin=subprocess.PIPE)
    for i in range(int(secs * fps)): c = np.empty((h, w, 3), np.float32); draw(c, i); p.stdin.write(np.clip(c, 0, 255).astype(np.uint8).tobytes())
    p.stdin.close(); assert p.wait() == 0
def treadmill(clip, s=1.):
    k = C[clip]; step = k['stride'] * BODY * s / len(k['frames'])
    def d(c, i):
        c[:] = RED; g = c.shape[0] - 60; c[g:] = GR
        for m in range(-1, 12):
            x = int(m * 160 - (i * step) % 160); c[g:g + 14, max(x, 0):max(x + 60, 0)] = INKC if (m + int(i * step // 160)) % 2 else (234, 241, 244)
        put(c, k['frames'][i % len(k['frames'])], c.shape[1] / 2, g, s)
    return d
if __name__ == '__main__' and 'json' not in __import__('sys').argv:
    for fps in (10, 12): film(f'run-side-{fps}', fps, treadmill('run-side'), 1000, 660); film(f'run-back-{fps}', fps, (lambda c, i: (c.__setitem__(slice(None), RED), put(c, C['run-back']['frames'][i % 8], 300, 600, 1.))), 600, 660)
    def acts(c, i):
        c[:] = RED; c[520:] = GR
        for j, (n, k) in enumerate([(n, C[n]) for n in ('leap', 'ride-back', 'ride-side', 'perch', 'stomp')]):
            t = int(i * k['fps'] / 24); f = k['frames']; L = len(f); fr = f[t % L] if k['loop'] else f[min(t % (L + 4), L - 1)]
            y = 520 - (90 if fr in ('leap-stretch', 'leap-tuck', 'stomp-up') else 50 if fr == 'leap-fall' else 0); put(c, fr, 190 + 370 * j, y, .8)
    film('actions', 24, acts, 1860, 600, 6)
    # small: the size he has in the film, on the film's own tones
    def small(c, i):
        for j, b in enumerate((RED, GR, (36, 35, 35), (234, 241, 244))): c[:, j * 480:(j + 1) * 480] = b
        for j in range(4):
            put(c, C['run-side']['frames'][i % 8], j * 480 + 80, 180, 100 / 512); put(c, C['run-back']['frames'][i % 8], j * 480 + 190, 180, 100 / 512)
            put(c, C['ride-side']['frames'][i // 2 % 4], j * 480 + 290, 180, 100 / 512); put(c, 'perch-0', j * 480 + 390, 180, 100 / 512)
    film('small-100px', 12, small, 1920, 200)
    c = np.empty((200, 1920, 3), np.float32); small(c, 3); cv2.imwrite('proof/runner/small-100px.png', c)
    for clip in ('run-side', 'run-back'):                       # contact sheet, pivots on one line
        c = np.empty((640, 3680, 3), np.float32); c[:] = RED; c[600:] = GR
        for i, n in enumerate(C[clip]['frames']): put(c, n, 230 + i * 460, 590, .95); cv2.line(c, (230 + i * 460, 580), (230 + i * 460, 602), (0, 255, 255), 2)
        cv2.imwrite(f'proof/runner/{clip}-contact.jpg', c)
        # onion: every pose on the same pivot; heads must stack
        c = np.empty((640, 900, 3), np.float32); c[:] = (234, 241, 244); acc = []
        for n in C[clip]['frames']: q = c.copy(); put(q, n, 450, 600, 1.); acc.append(q)
        cv2.imwrite(f'proof/runner/{clip}-onion.jpg', np.mean(acc, 0))
