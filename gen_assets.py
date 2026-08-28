import numpy as np
from PIL import Image, ImageFilter, ImageDraw, ImageFont, ImageChops
import os

os.makedirs('assets/img', exist_ok=True)
SRC = 'madar-logo.png'
im = Image.open(SRC).convert('RGB')
a = np.array(im).astype(np.float32)
h, w, _ = a.shape
bg = np.array([16.0, 22.0, 46.0])  # measured dominant background
px = a.reshape(-1, 3)
dist = np.sqrt(((px - bg) ** 2).sum(axis=1)).reshape(h, w)

# alpha: keep pixels FAR from background (dist large -> opaque); feather the edge
thr, feather = 38.0, 34.0
alpha = np.clip((dist - (thr - feather)) / (2 * feather), 0.0, 1.0)
lum = a.mean(axis=2)
# The globe+orbit emblem ends at ~row 660; the wordmark text sits at rows 700-840.
# Clean cutoff below the emblem removes all text while preserving the full ring arc.
EMBLEM_BOTTOM = 662
alpha[EMBLEM_BOTTOM:, :] = 0.0
alpha = (alpha * 255).astype(np.uint8)

rgba = np.dstack([im_arr := np.array(im), alpha])
emblem = Image.fromarray(rgba, 'RGBA')
# feather to remove jaggies/halos
emblem = emblem.filter(ImageFilter.GaussianBlur(0.6))
em = np.array(emblem)
amask = em[:, :, 3] > 12
ys, xs = np.where(amask)
crop = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
emblem = emblem.crop(crop)

# ---- Emblem (transparent) ----
emblem.save('assets/img/logo-emblem.png')

# ---- Favicon: emblem on rounded navy tile ----
def rounded_tile(size, emblem_img):
    tile = Image.new('RGBA', (size, size), (7, 11, 24, 255))
    # subtle radial-ish vignette via gradient
    d = ImageDraw.Draw(tile)
    pad = int(size * 0.16)
    eb = emblem_img.resize((size - 2 * pad, size - 2 * pad))
    tile.paste(eb, (pad, pad), eb)
    # round corners
    mask = Image.new('L', (size, size), 0)
    md = ImageDraw.Draw(mask)
    r = int(size * 0.22)
    md.rounded_rectangle([0, 0, size - 1, size - 1], radius=r, fill=255)
    out = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    out.paste(tile, (0, 0), mask)
    return out

tiles = [rounded_tile(s, emblem) for s in (32, 48, 64, 128, 256)]
tiles[0].save('assets/img/favicon.ico', sizes=[(32, 32), (48, 48), (64, 64), (128, 128), (256, 256)], append_images=tiles[1:])
# also a standalone png favicon
rounded_tile(256, emblem).save('assets/img/favicon.png')

# ---- OG image 1200x630 ----
og = Image.new('RGBA', (1200, 630), (7, 11, 24, 255))
# gradient glow
gg = Image.new('RGBA', (1200, 630), (0, 0, 0, 0))
gd = ImageDraw.Draw(gg)
gd.ellipse([-200, -200, 700, 700], fill=(123, 44, 191, 60))
gd.ellipse([700, 200, 1400, 900], fill=(212, 175, 55, 38))
og = Image.alpha_composite(og, gg)
# emblem (clean, transparent) placed left-center
emb_big = emblem.resize((340, 220))
og.paste(emb_big, (110, 205), emb_big)
# text
font_path = None
for fp in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
           '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
           'C:/Windows/Fonts/arialbd.ttf',
           'C:/Windows/Fonts/arial.ttf']:
    if os.path.exists(fp):
        font_path = fp
        break
d = ImageDraw.Draw(og)
if font_path:
    try:
        f_big = ImageFont.truetype(font_path, 88)
        f_sub = ImageFont.truetype(font_path, 34)
        d.text((500, 250), 'MADAR', font=f_big, fill=(255, 255, 255, 255))
        d.text((503, 352), 'Technology Organization', font=f_sub, fill=(179, 157, 219, 255))
        d.text((503, 404), 'Learn. Build. Collaborate. Impact.', font=f_sub, fill=(154, 166, 196, 255))
    except Exception:
        d.text((500, 270), 'MADAR', font=ImageFont.load_default(), fill=(255, 255, 255, 255))
og.convert('RGB').save('assets/img/og-image.png')
print('assets written:', os.listdir('assets/img'))
print('emblem crop', crop, 'emblem size', emblem.size)

