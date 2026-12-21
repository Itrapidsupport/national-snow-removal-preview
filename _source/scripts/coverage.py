"""Offline data prep: uv run --with shapely python scripts/coverage.py /path/to/cache
OSM/Nominatim cached search results (one Ontario, Canada file per name, spaces -> _,
polygon_geojson=1, polygon_threshold=0.0008) and download.geonames.org/export/zip/CA_full.csv.zip.
No network requests here. Never invent a district outline for a point feature.
"""
from pathlib import Path
import json, sys, zipfile
from shapely.geometry import shape, mapping
from shapely.geometry.polygon import orient
from shapely import set_precision
cache = Path(sys.argv[1])
public = Path(__file__).resolve().parent.parent / 'public'
features = []
def save(file, data):
    file.parent.mkdir(exist_ok=True, parents=True)
    file.write_text(json.dumps(data, separators=(',', ':')) + '\n')
for name in ('York', 'Halton', 'Durham', 'Toronto', 'Vaughan', 'Brampton', 'Mississauga', 'Caledon', 'Etobicoke', 'North York', 'Woodbridge'):
    item = json.loads((cache / (name.replace(' ', '_') + '.json')).read_text())[0]
    assert item['name'].startswith(name) and 'Ontario' in item['display_name']
    g = set_precision(shape(item['geojson']), 0.00001)
    assert g.is_valid and not g.is_empty
    if g.geom_type == 'Polygon': g = orient(g)
    else: assert name == 'Woodbridge' and g.geom_type == 'Point'
    features.append(dict(type='Feature', id=len(features)+1, properties=dict(name=name, osm=item['osm_type']+'/'+str(item['osm_id']), region=name in ('York','Halton','Durham'), home=name in ('Brampton','Mississauga','Caledon')), geometry=mapping(g)))
print([(f['properties']['name'], f['geometry']['type']) for f in features])
save(public/'coverage.geojson',dict(type='FeatureCollection', attribution='© OpenStreetMap contributors (ODbL 1.0); simplified via Nominatim', features=features))
# Fetch only one small shard for each ON postal lookup. Rows store approximate postal centroids, not addresses.
areas={}
with zipfile.ZipFile(cache/'CA_full.csv.zip') as z:
    for row in z.open('CA_full.txt'):
        fields=row.decode().split('\t'); code=fields[1].replace(' ', '')
        if code[0] not in 'ML' or len(code)!=6: continue
        areas.setdefault(code[:2],{})[code[2:]]=[float(fields[10]),float(fields[9])] + (['Woodbridge'] if fields[2]=='Woodbridge' else [])
for key, rows in areas.items(): save(public/'postal'/(key+'.json'), rows)
print(len(areas),sum(map(len, areas.values())))
