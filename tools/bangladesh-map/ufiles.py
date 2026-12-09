import json,csv,re
j=json.load(open('unions.json'))
b=json.load(open('bundle2.json'))
import difflib
co=json.load(open('c01out.json'))
pop3={(r['ADM2_NAME'],r['ADM3_NAME']):r for r in csv.DictReader(open('pop3.csv',encoding='utf-8-sig'))}
AG=['00_04','05_09','10_14','15_19','20_24','25_29','30_34','35_39','40_44','45_49','50_54','55_59','60_64','65_69','70_74','75_79','80Plus']
BD='০১২৩৪৫৬৭৮৯';bn=lambda s:re.sub(r'\d',lambda m:BD[int(m.group())],s)
out='/home/claude/www.prosnopath.bd/assets/'
tot=0
for d in b['districts']:
    k=d['key'];s=re.sub('[^a-z]','',k.lower());U={}
    upbn={u['en']:u['bn'] for u in d['up']}
    for u in d['up']:
        r=pop3[(k,u['en'])]
        uns=[]
        for x in j['unions'].get(k,{}).get(u['en'],[]):
            n=x['n'];b2=x['bn']
            if not b2:
                m=re.match(r'^(.*?)\s*Paurashava$',n)
                if m: b2=(upbn.get(m.group(1).strip()) or m.group(1))+' পৌরসভা'
                elif n==u['en']: b2=u['bn']
                else:
                    m=re.match(r'^Ward No[-\s]*0*(\d+)',n,re.I)
                    if m: b2='ওয়ার্ড নং '+bn(m.group(1))
            uns.append([n,b2 or n,x['url'] or '',x['d']])
        uns.sort(key=lambda z:z[1])
        ou=[]
        x=co['up'].get(k+'|'+u['en']) if k!="Cox's Bazar" else None
        if x:
            for n,t,hh,T,M,F in x['un']:
                if T is None: continue
                best=max(uns,key=lambda z:difflib.SequenceMatcher(None,z[0].lower(),n.lower()).ratio()) if uns else None
                rr=difflib.SequenceMatcher(None,best[0].lower(),n.lower()).ratio() if best else 0
                bnm=best[1] if best and rr>=.82 and best[1]!=best[0] else None
                DIR={'dakkhin':'দক্ষিণ','dakshin':'দক্ষিণ','uttar':'উত্তর','purba':'পূর্ব','paschim':'পশ্চিম','pashchim':'পশ্চিম','madhya':'মধ্য'}
                if not bnm:
                    ws=n.split();dirs=[w for w in ws if w.lower() in DIR];stem=' '.join(w for w in ws if w.lower() not in DIR)
                    if dirs and stem:
                        bs=max(uns,key=lambda z:difflib.SequenceMatcher(None,z[0].lower(),stem.lower()).ratio()) if uns else None
                        if bs and difflib.SequenceMatcher(None,bs[0].lower(),stem.lower()).ratio()>=.85 and bs[1]!=bs[0]:
                            dw=DIR[dirs[0].lower()];bnm=(dw+' '+bs[1]) if ws[0].lower() in DIR else (bs[1]+' '+dw)
                if not bnm:
                    m=re.match(r'^Ward No\.?\s*0*(\d+)',n)
                    if m: bnm='ওয়ার্ড নং '+bn(m.group(1))
                    m=re.match(r'^(.*?)\s*Paurashava$',n)
                    if m: bnm=(upbn.get(m.group(1).strip()) or m.group(1))+' পৌরসভা'
                ou.append([n,bnm or n,t,hh or 0,T or 0,M or 0,F or 0,best[0] if best and rr>=.82 else ''])
        U[u['en']]={'ou':ou,'am':[int(float(r['M_'+a])) for a in AG],'af':[int(float(r['F_'+a])) for a in AG],'un':uns,'portal':j['portal'].get(k+'|'+u['en'],'')}
    txt='window.BDMAP_U=window.BDMAP_U||{};BDMAP_U['+json.dumps(s)+']='+json.dumps(U,ensure_ascii=False,separators=(',',':'))+';\n'
    open(out+'bangladesh-map-u-'+s+'.js','w').write(txt);tot+=len(txt.encode())
print(tot/1e6,'MB')
