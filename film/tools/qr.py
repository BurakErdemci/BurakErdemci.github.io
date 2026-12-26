"""QR code to the App Store page as one SVG path, made offline. Needs segno; --check needs opencv-python-headless.
python tools/qr.py           writes a path to paste into index.html (stdout)
python tools/qr.py --check x.png   decodes a screenshot and prints what a phone would read
"""
import json, pathlib, sys
URL = "https://apps.apple.com/app/pop-up-racers/id6848631227"
if "--check" in sys.argv:
    import cv2
    im = cv2.imread(sys.argv[-1]); ok = False
    for k in (1, 2, 3):
        t, _, _ = cv2.QRCodeDetector().detectAndDecode(cv2.resize(im, None, fx=k, fy=k, interpolation=cv2.INTER_NEAREST))
        ok = ok or t == URL; print("x%d" % k, repr(t))
    sys.exit(0 if ok else 1)
import segno
q = segno.make(URL, error="m", micro=False); m = [list(r) for r in q.matrix]; n = len(m)
# Runs of dark cells per row, merged, so the paper has few cuts.
d = ""
for y, row in enumerate(m):
    x = 0
    while x < n:
        if row[x]:
            e = x
            while e < n and row[e]: e += 1
            d += f"M{x} {y}h{e-x}v1h-{e-x}z"; x = e
        else: x += 1
print(d)
print("modules", n, "version", q.version, file=sys.stderr)
