"""Turn recorded game frames into marketing GIFs and MP4s.

Inputs (made in the browser, see tools/record-clips.js and tools/clip-cards.html):
  tools/snaps/clip_<name>_NNN.png   320x180 game frames at 30 fps
  tools/snaps/card_<name>.png       1080x1920 editorial frame with a transparent game window

Outputs in marketing/clips/:
  <name>.gif            640x360 loop for itch.io, press kit, Reddit (pixel-perfect 2x)
  <name>-16x9.mp4       1920x1080 (6x) for YouTube, X, press
  <name>-9x16.mp4       1080x1920 with the editorial frame, for TikTok / Reels / Shorts
  cover.gif, cover.png  630x500 itch.io cover (3x, cropped)

If tools/snaps/reel_<name>.png exists (saveReels() in clip-cards.html), also writes
  marketing/reels/<name>-reel.mp4   1080x1920 Instagram Reels layout, with a silent AAC track

Needs Pillow and imageio-ffmpeg (pip install pillow imageio-ffmpeg).
Run: python tools/make-clips.py [name ...]
"""
import os
import subprocess
import sys

import imageio_ffmpeg
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SNAPS = os.path.join(ROOT, 'tools', 'snaps')
OUT = os.path.join(ROOT, 'marketing', 'clips')
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
FPS = 30
GAME = (60, 640, 960, 540)          # game window in the vertical card (x, y, w, h), 3x
REEL_GAME = (60, 560, 960, 540)     # same, in the Reels layout
REELS = os.path.join(ROOT, 'marketing', 'reels')

# frame ranges to keep (first, last) - chosen by looking at contact sheets of each recording
CLIPS = {
    'shot': (0, 84),
    'book': (0, 75),
    'fall': (0, 89),
    'flex': (30, 130),
    'phase': (24, 99),
    'pride': (16, 155),
    'map':  (0, 149),
    'boss': (0, 89),
}
COVER = ('boss', 58, 85, 50, 90)      # clip, first, last, crop left edge (game pixels), still frame


def frames(name, a, b):
    return [Image.open(os.path.join(SNAPS, f'clip_{name}_{i:03d}.png')).convert('RGB') for i in range(a, b + 1)]


def big(im, k):
    return im.resize((im.width * k, im.height * k), Image.NEAREST)


def save_gif(path, ims):
    # GIF delays are in 1/100 s: alternate 30/40 ms so the average stays at 30 fps
    pal = [im.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE) for im in ims]
    pal[0].save(path, save_all=True, append_images=pal[1:], loop=0, optimize=True, disposal=1,
                duration=[30 if i % 3 != 2 else 40 for i in range(len(pal))])


def save_mp4(path, ims, audio=False):
    w, h = ims[0].size
    cmd = [FFMPEG, '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{w}x{h}',
           '-r', str(FPS), '-i', '-']
    if audio:   # Instagram handles clips with an audio track more reliably; add music in the app
        cmd += ['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-c:a', 'aac', '-b:a', '128k', '-shortest']
    cmd += ['-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-profile:v', 'high',
            '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for im in ims:
        p.stdin.write(im.tobytes())
    p.stdin.close()
    if p.wait():
        raise SystemExit('ffmpeg failed on ' + path)


def vertical(name, ims, kind='card', box=GAME):
    card = Image.open(os.path.join(SNAPS, f'{kind}_{name}.png')).convert('RGBA')
    x, y, w, h = box
    out = []
    for im in ims:
        bg = Image.new('RGBA', card.size)
        bg.paste(big(im, 3), (x, y))
        out.append(Image.alpha_composite(bg, card).convert('RGB'))
    return out


def size(path):
    return f'{os.path.getsize(path) / 1e6:.1f} MB'


def main(names):
    os.makedirs(OUT, exist_ok=True)
    for name in names:
        a, b = CLIPS[name]
        ims = frames(name, a, b)
        g = os.path.join(OUT, f'{name}.gif'); save_gif(g, [big(im, 2) for im in ims])
        m = os.path.join(OUT, f'{name}-16x9.mp4'); save_mp4(m, [big(im, 6) for im in ims])
        v = os.path.join(OUT, f'{name}-9x16.mp4'); save_mp4(v, vertical(name, ims))
        print(f'{name}: {len(ims) / FPS:.1f}s  gif {size(g)}  16x9 {size(m)}  9x16 {size(v)}')
        if os.path.exists(os.path.join(SNAPS, f'reel_{name}.png')):
            os.makedirs(REELS, exist_ok=True)
            r = os.path.join(REELS, f'{name}-reel.mp4')
            save_mp4(r, vertical(name, ims, 'reel', REEL_GAME), audio=True)
            print(f'{name}: reel {size(r)}')
    if 'boss' in names:
        clip, a, b, left, still = COVER
        crop = [im.crop((left, 0, left + 210, 167)) for im in frames(clip, a, b)]
        cov = [big(im, 3).crop((0, 0, 630, 500)) for im in crop]
        save_gif(os.path.join(OUT, 'cover.gif'), cov)
        one = frames(clip, still, still)[0].crop((left, 0, left + 210, 167))
        big(one, 3).crop((0, 0, 630, 500)).save(os.path.join(OUT, 'cover.png'))
        print('cover:', size(os.path.join(OUT, 'cover.gif')))


if __name__ == '__main__':
    main(sys.argv[1:] or list(CLIPS))
