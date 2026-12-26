"""Green-screen keying for flat ink art."""
import numpy as np
from scipy import ndimage as ndi

def key_green(c):
    """alpha + clean colour. The palette never has g > max(r,b) except the screen, so greenness is coverage."""
    gr = c[..., 1] - np.maximum(c[..., 0], c[..., 2])
    B = np.median(c[gr > 200], 0); gb = B[1] - max(B[0], B[2])
    a0 = 1 - np.clip(gr / gb, 0, 1)
    solid = ndi.binary_erosion(gr < 12, iterations=2) 
    d, (iy, ix) = ndi.distance_transform_edt(~solid, return_indices=True)
    F = c[iy, ix]                                    # nearest untouched ink/paper colour: no green can survive
    gF = F[..., 1] - np.maximum(F[..., 0], F[..., 2])
    a = 1 - np.clip((gr - gF) / (gb - gF), 0, 1)
    un = np.clip((c - (1 - a0[..., None]) * B) / np.maximum(a0[..., None], .05), 0, 255)   # hairline tips have no solid core
    un[..., 1] = np.minimum(un[..., 1], np.maximum(un[..., 0], un[..., 2]))
    far = d > 7
    F = np.where(far[..., None], un, F); a = np.where(far, a0, a)
    rgb = np.where(solid[..., None], c, F)
    a = np.clip((a - .04) / .92, 0, 1)
    # drop keying dust
    lab, n = ndi.label(a > .15); sz = ndi.sum(np.ones_like(a), lab, range(n + 1)); keep = sz > 40; keep[0] = False
    return rgb, a * ndi.binary_dilation(keep[lab], iterations=2)
