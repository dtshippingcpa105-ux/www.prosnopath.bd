import json,math,difflib,re,os
from shapely.geometry import shape,Point
from shapely.strtree import STRtree
C=math.cos(math.radians(23.7)); K=1000/((92.70-88.0)*C)
def P(lon,lat): return ((lon-88.0)*C*K,(26.65-lat)*K)
def path(g,tol,dp=2):
    g=g.simplify(tol,preserve_topology=True)
    polys=[g] if g.geom_type=='Polygon' else [x for x in getattr(g,'geoms',[]) if x.geom_type=='Polygon']
    out=[]
    for p in polys:
        for ring in [p.exterior]+list(p.interiors):
            pts=[P(x,y) for x,y in ring.coords]
            if len(pts)<4: continue
            out.append('M'+' '.join(f'{x:.{dp}f} {y:.{dp}f}' for x,y in pts[:-1])+'Z')
    return ''.join(out)
a2=json.load(open('adm2.geojson'))['features']
a3=json.load(open('pkg/package/src/data/bangladesh.geojson'))['features']
a4=json.load(open('adm4.geojson'))['features']
d2={f['properties']['shapeName']:shape(f['geometry']).buffer(0) for f in a2}
A3=[]
for f in a3:
    g=shape(f['geometry']).buffer(0); dk=max(d2,key=lambda k:d2[k].intersection(g).area)
    A3.append((dk,f['properties']['source_name'],g))
tree=STRtree([x[2] for x in A3])
tb=lambda t:json.load(open(t))
T=lambda j:[x for x in j if isinstance(x,dict) and x.get('type')=='table'][0]['data']
un=T(tb('geo_unions.json')); up=T(tb('geo_upazilas.json'))
upts=[(Point(float(u['lon']),float(u['lat'])),u) for u in un if u['lon'] and u['lat']]
ptree=STRtree([p for p,_ in upts])
res={}
miss=0
for f in a4:
    g=shape(f['geometry']).buffer(0)
    if g.is_empty: continue
    cand=tree.query(g)
    best=max(cand,key=lambda i:A3[i][2].intersection(g).area) if len(cand) else None
    if best is None: continue
    dk,uen,_=A3[best]
    name=f['properties']['shapeName']
    hits=[upts[i][1] for i in ptree.query(g) if g.contains(upts[i][0])]
    bnm,url=None,None
    if hits:
        h=max(hits,key=lambda u:difflib.SequenceMatcher(None,u['name'].lower(),name.lower()).ratio())
        if len(hits)==1 or difflib.SequenceMatcher(None,h['name'].lower(),name.lower()).ratio()>.5: bnm,url=h['bn_name'],h['url']
    if not bnm: miss+=1
    res.setdefault(dk,{}).setdefault(uen,[]).append({'n':name,'bn':bnm,'url':url,'d':path(g,0.0004)})
# upazila portals
upp={}
for u in up:
    pt=Point(float(u['lon']),float(u['lat'])) if u['lon'] else None
    if not pt: continue
    for i in tree.query(pt):
        if A3[i][2].contains(pt): upp.setdefault((A3[i][0],A3[i][1]),[]).append(u)
portal={}
for k,v in upp.items():
    h=max(v,key=lambda u:difflib.SequenceMatcher(None,u['name'].lower(),k[1].lower()).ratio())
    portal[k[0]+'|'+k[1]]=h['url']
print('unions',sum(len(x) for d in res.values() for x in d.values()),'no bn',miss,'portals',len(portal))
json.dump({'unions':res,'portal':portal},open('unions.json','w'),ensure_ascii=False)
print(os.path.getsize('unions.json')/1e6)
