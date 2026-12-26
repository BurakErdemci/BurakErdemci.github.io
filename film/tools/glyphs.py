"""Flatten the glyph outlines the 3D world needs into src/glyphs.json.

Offline tool, not part of the build. Needs fonttools and brotli in any venv:
  python3 -m venv /tmp/v && /tmp/v/bin/pip install fonttools brotli && /tmp/v/bin/python tools/glyphs.py
"""
import json, pathlib
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONTS = ROOT / "public/fonts"
CHARS = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ0123456789&·.,/-+'!*W"
STEPS = 7

def contours(font, name, upm):
    pen = DecomposingRecordingPen(font.getGlyphSet())
    font.getGlyphSet()[name].draw(pen)
    out, cur, p0 = [], [], None
    def pt(p): return [round(p[0] / upm, 4), round(p[1] / upm, 4)]
    for op, a in pen.value:
        if op == "moveTo":
            cur, p0 = [pt(a[0])], a[0]
        elif op == "lineTo":
            cur.append(pt(a[0])); p0 = a[0]
        elif op == "qCurveTo":
            pts = list(a)
            if pts[-1] is None:
                raise SystemExit("closed off-curve contour not handled: " + name)
            on = pts[-1]; offs = pts[:-1]
            for i, c in enumerate(offs):
                end = on if i == len(offs) - 1 else ((c[0] + offs[i+1][0]) / 2, (c[1] + offs[i+1][1]) / 2)
                for s in range(1, STEPS + 1):
                    t = s / STEPS; u = 1 - t
                    cur.append(pt((u*u*p0[0] + 2*u*t*c[0] + t*t*end[0], u*u*p0[1] + 2*u*t*c[1] + t*t*end[1])))
                p0 = end
        elif op == "curveTo":
            c1, c2, end = a
            for s in range(1, STEPS + 1):
                t = s / STEPS; u = 1 - t
                cur.append(pt(tuple(u**3*p0[k] + 3*u*u*t*c1[k] + 3*u*t*t*c2[k] + t**3*end[k] for k in (0, 1))))
            p0 = end
        elif op in ("closePath", "endPath"):
            if len(cur) > 1 and cur[0] == cur[-1]: cur.pop()
            dedup = [p for i, p in enumerate(cur) if p != cur[i-1]]
            if len(dedup) > 2: out.append(dedup)
    return out

def load(stem, axes=None):
    glyphs, cap = {}, 0
    for part in ("latin", "latin-ext"):
        f = TTFont(FONTS / f"{stem}-{part}.woff2")
        if axes: f = instantiateVariableFont(f, axes)
        upm, cmap = f["head"].unitsPerEm, f.getBestCmap()
        cap = cap or f["OS/2"].sCapHeight / upm
        for ch in CHARS:
            if ch in glyphs or ord(ch) not in cmap: continue
            n = cmap[ord(ch)]
            glyphs[ch] = {"w": round(f["hmtx"][n][0] / upm, 4), "c": contours(f, n, upm)}
        if " " not in glyphs and 32 in cmap:
            glyphs[" "] = {"w": round(f["hmtx"][cmap[32]][0] / upm, 4), "c": []}
    missing = [c for c in CHARS if c not in glyphs]
    print(stem, len(glyphs), "cap", cap, "missing", missing)
    return {"cap": round(cap, 4), "g": glyphs}

out = {
    "anton": load("anton"),
    "wide": load("archivo", {"wght": 900, "wdth": 118}),
    "tight": load("archivo", {"wght": 800, "wdth": 75}),
}
keep_small = "BURAKERDEMCI"
out["tight"]["g"] = {k: v for k, v in out["tight"]["g"].items() if k in keep_small}
path = ROOT / "src/glyphs.json"
path.write_text(json.dumps(out, separators=(",", ":"), ensure_ascii=False))
print(path, path.stat().st_size)
