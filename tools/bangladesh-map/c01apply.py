import json,difflib,re
b=json.load(open('bundle.json'));o=json.load(open('c01out.json'));c=json.load(open('census.json'))
for d in b['districts']:
    k=d['key']
    if k!="Cox's Bazar":
        if d.get('cen'): d['cen']['hh']=o['hh'][k]
        for u in d['up']:
            x=o['up'].get(k+'|'+u['en'])
            if not x or x['T']<=0: continue
            f=x['T']/u['T'] if u['T'] else 1
            u['kid']=round(u['kid']*f);u['old']=round(u['old']*f) if 'old' in u else None
            u['T'],u['M'],u['F'],u['hh'],u['o']=x['T'],x['M'],x['F'],x['hh'],1
        d['newUp']=o['new'].get(k,[])
    d['T']=sum(u['T'] for u in d['up']); d['M']=sum(u['M'] for u in d['up']); d['F']=sum(u['F'] for u in d['up'])
# gap fills
for d in b['districts']:
    if d['key']=='Jessore': d['cen']['lit']=77.07
    if d['key']=='Jhalokati': d['cen'].update(mus=90.66,hin=9.28,chr=0.02,oth=0.04)
    if d['key']=='Maulvibazar': d['cen'].pop('hhs',None)
json.dump(b,open('bundle2.json','w'),ensure_ascii=False,separators=(',',':'))
print([ (d['key'],d['cen']['hh']) for d in b['districts'] if d['key'] in('Gaibandha','Maulvibazar','Dhaka')])
print(sum(1 for d in b['districts'] for u in d['up'] if u.get('o')),'official upazilas')
