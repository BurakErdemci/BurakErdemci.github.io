"""PNG sources -> compressed WebP + manifest.json"""
import json, os, subprocess, cv2
P = '../../public/art'
Q = dict(back=78, body=80, hand=82, keyboard=78, key=88, impact=82)
Q['keyboard-front'] = 82; Q['shards-front'] = 82
Z = ['back', 'body', 'keyboard', 'key', 'keyboard-front', 'impact', 'hand', 'shards-front']
tot = 0
for n in Z + ['keyboard-close'] + (['present'] if os.path.exists('src/present.png') else []):
    subprocess.run(['cwebp', '-quiet', '-preset', 'drawing', '-sharp_yuv', '-m', '6', '-q', str(Q.get(n, 82)), '-alpha_q', '90', f'src/{n}.png', '-o', f'{P}/{n}.webp'], check=True)
    s = os.path.getsize(f'{P}/{n}.webp'); tot += s if n in Z else 0; print(n, s // 1024, 'KB')
print('main picture', tot // 1024, 'KB')
KEY = [1456, 1774]; ROOT = [1454, 1768]
piv = {'back': [1570, 1310], 'body': [2100, 2048], 'keyboard': KEY, 'key': KEY, 'keyboard-front': KEY, 'impact': ROOT, 'hand': [1330, 1010], 'shards-front': ROOT}
m = {'canvas': [3072, 2048], 'layers': {n: {'src': f'{n}.webp', 'z': i, 'pivot': piv[n]} for i, n in enumerate(Z)}, 'keyCenter': KEY, 'fingertip': [1446, 1774],
     'range': {'hand': {'up': 120, 'down': 50, 'rotateDeg': 4}, 'key': {'down': 20}},
     'notes': {'keyboard-front': 'keys in front of the pressed key; same depth and transform as keyboard, hides the skirt of the sinking key',
               'impact': 'burst from the fingertip; scale and fade it from its pivot at the press'}}
m['extras'] = {'keyboard-close': {'src': 'keyboard-close.webp', 'size': [1536, 1024], 'rect': [1161, 1559, 600, 400], 'note': 'optional: keyboard with the open well at 2.56x density, cross-fade in over keyboard when the dive magnifies past 1.5x'}}
if os.path.exists('src/present.png'):
    h, w = cv2.imread('src/present.png', -1).shape[:2]; m['present'] = json.load(open('present.json')); assert m['present']['canvas'] == [w, h]
json.dump(m, open(f'{P}/manifest.json', 'w'), indent=2)
