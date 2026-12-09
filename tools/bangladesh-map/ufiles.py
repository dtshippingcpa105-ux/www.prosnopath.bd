import json,csv,re
j=json.load(open('unions.json'))
b=json.load(open('bundle.json'))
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
        U[u['en']]={'am':[int(float(r['M_'+a])) for a in AG],'af':[int(float(r['F_'+a])) for a in AG],'un':uns,'portal':j['portal'].get(k+'|'+u['en'],'')}
    txt='window.BDMAP_U=window.BDMAP_U||{};BDMAP_U['+json.dumps(s)+']='+json.dumps(U,ensure_ascii=False,separators=(',',':'))+';\n'
    open(out+'bangladesh-map-u-'+s+'.js','w').write(txt);tot+=len(txt.encode())
print(tot/1e6,'MB')
