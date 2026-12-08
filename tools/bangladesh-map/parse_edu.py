import re,json
L=open('edu.md').read().split('\n')
def rows(start,end):
    for l in L[start:end]:
        if l.startswith('|') and not l.startswith('| ---'):
            yield [c.strip() for c in l.strip().strip('|').split('|')]
# schools 3.1.10 from line 4486 to colleges 7325
sch={};cur=None
for r in rows(4486,7325):
    if len(r)<6: continue
    if r[1] and r[1]!='District Name': cur=r[1]
    if r[2]=='District Total:' and r[3]=='Total:':
        sch[cur]=int(r[4])
# colleges 4.1.13
col={}
for r in rows(9044,10806):
    if len(r)>=4 and r[1] and r[1] not in('District Name','Division Total') and r[2].isdigit():
        col.setdefault(r[1],int(r[2]))
# madrasah 5.1.11
mad={};cur=None
for r in rows(10806,13500):
    if len(r)<6: continue
    if r[0] and r[0]!='District': cur=r[0]
    if r[0]=='' and r[1]=='Total' and r[4].isdigit():
        mad.setdefault(cur,int(r[4]))
print(len(sch),len(col),len(mad))
print(sorted(set(sch)^set(col)), sorted(set(sch)^set(mad)))
json.dump({'school':sch,'college':col,'madrasah':mad},open('edu.json','w'),indent=0)
print(sum(sch.values()),sum(col.values()),sum(mad.values()))
