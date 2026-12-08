import json,glob,math
from shapely.geometry import shape,LineString,MultiLineString
from shapely.ops import unary_union,linemerge
C=math.cos(math.radians(23.7)); K=1000/((92.70-88.0)*C)
def P(lon,lat): return ((lon-88.0)*C*K,(26.65-lat)*K)
bd=unary_union([shape(f['geometry']).buffer(0) for f in json.load(open('adm2.geojson'))['features']]).buffer(0.01)
def lines2path(geoms,tol):
    m=linemerge(unary_union(geoms)).simplify(tol)
    ls=[m] if m.geom_type=='LineString' else list(getattr(m,'geoms',[]))
    out=[]
    for l in ls:
        if l.geom_type!='LineString' or l.length<tol*3: continue
        pts=[P(x,y) for x,y in l.coords]
        out.append('M'+' '.join(f'{x:.1f} {y:.1f}' for x,y in pts))
    return ''.join(out)
# roads
rd=json.load(open('pkg/package/src/data/bd-major-routes.geojson'))['features']
from collections import Counter; print(Counter(f['properties'].get('highway') for f in rd))
mot=[shape(f['geometry']) for f in rd if f['properties'].get('highway') in('motorway',)]
tr=[shape(f['geometry']) for f in rd if f['properties'].get('highway') in('trunk',)]
pr=[shape(f['geometry']) for f in rd if f['properties'].get('highway') in('primary',)]
# rail
rl=[]
for fn in glob.glob('rail/*.geojson'):
    for f in json.load(open(fn))['features']:
        p=f['properties']
        if p.get('railway')!='rail' or p.get('service') or p.get('usage') in('industrial','military','tourism'): continue
        g=shape(f['geometry'])
        if g.intersects(bd): rl.append(g.intersection(bd))
lay={'mot':lines2path(mot,0.002),'trunk':lines2path(tr,0.002),'prim':lines2path(pr,0.003),'rail':lines2path(rl,0.002)}
for k,v in lay.items(): print(k,len(v))
json.dump(lay,open('layers.json','w'))
