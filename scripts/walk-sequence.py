"""Rebuild client/public/walk/ (the "Welcome to my world" walk) from assets-raw/video/walk.mp4.

Needs ffmpeg and Python with rembg (`pip install "rembg[cpu]"`). Run from the repo root:
    python3 scripts/walk-sequence.py
It crops the 1280x720 clip to a centred 720 square, removes the background from every frame with
rembg's u2net_human_seg model and keeps every second frame (96 of 192) as 640px WebP with alpha
(w000.webp ... w095.webp), baked as a near-black silhouette with a red rim light. The clip is
AI-generated and its face drifts from Shridhar's real face, so the face is never shown: the walk
ends on a real photo instead (see WalkIn.tsx).
If the frame count changes, update WALK_FRAMES in client/src/lib/walk.ts.
"""
import os
import subprocess
import tempfile

from PIL import Image, ImageChops, ImageFilter
from rembg import new_session, remove

SRC = 'assets-raw/video/walk.mp4'
OUT = 'client/public/walk'

with tempfile.TemporaryDirectory() as tmp:
    subprocess.run(
        ['ffmpeg', '-v', 'error', '-i', SRC, '-vf', 'crop=720:720:280:0,scale=640:640',
         os.path.join(tmp, 'f%04d.png')],
        check=True,
    )
    frames = sorted(f for f in os.listdir(tmp) if f.endswith('.png'))
    session = new_session('u2net_human_seg')
    cut = [remove(Image.open(os.path.join(tmp, f)), session=session, post_process_mask=True)
           for f in frames]

RED = (217, 43, 32)


def silhouette(im):
    im = im.convert('RGBA')
    a = im.getchannel('A')
    inner = a.filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(5))
    rim = ImageChops.subtract(a, inner).filter(ImageFilter.GaussianBlur(3))
    lum = im.convert('L').point(lambda v: int(v * 0.035))
    body = Image.merge('RGB', (lum.point(lambda v: v + 8), lum.point(lambda v: v + 6),
                               lum.point(lambda v: v + 7)))
    out = Image.composite(Image.new('RGB', im.size, RED), body,
                          rim.point(lambda v: min(255, int(v * 1.3))))
    out.putalpha(a)
    return out


os.makedirs(OUT, exist_ok=True)
for n, im in enumerate(cut[::2]):
    silhouette(im).save(os.path.join(OUT, f'w{n:03d}.webp'), 'WEBP', quality=64, method=4)
print(f'{len(cut[::2])} frames written to {OUT}')
