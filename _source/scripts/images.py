# NSR photos: ../masters/<id>-12k.jpg (12K upscaled masters of NSR's own photos) -> public/img/<id>-<w>.{avif,webp}
# + src/data/images.json {id: {w, h, ws, avif, color}}. Run: python3 scripts/images.py
import json, os, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
MASTERS = os.path.join(APP, '..', 'masters')
OUT = os.path.join(APP, 'public', 'img')
WIDTHS = (640, 960, 1280, 1920, 2560, 3840)
IDS = ['hero-night', 'night-truck', 'plow-red', 'truck-rear', 'plow-lot', 'truck-side', 'lot-night',
       'snow-pile', 'salter', 'plow-drive', 'shovel', 'blower']


def one(k):
    im = Image.open(os.path.join(MASTERS, f'{k}-12k.jpg')).convert('RGB')
    ws = []
    for w in WIDTHS:
        h = round(im.height * w / im.width)
        r = im.resize((w, h), Image.LANCZOS)
        r.save(os.path.join(OUT, f'{k}-{w}.webp'), 'WEBP', quality=78, method=5)
        r.save(os.path.join(OUT, f'{k}-{w}.avif'), 'AVIF', quality=58, speed=6)
        ws.append(w)
    tiny = im.resize((1, 1), Image.LANCZOS).getpixel((0, 0))
    return k, {'w': 2560, 'h': round(im.height * 2560 / im.width), 'ws': ws, 'avif': True, 'color': '#%02x%02x%02x' % tiny}


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    ids = sys.argv[1:] or IDS
    with ProcessPoolExecutor(max_workers=4) as ex:
        man = dict(ex.map(one, ids))
    p = os.path.join(APP, 'src', 'data', 'images.json')
    old = json.load(open(p)) if os.path.exists(p) else {}
    old.update(man)
    json.dump(old, open(p, 'w'), indent=1)
    print(json.dumps({k: v['color'] for k, v in man.items()}))
