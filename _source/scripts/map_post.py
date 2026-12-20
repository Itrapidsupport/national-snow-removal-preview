import os
from PIL import Image
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
TMP = os.environ.get('MAPTMP') or os.path.expanduser('~/.hermes/cache/scratch/nsrmap')
for tag, ws in (('wide', (960, 1600, 2400, 3200)), ('tall', (640, 900, 1800))):
    im = Image.open(os.path.join(TMP, f'map-{tag}.png')).convert('RGB')
    for w in ws:
        r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(os.path.join(APP, 'public', 'img', f'map-{tag}-{w}.webp'), 'WEBP', quality=80, method=5)
        r.save(os.path.join(APP, 'public', 'img', f'map-{tag}-{w}.avif'), 'AVIF', quality=60, speed=6)
    print(tag, im.size)
