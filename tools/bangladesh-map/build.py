import json,csv,math,re,os
from shapely.geometry import shape
exec(open('content.py').read()); exec(open('bn_upz.py').read())
a2=json.load(open('adm2.geojson'))['features']
a3=json.load(open('pkg/package/src/data/bangladesh.geojson'))['features']
pop3={(r['ADM2_NAME'],r['ADM3_NAME']):r for r in csv.DictReader(open('pop3.csv',encoding='utf-8-sig'))}
pop2={r['ADM2_NAME']:r for r in csv.DictReader(open('pop2.csv',encoding='utf-8-sig'))}
edu=json.load(open('edu.json'))
C=math.cos(math.radians(23.7)); K=1000/((92.70-88.0)*C)
def P(lon,lat): return ((lon-88.0)*C*K,(26.65-lat)*K)
def path(g,tol):
    g=g.simplify(tol,preserve_topology=True)
    polys=[g] if g.geom_type=='Polygon' else list(g.geoms)
    out=[]
    for p in polys:
        for ring in [p.exterior]+list(p.interiors):
            pts=[P(x,y) for x,y in ring.coords]
            if len(pts)<4: continue
            s='M'+' '.join(f'{x:.1f} {y:.1f}' for x,y in pts[:-1])+'Z'
            out.append(s)
    return ''.join(out)
def area_km2(g):
    # equal-area approx: scale by cos(lat) of centroid
    lat=g.centroid.y; return g.area*111.32*111.32*math.cos(math.radians(lat))
EDUALIAS={'Chittagong':['Chattogram','Chatogram'],"Cox's Bazar":['Coxs Bazar'],'Comilla':['Cumilla'],'Kushtia':['Kushita','Kushtia'],
 'Khagrachhari':['Khagrachari','Khagrachhari'],'Sunamganj':['Sunanganj','Sunamganj'],'Narail':['Norail'],'Barisal':['Barishal'],'Bogra':['Bogura'],'Jessore':['Jashore']}
def edu_get(kind,k):
    for n in EDUALIAS.get(k,[k]):
        if n in edu[kind]: return edu[kind][n]
    return None
METRO={'Dhaka':set(['Adabor','Badda','Bangshal','Biman Bandar','Cantonment','Chak Bazar','Dakshinkhan','Darus Salam','Demra','Dhanmondi','Gendaria','Gulshan','Hazaribagh','Jatrabari','Kafrul','Kadamtali','Kalabagan','Kamrangir Char','Khilgaon','Khilkhet','Kotwali','Lalbagh','Mirpur','Mohammadpur','Motijheel','New Market','Pallabi','Paltan','Ramna','Rampura','Sabujbagh','Shah Ali','Shahbagh','Shyampur','Sher-e-bangla Nagar','Sutrapur','Tejgaon','Tejgaon Ind. Area','Turag','Uttara','Uttar Khan']),
 'Chittagong':set(['Bayejid Bostami','Bakalia','Chandgaon','Chittagong Port','Double Mooring','Halishahar','Kotwali','Khulshi','Pahartali','Panchlaish','Patenga']),
 'Khulna':set(['Daulatpur','Khalishpur','Khan Jahan Ali','Khulna Sadar','Sonadanga']),
 'Rajshahi':set(['Boalia','Matihar','Rajpara','Shah Makhdum'])}
CC={'Dhaka':[('ঢাকা উত্তর সিটি কর্পোরেশন','২০১১'),('ঢাকা দক্ষিণ সিটি কর্পোরেশন','২০১১')],'Chittagong':[('চট্টগ্রাম সিটি কর্পোরেশন','১৯৯০')],
 'Khulna':[('খুলনা সিটি কর্পোরেশন','১৯৯০')],'Rajshahi':[('রাজশাহী সিটি কর্পোরেশন','১৯৯১')],'Sylhet':[('সিলেট সিটি কর্পোরেশন','২০০১')],
 'Barisal':[('বরিশাল সিটি কর্পোরেশন','২০০২')],'Narayanganj':[('নারায়ণগঞ্জ সিটি কর্পোরেশন','২০১১')],'Comilla':[('কুমিল্লা সিটি কর্পোরেশন','২০১১')],
 'Rangpur':[('রংপুর সিটি কর্পোরেশন','২০১২')],'Gazipur':[('গাজীপুর সিটি কর্পোরেশন','২০১৩')],'Mymensingh':[('ময়মনসিংহ সিটি কর্পোরেশন','২০১৮')]}
# universities
UALIAS={'Chattogram':'Chittagong','Chittagong':'Chittagong','Comilla':'Comilla','Jessore':'Jessore','Bogura':'Bogra','Bogra':'Bogra','Barisal':'Barisal',
 'Sirajgonj':'Sirajganj','Saidpur':'Nilphamari','Chapainawabganj':'Nawabganj','Kotwali':'Rangpur','Sadar Shariatpur':'Shariatpur','Netrokona':'Netrakona',"Cox's Bazar":"Cox's Bazar",'Brahamanbaria':'Brahamanbaria'}
univ={}
skip={'Public engineering colleges','Specialized public engineering colleges','Off-campus'}
for s,sub,n,l in json.load(open('univ.json')):
    if sub in skip: continue
    n=re.sub(r'\[\]\(.*?\)','',n); n=re.sub(r'\s*"[^"]*"\)?','',n).replace('")','').strip()
    last=l.split(',')[-1].strip(); d=UALIAS.get(last,last)
    if d not in D: print('UNMAPPED',n,l); continue
    univ.setdefault(d,[]).append({'n':n,'t':'সরকারি' if s.startswith('Public') else ('আন্তর্জাতিক' if s.startswith('Intern') else 'বেসরকারি')})
def agesum(r,pre):
    g=lambda c: int(float(r[c] or 0))
    kid=sum(g(f'{pre}_{a}') for a in ['00_04','05_09','10_14'])
    old=sum(g(f'{pre}_{a}') for a in ['65_69','70_74','75_79','80Plus'])
    return kid,old
out={'districts':[]}
dgeo={f['properties']['shapeName']:shape(f['geometry']).buffer(0) for f in a2}
ups={}
for f in a3:
    g=shape(f['geometry']).buffer(0)
    dk=max(dgeo,key=lambda k: dgeo[k].intersection(g).area)
    pr=f['properties']; sn=pr['source_name']
    r=pop3[(dk,sn)]
    kid,old=agesum(r,'T')
    T=int(float(r['T_TL']))
    ar=area_km2(g)
    ups.setdefault(dk,[]).append({'en':sn,'bn':pr['bn_name'] or BN[sn],'metro':sn in METRO.get(dk,()),
      'T':T,'M':int(float(r['M_TL'])),'F':int(float(r['F_TL'])),'kid':kid,'old':old,'area':round(ar,1),
      'd':path(g,0.0012)})
divbn={'Dhaka':'ঢাকা'}
for k,g in dgeo.items():
    r=pop2[k]; kid,old=agesum(r,'T'); T=int(float(r['T_TL']))
    c=D[k]; ar=area_km2(g); minx,miny,maxx,maxy=g.bounds
    x0,y1=P(minx,miny); x1,y0=P(maxx,maxy)
    cen=g.representative_point(); cx,cy=P(cen.x,cen.y)
    u=sorted(ups[k],key=lambda x:-x['T'])
    AG=['00_04','05_09','10_14','15_19','20_24','25_29','30_34','35_39','40_44','45_49','50_54','55_59','60_64','65_69','70_74','75_79','80Plus']
    agem=[int(float(r['M_'+a])) for a in AG]; agef=[int(float(r['F_'+a])) for a in AG]
    out['districts'].append(dict(key=k,**c,agem=agem,agef=agef,T=T,M=int(float(r['M_TL'])),F=int(float(r['F_TL'])),kid=kid,old=old,area=round(ar),
      bbox=[round(x0,1),round(y0,1),round(x1-x0,1),round(y1-y0,1)],cx=round(cx,1),cy=round(cy,1),
      d=path(g,0.004),up=u,cc=CC.get(k,[]),
      school=edu_get('school',k),college=edu_get('college',k),madrasah=edu_get('madrasah',k),
      univ=univ.get(k,[]),nUpz=sum(1 for x in u if not x['metro']),nThana=sum(1 for x in u if x['metro'])))
miss=[(d['key'],d['school'],d['college'],d['madrasah']) for d in out['districts'] if None in (d['school'],d['college'],d['madrasah'])]
print('edu missing',miss)
print('pop total',sum(d['T'] for d in out['districts']), 'upz',sum(len(d['up']) for d in out['districts']))
print('univ',sum(len(d['univ']) for d in out['districts']))
exec(open('gi.py').read())
pc=json.load(open('postcodes.json'))
cen=json.load(open('census.json')) if os.path.exists('census.json') else {}
for d in out['districts']:
    d['gi']=[g[0] for g in GI if d['key'] in g[2]]
    d['pc']=sorted(pc.get(d['key'],[]),key=lambda x:(x[0],x[2]))
    d['cen']=cen.get(d['key'])
out['gi']=[[g[0],g[1],g[2]] for g in GI]
out['layers']=json.load(open('layers.json'))
s=json.dumps(out,ensure_ascii=False,separators=(',',':'))
open('bundle.json','w').write(s)
import os; print(len(s.encode())/1e6,'MB')
