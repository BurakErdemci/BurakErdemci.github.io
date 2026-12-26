"""Pose guides for the kart clips. 1 body height = 2.0 units of the Kagit Kart model (src/characters/models.js), hip 0.055 body under the rim."""
import numpy as np, guides as g
RIM_UP, HALF, WHEEL = .055, .24, (.22, .155, .06)          # cockpit rim above the hip, hull half width, steering wheel: forward, up from the hip, half grip
def ik(J, i, hand, s, pole):
    """put hand i on a target, elbow toward pole"""
    a, L1, L2 = J[f's{i}'], g.UARM, g.FARM + g.HAND * .55; v = np.array(hand, float) - a; d = min(np.linalg.norm(v), (L1 + L2) * .995); u = v / np.linalg.norm(v)
    x = (L1 * L1 - L2 * L2 + d * d) / (2 * d); h = np.sqrt(max(L1 * L1 - x * x, 0)); p = np.array(pole, float); p -= u * (p @ u); p /= np.linalg.norm(p)
    e = a + u * x + p * h; w = a + u * d; f = (w - e) / np.linalg.norm(w - e); J[f'e{i}'] = e; J[f'w{i}'] = e + f * g.FARM; J[f'h{i}'] = w + f * g.HAND * .3
def seated(hips=0, grip=(1, 1), rim=(0, 0), face=0, cut=True, **k):
    """hips = height of the hip above its seated place"""
    k.setdefault('th', (84, 84)); k.setdefault('kn', (30, 30)); J = g.pose(**k, hipy=0); c = J['hip'].copy()
    J = {n: v - c + np.array([0, hips - RIM_UP, 0]) for n, v in J.items()}       # y = 0 is the rim
    for i, s in ((0, 1), (1, -1)):
        if grip[i]: ik(J, i, (WHEEL[0], WHEEL[1] - RIM_UP, s * WHEEL[2]), s, (0, -1, s * .7))
        if rim[i]: ik(J, i, (rim[i], .01, s * HALF), s, (-.6, .2, s))
    if face: h = J['head']; J['nose'] = h + np.array([np.cos(face * g.D) * .068, 0, np.sin(face * g.D) * .068])
    if cut:
        for i in (0, 1): J[f'k{i}'] = J[f'a{i}'] = J[f'q{i}'] = J[f't{i}'] = J[f'p{i}']
        J['tail'] = J['hip']
    return J
if __name__ == '__main__':
    B = dict(lean=2, look=2, out=(10, 10), tail=(200, .05))
    g.sheet('drive-back', 2, 2, [
        ('drive-back-0', seated(**B), 68, 10), ('drive-back-1', seated(**dict(B, roll=-17, lean=8)), 68, 10),
        ('drive-back-2', seated(**dict(B, roll=17, lean=8)), 68, 10),
        ('drive-back-3', seated(**dict(B, lean=-3, look=-8, grip=(0, 1), arm=(172, 0), el=(8, 0), out=(14, 0), twist=-8)), 68, 10)], H=620, foot=70)
    S = dict(out=(10, 10), tail=(195, .09))
    g.sheet('drive-side', 2, 2, [
        ('drive-side-0', seated(lean=-9, look=0, **S), 0, 0), ('drive-side-1', seated(**dict(S, tail=(188, .13)), lean=24, look=8), 0, 0),
        ('drive-side-2', seated(lean=-4, look=0, face=78, **S), 0, 0),
        ('drive-side-3', seated(lean=-7, look=-4, face=70, grip=(0, 1), arm=(62, 0), el=(88, 0), **dict(S, out=(34, 0))), 0, 0)], H=620, foot=70)
    g.sheet('jump-in', 3, 1, [
        ('jump-in-0', seated(hips=.33, cut=False, grip=(0, 0), rim=(-.02, 0), lean=-6, look=8, th=(96, 74), kn=(52, 36), ft=(14, 24), arm=(0, 128), el=(0, 30), out=(0, 34), roll=9, tail=(150, .16)), 34, 6),
        ('jump-in-1', seated(hips=.17, cut=False, grip=(0, 0), rim=(-.03, .02), lean=10, look=10, th=(92, 80), kn=(66, 58), ft=(12, 16), tail=(120, .16)), 34, 6),
        ('jump-in-2', seated(lean=10, look=6, **S), 34, 6)], H=500, foot=330)
    import cv2                                               # nothing of a seated figure exists below the rim
    for n, (cols, rows, foot, cells) in {'drive-back': (2, 2, 70, range(4)), 'drive-side': (2, 2, 70, range(4)), 'jump-in': (3, 1, 330, [2])}.items():
        im = cv2.imread(f'gen/guides/{n}.png'); cw, ch = 1536 // cols, 1024 // rows
        for c in cells: im[(c // cols + 1) * ch - foot + 2:(c // cols + 1) * ch, (c % cols) * cw:(c % cols + 1) * cw] = 255
        cv2.imwrite(f'gen/guides/{n}.png', im)
