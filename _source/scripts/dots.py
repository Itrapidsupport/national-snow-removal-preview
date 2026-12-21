"""Approximate property markers per service area -> src/data/dots.json.
Privacy: no client name or address goes in. Seeds = Snow Log Pro NSR sites (active), already rounded to 0.01 deg (~1 km) in the
read-only D1 query, then jittered again here. Remaining dots up to each area's `properties` count (src/data/nsr.ts, placeholder until
NSR confirms) are spread deterministically inside the municipal boundary (public/coverage.geojson), off the lake. Run: python3 scripts/dots.py"""
import json, math, random, re
from pathlib import Path
APP = Path(__file__).resolve().parent.parent
geo = json.loads((APP / 'public/coverage.geojson').read_text())
nsr = (APP / 'src/data/nsr.ts').read_text()
counts = {m.group(1): int(m.group(2)) for m in re.finditer(r"name: '(\w+)', properties: (\d+)", nsr)}
# Snow Log NSR active sites, city + lat/lon rounded to 2 decimals (D1 query 2026-12-21; names/addresses not exported).
SEEDS = [('Brampton', 43.69, -79.76), ('Brampton', 43.72, -79.72), ('Etobicoke', 43.61, -79.55), ('Mississauga', 43.53, -79.69), ('Mississauga', 43.54, -79.69),
         ('Mississauga', 43.55, -79.72), ('Mississauga', 43.55, -79.72), ('Mississauga', 43.57, -79.67), ('Mississauga', 43.57, -79.66), ('Mississauga', 43.67, -79.66),
         ('Mississauga', 43.69, -79.66), ('Mississauga', 43.70, -79.64)]
SHORE = [(-79.80, 43.40), (-79.64, 43.50), (-79.583, 43.548), (-79.535, 43.585), (-79.47, 43.62), (-79.30, 43.66)]
def shore(x):
    for (x1, y1), (x2, y2) in zip(SHORE, SHORE[1:]):
        if x1 <= x <= x2: return y1 + (y2 - y1) * (x - x1) / (x2 - x1)
    return 43.4
def rings(g):
    return [p[0] for p in ([g['coordinates']] if g['type'] == 'Polygon' else g['coordinates'] if g['type'] == 'MultiPolygon' else [])]
def inside(x, y, r):
    c = False
    for i in range(len(r)):
        (xi, yi), (xj, yj) = r[i], r[i - 1]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi: c = not c
    return c
out = {}
for name, n in counts.items():
    f = next(f for f in geo['features'] if f['properties']['name'] == name)
    rs = rings(f['geometry'])
    xs = [p[0] for r in rs for p in r]; ys = [p[1] for r in rs for p in r]
    ok = lambda x, y: any(inside(x, y, r) for r in rs) and y > shore(x) + 0.006
    rnd = random.Random('nsr-' + name)
    pts = []
    for c, la, lo in SEEDS:
        if c == name and len(pts) < n:
            for _ in range(50):
                x, y = lo + rnd.uniform(-0.008, 0.008), la + rnd.uniform(-0.006, 0.006)
                if ok(x, y): pts.append([round(x, 3), round(y, 3)]); break
    # settled areas get denser fill: bias toward the area's populated core (mean of polygon), Caledon spread to villages
    cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    tries = 0
    while len(pts) < n and tries < 200000:
        tries += 1
        x, y = rnd.uniform(min(xs), max(xs)), rnd.uniform(min(ys), max(ys))
        if name == 'Caledon' and rnd.random() < 0.6:  # Bolton, Caledon East, Mayfield West, Valleywood
            vx, vy = rnd.choice([(-79.73, 43.875), (-79.85, 43.86), (-79.82, 43.78), (-79.83, 43.80)])
            x, y = vx + rnd.gauss(0, 0.02), vy + rnd.gauss(0, 0.015)
        if ok(x, y): pts.append([round(x, 3), round(y, 3)])
    out[name] = pts
    print(name, n, len(pts))
(APP / 'src/data/dots.json').write_text(json.dumps(out, separators=(',', ':')))
