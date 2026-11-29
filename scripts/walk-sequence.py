"""Rebuild client/public/walk/ (the "Welcome to my world" walk) from assets-raw/video/walk.mp4.

Needs ffmpeg and Python with rembg (`pip install "rembg[cpu]"`). Run from the repo root:
    python3 scripts/walk-sequence.py
It crops the 1280x720 clip to a centred 720 square, removes the background from every frame with
rembg's u2net_human_seg model, keeps every second frame (96 of 192) as 640px WebP with alpha
(w000.webp ... w095.webp), and saves the last frame as poster.webp/.png (the reduced-motion still).
If the frame count changes, update WALK_FRAMES in client/src/lib/walk.ts.
"""
import os
import subprocess
import tempfile

from PIL import Image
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

os.makedirs(OUT, exist_ok=True)
for n, im in enumerate(cut[::2]):
    im.save(os.path.join(OUT, f'w{n:03d}.webp'), 'WEBP', quality=64, method=4)
cut[-1].save(os.path.join(OUT, 'poster.webp'), 'WEBP', quality=78, method=6)
cut[-1].save(os.path.join(OUT, 'poster.png'), optimize=True)
print(f'{len(cut[::2])} frames written to {OUT}')
