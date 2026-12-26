"""Pose guides: a jointed adult mannequin (7.3 heads) in a grid, so generated poses share proportions, scale and timing."""
import os, json, numpy as np, cv2
SS, D = 3, np.pi / 180
THIGH, SHANK, FOOT, TORSO, UARM, FARM, HAND = .255, .245, .115, .29, .155, .145, .075
SOLE = .04
def rot(v, ax, a):
    c, s = np.cos(a), np.sin(a); x, y, z = v
    return np.array({'y': (c * x + s * z, y, -s * x + c * z), 'x': (x, c * y - s * z, s * y + c * z)}[ax])
def pose(lean=0, th=(0, 0), kn=(0, 0), ft=(0, 0), arm=(0, 0), el=(20, 20), out=(8, 8), legout=(3, 3), twist=0, roll=0, look=None, lift=0, cross=(0, 0), tail=(200, .2), hipy=None):
    """index 0 = his right, 1 = left. x forward, y up, z = his right. degrees, + is forward. tail = jacket hem direction in the side plane, length"""
    J = {}; hip = np.zeros(3); up = np.array([np.sin(lean * D), np.cos(lean * D), np.sin(roll * D)]); up /= np.linalg.norm(up)
    J['hip'], J['chest'] = hip, hip + up * TORSO
    n = (lean * .45 if look is None else look) * D
    J['neck'] = J['chest'] + up * .045; J['head'] = J['neck'] + np.array([np.sin(n), np.cos(n), 0]) * .065; J['nose'] = J['head'] + np.array([np.cos(n), -np.sin(n), 0]) * .068
    for i, s in ((0, 1), (1, -1)):
        def limb(a, o, L): return np.array([np.sin(a * D) * np.cos(o * D), -np.cos(a * D) * np.cos(o * D), s * np.sin(o * D)]) * L
        p = hip + np.array([-s * np.sin(-twist * D) * .04, 0, s * .045]); k = p + limb(th[i], legout[i], THIGH); a = k + limb(th[i] - kn[i], legout[i], SHANK)
        f = ft[i] * D; J[f'p{i}'], J[f'k{i}'], J[f'a{i}'] = p, k, a
        J[f'q{i}'] = a + np.array([-np.cos(f), -np.sin(f), 0]) * .02 + np.array([np.sin(f), -np.cos(f), 0]) * .018; J[f't{i}'] = J[f'q{i}'] + np.array([np.cos(f), np.sin(f), s * .12]) * FOOT
        sh = J['chest'] + np.array([-s * np.sin(twist * D) * .11, -.012, s * .11]); e = sh + limb(arm[i], out[i], UARM); d = limb(arm[i] + el[i], out[i] + cross[i], 1)
        J[f's{i}'], J[f'e{i}'], J[f'w{i}'], J[f'h{i}'] = sh, e, e + d * FARM, e + d * (FARM + HAND)
    t = tail[0] * D; J['tail'] = hip + up * .02 + np.array([np.cos(t), np.sin(t), 0]) * tail[1]
    low = min(J[f'{c}{i}'][1] for i in (0, 1) for c in 'qt') - .022
    dy = lift - low if hipy is None else hipy
    return {k: v + np.array([0, dy, 0]) for k, v in J.items()}
def draw(img, J, cx, base, H, yaw, pitch, persp=0, wind=0):
    """yaw 0: side view facing right; 90: seen from behind; negative: from the front"""
    def P(v):
        x, y, z = rot(rot(v - (0, .5, 0), 'y', yaw * D), 'x', pitch * D); m = 1 + persp * z; return np.array([cx + x * m * H, base - (y * m + .5) * H]), z
    N, F, B, T = (235, 120, 30), (60, 110, 230), (120, 120, 120), (90, 160, 90)
    parts = []
    def seg(a, b, ra, rb, c, o=0): (p, z), (q, w) = P(J[a]), P(J[b]); parts.append(((z + w) / 2 + o, p, q, ra, rb, c))
    dk = lambda c: tuple(int(v * .6) for v in c)
    for i, c in ((0, N), (1, F)):
        seg(f'p{i}', f'k{i}', .05, .036, c); seg(f'k{i}', f'a{i}', .036, .024, c); seg(f'q{i}', f't{i}', .026, .018, dk(c))
        seg(f's{i}', f'e{i}', .034, .028, c); seg(f'e{i}', f'w{i}', .028, .02, c); seg(f'w{i}', f'h{i}', .02, .013, dk(c))
    seg('hip', 'tail', .06, .008, T, -.03); seg('hip', 'chest', .058, .078, B); seg('chest', 'neck', .03, .026, B)
    seg('neck', 'head', .04, .05, (150, 150, 150)); (a, z), (b, w) = P(J['head']), P(J['nose']); parts.append((w, a, b, .02, .008, (40, 40, 40)))
    for z, p, q, ra, rb, c in sorted(parts, key=lambda t: t[0]):
        for r_, col in ((.006, (0, 0, 0)), (0, c)):
            for t in np.linspace(0, 1, 40):
                x = p + (q - p) * t; cv2.circle(img, tuple(int(round(v * SS)) for v in x), int(round((ra + (rb - ra) * t + r_) * H * SS)), col, -1, cv2.LINE_AA)
def sheet(name, cols, rows, items, H, shift=0, foot=40, persp=0):
    W, HH = 1536, 1024; im = np.full((HH * SS, W * SS, 3), 255, np.uint8); cw, ch = W / cols, HH / rows; meta = []
    for n, (nm, J, yaw, pitch) in enumerate(items):
        cx = (n % cols + .5) * cw + shift; base = (n // cols + 1) * ch - foot
        cv2.line(im, (int((n % cols + .04) * cw * SS), int(base * SS)), (int((n % cols + .96) * cw * SS), int(base * SS)), (190, 190, 190), 2 * SS)
        draw(im, J, cx, base, H, yaw, pitch, persp); meta.append(dict(name=nm, cx=cx - (n % cols) * cw, base=base - (n // cols) * ch, head=float(base - (J['head'][1]) * H - (n // cols) * ch)))
    os.makedirs('gen/guides', exist_ok=True); cv2.imwrite(f'gen/guides/{name}.png', cv2.resize(im, (W, HH), interpolation=cv2.INTER_AREA)[:, :, ::-1])
    json.dump(dict(cols=cols, rows=rows, H=H, frames=meta), open(f'gen/guides/{name}.json', 'w'))
# the sprint: contact, mid-stance, toe-off, flight. The planted foot goes back .30 body heights per pose
half = [dict(th=(34, -14), kn=(8, 98), ft=(14, -80), arm=(-62, 38), el=(72, 88), twist=16, tail=(188, .15)),
        dict(th=(22, 36), kn=(56, 116), ft=(0, -45), arm=(-46, 20), el=(66, 92), twist=4, tail=(180, .155)),
        dict(th=(-30, 80), kn=(10, 78), ft=(-58, 6), arm=(34, -48), el=(86, 74), twist=-14, tail=(194, .15)),
        dict(th=(-34, 66), kn=(40, 34), ft=(-84, 18), arm=(50, -68), el=(80, 66), twist=-20, tail=(200, .15), hipy=.575)]
def flip(d): return {k: (v[::-1] if isinstance(v, tuple) and k != 'tail' else (-v if k in ('twist', 'roll') else v)) for k, v in d.items()}
RUN = half + [flip(d) for d in half]
if __name__ == '__main__':
    st = dict(lean=0, th=(3, -3), kn=(2, 4), arm=(-4, 4), el=(14, 14), out=(10, 10), legout=(7, 7), tail=(262, .06))
    sheet('model', 4, 1, [('side', pose(**st), 0, 0), ('back', pose(**st), 90, 0), ('back34', pose(**st), 40, 0), ('front34', pose(**st), -50, 0)], H=930, foot=44)
    S = [(f'run-side-{i}', pose(**dict(r, lean=24, look=6)), 0, 0) for i, r in enumerate(RUN)]
    K = [(f'run-back-{i}', pose(**dict(r, lean=20, look=4, out=(20, 20), legout=(5, 5), roll=(5 if i < 4 else -5) * (1, 1, .6, 0)[i % 4])), 68, 9) for i, r in enumerate(RUN)]
    for t, L, p in (('side', S, 0), ('back', K, .22)):
        sheet(f'run-{t}-a', 2, 2, L[:4], H=430, persp=p); sheet(f'run-{t}-b', 2, 2, L[4:], H=430, persp=p)
    Q = 34
    sheet('leap', 3, 2, [
        ('leap-takeoff', pose(lean=20, th=(-34, 92), kn=(5, 92), ft=(-62, 10), arm=(105, -62), el=(25, 40), out=(12, 18), twist=-18, tail=(215, .22)), Q, 4),
        ('leap-stretch', pose(lean=20, th=(-68, 84), kn=(14, 8), ft=(-92, 30), arm=(112, -98), el=(8, 8), out=(12, 22), twist=-22, tail=(172, .27), lift=.28), Q - 6, 2),
        ('leap-tuck', pose(lean=30, th=(108, 52), kn=(122, 128), ft=(-8, -70), arm=(-88, 62), el=(25, 45), out=(30, 15), twist=14, tail=(150, .25), lift=.26), Q, 4),
        ('leap-fall', pose(lean=-4, th=(38, -10), kn=(42, 48), ft=(-22, -62), arm=(130, 62), el=(15, 20), out=(38, 72), tail=(118, .24), lift=.12), Q, 4),
        ('leap-land', pose(lean=44, th=(98, 14), kn=(118, 112), ft=(0, -52), arm=(18, -108), el=(4, 10), out=(10, 22), look=0, tail=(150, .24)), Q, 4),
        ('leap-rise', pose(lean=28, th=(56, -4), kn=(64, 44), ft=(0, -30), arm=(-20, 24), el=(40, 45), out=(18, 14), look=2, tail=(190, .2)), Q, 4)], H=400)
    def ride(a, b, t): return dict(lean=27, look=4, th=(62, -12), kn=(76, 48), ft=(0, -6), legout=(8, 10), arm=(-52 + a, 58 + b), el=(38, 26), out=(24, 10), twist=14, tail=(t, .165))
    V = [ride(0, 0, 178), ride(4, 5, 166), ride(8, 2, 188), ride(3, -4, 172)]
    sheet('ride', 4, 2, [(f'ride-back-{i}', pose(**v), 66, 8) for i, v in enumerate(V)] + [(f'ride-side-{i}', pose(**v), 0, 0) for i, v in enumerate(V)], H=400, shift=-18)
    A = -48
    sheet('acts', 3, 2, [
        ('perch-0', pose(lean=-5, look=-4, roll=5, th=(-3, 16), kn=(0, 24), ft=(0, 0), arm=(-14, 30), el=(34, 138), out=(16, 26), legout=(1, 15), cross=(-10, -8), tail=(250, .07)), A, 0),
        ('perch-1', pose(lean=-7, look=-12, roll=5, th=(-3, 16), kn=(0, 24), ft=(0, 0), arm=(-14, 36), el=(34, 134), out=(16, 32), legout=(1, 15), cross=(-10, -8), tail=(212, .17)), A, 0),
        ('stomp-up', pose(lean=14, look=14, th=(112, 84), kn=(118, 88), ft=(4, 2), arm=(128, -80), el=(22, 34), out=(18, 30), twist=-14, tail=(140, .24), lift=.27), A + 14, 0),
        ('stomp-hit', pose(lean=40, look=4, th=(92, 74), kn=(108, 96), ft=(0, 0), arm=(-78, -62), el=(12, 14), out=(28, 32), legout=(18, 18), tail=(165, .2)), A + 14, 0),
        ('stomp-rise', pose(lean=20, look=0, th=(44, 30), kn=(56, 46), ft=(0, 0), arm=(-28, -10), el=(38, 44), out=(24, 24), legout=(14, 14), tail=(200, .14)), A + 14, 0),
        ('stomp-proud', pose(lean=-8, look=-12, th=(4, 4), kn=(2, 6), ft=(0, 0), arm=(-34, -30), el=(92, 88), out=(42, 40), legout=(13, 13), cross=(-78, -76), tail=(228, .13)), A + 8, 0)], H=400)
    U = dict(lean=-11, look=-66, th=(8, -7), kn=(2, 3), ft=(0, 0), legout=(10, 10), arm=(-10, -2), el=(18, 24), out=(20, 18))      # looking up: chest arched, chin to the sky
    sheet('face-up', 3, 1, [(f'face-up-{i}'.replace('-0', ''), pose(**U, tail=t), 46, 6) for i, t in enumerate(((228, .1), (214, .13), (222, .12)))], H=620, foot=150)
