"""Pictures of the plain view that the film does not have in this form. usage: python tools/sade/pack.py <folder with the captures> [part...]
Captures: capture/README.md. Needs pillow, numpy, opencv-python-headless, scipy (tools/art/.venv has them)."""
import json, sys, subprocess
from pathlib import Path
from PIL import Image
sys.path.insert(0, str(Path(__file__).parent / 'capture'))
from matte import matte
HERE = Path(__file__).resolve().parent.parent.parent
FILM = HERE / 'public'
CAP = Path(sys.argv[1])
OUT = FILM / 'sade'
OUT.mkdir(parents=True, exist_ok=True)
def save(im, name, q=84): im.save(OUT / f'{name}.webp', quality=q, method=6, alpha_quality=92)
def fit(im, w): return im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if im.width > w else im

def small():
    """The man at the keys and the desk: the film's own layers for sharp screens, these for small ones."""
    for n in ['back', 'body', 'keyboard', 'key', 'keyboard-front', 'impact', 'hand', 'shards-front']: save(fit(Image.open(FILM / f'art/{n}.webp'), 1720), f'him/{n}', 80)
    for n in ['room', 'desk', 'items', 'body-away', 'body-turned', 'chair']: save(fit(Image.open(FILM / f'art/finale/{n}.webp'), 1720), f'desk/{n}', 80)
def runner():
    A = FILM / 'art/runner'; J = json.loads((A / 'runner.json').read_text())
    sheets = {n: Image.open(A / s['src']) for n, s in J['sheets'].items()}
    def pack(names, k, out):
        x = y = row = 0; W = 1100; at = {}; cells = []
        for n in names:
            a = J['frames'][n]; im = sheets[J['sheetOf'][n]].crop((a[0], a[1], a[0] + a[2], a[1] + a[3]))
            im = im.resize((round(a[2] * k), round(a[3] * k)), Image.LANCZOS)
            if x + im.width > W: x = 0; y += row + 2; row = 0
            at[n] = [x, y, im.width, im.height, round(a[4] * k, 1), round(a[5] * k, 1)]; cells.append((im, x, y)); x += im.width + 2; row = max(row, im.height)
        s = Image.new('RGBA', (W, y + row)); [s.paste(im, (a, b)) for im, a, b in cells]; save(s, out, 86)
        return {'size': [W, y + row], 'unit': round(512 * k, 1), 'at': at}
    small = [f'run-side-{i}' for i in range(8)] + ['leap-takeoff', 'leap-stretch', 'leap-fall', 'leap-land', 'leap-rise', 'stomp-up', 'stomp-hit', 'stomp-rise', 'stomp-proud', 'perch-0', 'perch-1', 'face-up', 'face-up-1', 'face-up-2', 'jump-in-0', 'drive-side-0']
    (OUT / 'runner.json').write_text(json.dumps(pack(small, .29, 'runner')))
    # The driver behind the horse: four poses side by side.
    s = Image.new('RGBA', (1880, 460))
    for i in range(4):
        a = J['frames'][f'ride-side-{i}']; s.paste(sheets['acts'].crop((a[0], a[1], a[0] + a[2], a[1] + a[3])), (470 * i + round(175 - a[4]), round(452 - a[5])))
    save(s, 'driver', 84)
def book():
    P = CAP / 'pop'; O = {}
    for f in sorted(P.glob('*-b.png')):
        n = f.name[:-6]; im = Image.fromarray(matte(f, P / f'{n}-w.png'), 'RGBA'); b = im.getchannel('A').getbbox()
        if not b: continue
        save(im.crop(b), f'book/{n}', 82); O[n] = [v / 2 for v in b]
    (HERE / 'tools/sade/book.json').write_text(json.dumps(O))
def karts():
    P = CAP / 'kart'; at = json.loads((P / 'at.json').read_text()); K = .94; x = y = row = 0; W = 2040; cells = []; O = {}
    for n, pts in at.items():
        O[n] = []
        for i, (px, py) in enumerate(pts):
            f = P / f'{n}-{i:02d}-b.png'; im = Image.fromarray(matte(f, P / f'{n}-{i:02d}-w.png'), 'RGBA'); b = im.getchannel('A').getbbox(); im = im.crop(b)
            im = im.resize((round(im.width * K), round(im.height * K)), Image.LANCZOS)
            if x + im.width > W: x = 0; y += row + 2; row = 0
            cells.append((im, x, y)); O[n].append([x, y, im.width, im.height, round(px, 1), round(py, 1), round(600 + b[0] / 2 - px, 1), round(430 + b[1] / 2 - py, 1)]); x += im.width + 2; row = max(row, im.height)
    s = Image.new('RGBA', (W, y + row)); [s.paste(im, (a, b)) for im, a, b in cells]; save(s, 'book/karts', 80)
    (OUT / 'book/karts.json').write_text(json.dumps({'scale': 2 * K, 'at': O}))
def wave():
    """Her Sabah Bastan: the owner's drawing of the night as a wave (stil/tur4/03-lacivert-sel.png), pulled apart so that it can move.
    Enlarge it first with the film's own tool: K=4 tools/art/upscale.py <captures>/dalga <drawing>"""
    import cv2, numpy as np
    from scipy import ndimage as nd
    S = 2640 / 1672; X0 = 440                                   # drawing px -> double density; what lies left of X0 is under the list
    big = cv2.imread(str(CAP / 'dalga/03-lacivert-sel.png'))[:, :, ::-1]
    im = cv2.resize(big, (2640, round(941 * S)), interpolation=cv2.INTER_AREA); H, W = im.shape[:2]
    NAVY = np.median(im[(im.astype(int).sum(2) < 170)], axis=0).astype(np.uint8)
    px = lambda pts: (np.array(pts, np.float32) * S).round().astype(np.int32)
    area = lambda pts: cv2.fillPoly(np.zeros((H, W), np.uint8), [px(pts)], 255, cv2.LINE_AA)
    out = {'navy': '#%02x%02x%02x' % tuple(int(v) for v in NAVY)}
    base = im.copy()
    # him, with the night that is inside his outline
    man = area([(733,392),(754,392),(778,443),(800,453),(870,455),(945,461),(968,480),(988,540),(1004,592),(1056,582),(1030,540),(996,452),(965,412),(958,392),(985,386),(1010,408),(1007,440),(1045,520),(1078,557),(1096,570),(1108,563),(1102,530),(1116,503),(1145,497),(1172,508),(1184,535),(1175,567),(1152,583),(1143,590),(1168,620),(1194,690),(1229,733),(1259,770),(1253,804),(1222,804),(1207,762),(1161,702),(1128,628),(1100,654),(1070,692),(1040,707),(1000,704),(962,692),(936,640),(913,588),(860,619),(802,640),(787,668),(755,672),(732,648),(697,627),(697,603),(760,607),(800,597),(860,561),(910,527),(918,511),(860,501),(800,481),(770,493),(745,483),(736,430)])
    empty = im.copy(); empty[cv2.dilate(man, np.ones((25, 25), np.uint8)) > 0] = NAVY; up = np.roll(empty, round(190 * S), axis=0)
    m = cv2.erode(man, np.ones((9, 9), np.uint8))[..., None] / 255
    base = (base * (1 - m) + up * m).round().astype(np.uint8)
    def cut(mask, name, q=86):
        a = Image.fromarray(np.dstack([im, mask]), 'RGBA'); b = a.getchannel('A').getbbox(); save(a.crop(b), f'wave/{name}', q)
        half = a.crop(b); save(half.resize((half.width // 2, half.height // 2), Image.LANCZOS), f'wave/{name}-1x', q)
        out[name] = [round((b[0] / S - X0) / 1232 * 100, 3), round(b[1] / H * 100, 3), round((b[2] - b[0]) / S / 1232 * 100, 3), round((b[3] - b[1]) / H * 100, 3)]
    cut(man, 'swept')
    # the notes that fly on their own: yellow, closed over the tape and the pen line round it
    y = (im[..., 0] > 200) & (im[..., 1] > 160) & (im[..., 2] < 155)
    boxes = [(1299,60,1350,142),(1410,122,1454,182),(1317,192,1394,303),(1452,278,1518,344),(1386,368,1452,446),(1462,442,1512,497),(1320,486,1392,564),(1419,648,1466,690),(1456,732,1512,784),(1159,100,1244,210),(1077,58,1147,145),(821,62,911,170),(929,128,997,198),(759,294,806,355),(1047,428,1084,474),(1217,644,1262,684),(556,494,660,580),(652,645,734,734),(822,690,926,768),(991,758,1118,858),(1270,850,1398,932),(1516,855,1600,920),(1225,26,1276,88)]
    hole = np.zeros((H, W), np.uint8); sprites = []
    for x0, y0, x1, y1 in boxes:
        a = np.zeros((H, W), bool); sl = np.s_[round(y0*S):round(y1*S), round(x0*S):round(x1*S)]; a[sl] = y[sl]
        a = nd.binary_closing(a, iterations=9); lab, n = nd.label(a); a = lab == (np.bincount(lab.ravel())[1:].argmax() + 1); a = nd.binary_fill_holes(a); a = nd.binary_opening(a, iterations=4); a = nd.binary_dilation(a, iterations=4)
        mask = cv2.GaussianBlur(a.astype(np.uint8) * 255, (3, 3), 0); hole = np.maximum(hole, cv2.dilate(mask, np.ones((5, 5), np.uint8)))
        q = Image.fromarray(np.dstack([im, mask]), 'RGBA'); b = q.getchannel('A').getbbox(); sprites.append((q.crop(b), b))
    small = cv2.inpaint(cv2.resize(base, (W // 2, H // 2), interpolation=cv2.INTER_AREA), cv2.resize(hole, (W // 2, H // 2)), 4, cv2.INPAINT_TELEA)
    # a print has no greys: what is filled in is either night or paper
    fill = cv2.resize(small, (W, H), interpolation=cv2.INTER_CUBIC); PAPER = np.median(im[:200, -200:].reshape(-1, 3), axis=0); fill = np.where(fill.astype(int).sum(2, keepdims=True) > 430, PAPER, NAVY); f = hole[..., None] / 255; base = (base * (1 - f) + fill * f).round().astype(np.uint8)
    x = yy = row = 0; cells = []; out['notes'] = []
    for q, b in sprites:
        if x + q.width > 900: x = 0; yy += row + 4; row = 0
        cells.append((q, x, yy)); out['notes'].append([x, yy, q.width, q.height, round((b[0] / S - X0) / 1232 * 100, 3), round(b[1] / H * 100, 3)]); x += q.width + 4; row = max(row, q.height)
    sheet = Image.new('RGBA', (900, yy + row)); [sheet.paste(q, (a, c)) for q, a, c in cells]; out['sheet'] = list(sheet.size); save(sheet, 'wave/notes', 86)
    # towards the list the wave is swallowed by the ink of the page
    r = np.random.default_rng(4); n = sum(cv2.resize(r.random((H // k, W // k)).astype(np.float32), (W, H), interpolation=cv2.INTER_CUBIC) * g for k, g in [(60, .5), (22, .3), (8, .2)])
    t = np.clip((np.arange(W) / S - X0 - 6) / 190, 0, 1)[None]; ink = cv2.GaussianBlur((n > .2 + 1.05 * t).astype(np.float32), (3, 3), 0)[..., None]
    front = base.copy(); base = (base * (1 - ink) + NAVY * ink).round().astype(np.uint8); front = (front * (1 - ink) + NAVY * ink).round().astype(np.uint8)
    c = Image.fromarray(base[:, round(X0 * S):]); save(c, 'wave/wave', 80); save(c.resize((c.width // 2, c.height // 2), Image.LANCZOS), 'wave/wave-1x', 82)
    im = front
    cut(area([(X0,520),(470,548),(520,575),(560,600),(600,592),(640,640),(690,668),(720,720),(770,735),(800,722),(850,760),(905,752),(960,800),(1010,790),(1080,822),(1130,800),(1200,838),(1260,824),(1330,862),(1400,850),(1470,880),(1540,858),(1600,900),(1660,905),(1672,941),(X0,941)]), 'front', 80)
    (HERE / 'tools/sade/wave.json').write_text(json.dumps(out)); print(out['navy'])
def vesper():
    V = HERE.parent / 'malzeme-gamachine/vesper'
    # The flight ends on the very picture that stands there without it.
    flight = V / 'b1_sunrise_flight.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '0.5', '-t', '3.7', '-i', flight, '-an', '-vf', 'fps=30,scale=1600:900', '-c:v', 'libx264', '-crf', '27', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT / 'vesper.mp4'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '4.17', '-i', flight, '-frames:v', '1', CAP / 'vesper-son.png'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '0.8', '-t', '3.9', '-i', FILM / 'districts/popup/phone.mp4', '-an', '-vf', 'scale=360:-2', '-c:v', 'libx264', '-crf', '29', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT / 'phone.mp4'], check=True)
    im = Image.open(CAP / 'vesper-son.png').convert('RGB'); save(fit(im, 2560), 'vesper', 78); save(fit(im, 1440), 'vesper-1x', 78)
def windows():
    im = Image.open(CAP / 'cap/1280-2.33.png').convert('RGB'); save(im, 'windows', 86); save(fit(im, 1440), 'windows-1x', 86)
    save(Image.open(CAP / 'cap/390-2.33.png').convert('RGB'), 'windows-tall', 84)
for d in ['him', 'desk', 'book', 'wave']: (OUT / d).mkdir(exist_ok=True)
for f in (sys.argv[2:] or ['small', 'runner', 'book', 'karts', 'wave', 'vesper', 'windows']): globals()[f]()
