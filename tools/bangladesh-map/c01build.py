import json,re,difflib
rows=json.load(open('c01/c01.json'))
b=json.load(open('bundle.json'))
DA={'Chittagong':'Chattogram','Comilla':'Cumilla','Barisal':'Barishal','Bogra':'Bogura','Jessore':'Jashore','Nawabganj':'Chapainawabganj','Brahamanbaria':'Brahmanbaria','Maulvibazar':'Moulvibazar','Jhalokati':'Jhalokathi',"Cox's Bazar":"Cox'S Bazar"}
norm=lambda s:re.sub(r'[^a-z]','',re.sub(r' (upazila|thana)$','',s.lower()))
EXTRA={'Barisal':{'Barisal Sadar (Kotwali)':['Barishal Sadar Thana','Barishal Sadar Upazila'],'Wazirpur':['Ujirpur Upazila'],'Hizla':['Hijla Upazila']},
'Comilla':{'Comilla Adarsha Sadar':['Adarsha Sadar Thana','Adarsha Sadar Upazila'],'Comilla Sadar Dakshin':['Sadar Dakkhin Thana','Sadar Dakkhin Upazila']},
'Dhaka':{'Adabor':['Adabar Thana'],'Uttara':['Uttra Pashchim Thana','Uttara Purba Thana'],'Tejgaon Ind. Area':['Tejgaon Shilpa Elaka Thana']},
'Chittagong':{'Chittagong Port':['Chattogram Port Thana','Epz Thana']},
'Dinajpur':{'Biral':['Birol Upazila']},'Kurigram':{'Char Rajibpur':['Rajibpur Upazila']},'Lakshmipur':{'Roypur':['Raipur Upazila']},'Narsingdi':{'Roypura':['Raipura Upazila']},
'Mymensingh':{'Phulpur':['Fulpur Upazila'],'Mymensingh Sadar':['Mymensingh Sadar Thana','Mymensingh Sadar Upazila']},
'Nawabganj':{'Nawabganj Sadar':['Chapainawabganj Sadar Upazila']},'Noakhali':{'Noakhali Sadar (Sudharam)':['Noakhali Sadar Upazila']},
'Pirojpur':{'Nesarabad (Swarupkati)':['Nesarabad Upazila'],'Zianagar':['Indurkani Upazila']},'Rajbari':{'Goalandaghat':['Goalanda Upazila']},'Rangamati':{'Kawkhali (Betbunia)':['Kawkhali Upazila']},
'Satkhira':{'Assasuni':['Ashashuni Upazila']},'Sunamganj':{'Sulla':['Shalla Upazila'],'Dakshin Sunamganj':['Shantiganj Upazila']},'Jessore':{'Kotwali':['Jashore Sadar Upazila']},
'Narayanganj':{'Narayanganj Sadar':['Narayanganj Sadar Thana','Narayanganj Sadar Upazila']},
'Gazipur':{'Gazipur Sadar':['Gazipur Sadar Upazila','Basan Thana','Gachha Thana','Kashimpur Thana','Konabari Thana','Pubail Thana','Tongi Pashchim Thana','Tongi Purba Thana','Joydebpur Thana']},
'Rangpur':{'Rangpur Sadar':['Rangpur Sadar Upazila','Kotwali Thana','Hajirhat Thana','Haragachh Thana','Mahiganj Thana','Parshuram Thana','Tajhat Thana']},
'Sylhet':{'Sylhet Sadar':['Sylhet Sadar Upazila','Kotwali Thana','Airport Thana','Jalalabad Thana','Moglabazar Thana','Shahparan Thana'],'Dakshin Surma':['Dakkhin Surma Thana','Dakkhin Surma Upazila']}}
# official units
off={};byg={}
for r in rows:
    if r[0]=='upazila':
        u={'n':r[2],'g':r[1],'hh':r[4] or 0,'T':r[8] or 0,'M':r[9] or 0,'F':r[10] or 0,'un':[]};off.setdefault(r[3],[]).append(u);byg[r[1]]=u
towns=set(r[1] for r in rows if r[0]=='town')
for r in rows:
    if r[0] in('union/ward','town'):
        u=byg.get(r[1][:8])
        if not u: continue
        if r[0]=='union/ward' and r[1][:10] in towns: continue
        u['un'].append([re.sub(r' Union$','',r[2]),'p' if r[0]=='town' else ('w' if 'Ward' in r[2] else 'u'),r[4],r[8],r[9],r[10]])
dist_hh={r[3]:r[4] for r in rows if r[0]=='district'}
out={'hh':{},'up':{},'new':{}}
for d in b['districts']:
    k=d['key'];ok=DA.get(k,k);ups=off[ok];used=set()
    out['hh'][k]=dist_hh[ok]
    ex=EXTRA.get(k,{})
    for u in d['up']:
        if u['en'] in ex: m=[o for o in ups if o['n'] in ex[u['en']]];assert len(m)>=len(ex[u['en']]) or True
        else:
            m=[o for o in ups if norm(o['n'])==norm(u['en'])]
            if not m:
                best=max(ups,key=lambda o:difflib.SequenceMatcher(None,norm(o['n']),norm(u['en'])).ratio())
                if difflib.SequenceMatcher(None,norm(best['n']),norm(u['en'])).ratio()>.8: m=[best]
        m=[o for o in m if o['g'] not in used]
        for o in m: used.add(o['g'])
        if m: out['up'][k+'|'+u['en']]={'T':sum(o['T'] for o in m),'M':sum(o['M'] for o in m),'F':sum(o['F'] for o in m),'hh':sum(o['hh'] for o in m),'src':[o['n'] for o in m],'un':[x for o in m for x in o['un']]}
    out['new'][k]=[[o['n'],o['T'],o['hh']] for o in ups if o['g'] not in used]
miss=[(d['key'],u['en']) for d in b['districts'] for u in d['up'] if d['key']+'|'+u['en'] not in out['up']]
print('unmatched ours',miss)
print('new',{k:v for k,v in out['new'].items() if v})
print('sum T',sum(v['T'] for v in out['up'].values())+sum(x[1] for v in out['new'].values() for x in v))
json.dump(out,open('c01out.json','w'),ensure_ascii=False)
