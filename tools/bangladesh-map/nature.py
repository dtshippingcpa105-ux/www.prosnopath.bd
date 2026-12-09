import json,math
from shapely.geometry import shape,box
from shapely.ops import unary_union,linemerge
C=math.cos(math.radians(23.7)); K=1000/((92.70-88.0)*C)
def P(lon,lat): return ((lon-88.0)*C*K,(26.65-lat)*K)
bd=unary_union([shape(f['geometry']).buffer(0) for f in json.load(open('adm2.geojson'))['features']]).buffer(0.005)
def path(geoms,tol,closed=False):
    out=[]
    for g in geoms:
        g=g.simplify(tol)
        parts=[g] if g.geom_type in('LineString','Polygon') else list(getattr(g,'geoms',[]))
        for l in parts:
            cs=l.exterior.coords if l.geom_type=='Polygon' else l.coords
            if len(cs)<2: continue
            out.append('M'+' '.join(f'{x:.1f} {y:.1f}' for x,y in (P(*c[:2]) for c in cs))+('Z' if closed else ''))
    return ''.join(out)
rv=[]
for f in ['ne/ne_10m_rivers_lake_centerlines_scale_rank.geojson']:
    for x in json.load(open(f))['features']:
        s=shape(x['geometry'])
        if s.intersects(bd): rv.append(s.intersection(bd))
rv=linemerge(unary_union(rv))
lk=[shape(x['geometry']).intersection(bd) for x in json.load(open('ne/ne_10m_lakes.geojson'))['features'] if shape(x['geometry']).intersects(bd)]
RL=[('পদ্মা',89.05,24.17),('যমুনা',89.62,24.75),('ব্রহ্মপুত্র',90.25,24.78),('তিস্তা',89.12,26.02),('মেঘনা',90.72,23.3),('সুরমা',91.75,24.98),('গড়াই',89.28,23.55),('কাপ্তাই হ্রদ',92.28,22.75)]
NAT=[
('সুন্দরবন','m',21.95,89.45,'Khulna','বিশ্বের বৃহত্তম একক ম্যানগ্রোভ বন; খুলনা, বাগেরহাট, সাতক্ষীরা ও বরগুনা-পটুয়াখালীর উপকূল জুড়ে। ইউনেস্কো বিশ্ব ঐতিহ্য (১৯৯৭) ও রামসার এলাকা (১৯৯২); রয়েল বেঙ্গল টাইগার, চিত্রল হরিণ ও কুমিরের আবাস।'),
('টাঙ্গুয়ার হাওর','h',25.13,91.07,'Sunamganj','রামসার এলাকা (২০০০)। শীতে লাখো পরিযায়ী পাখি আসে; মাছ ও জলজ উদ্ভিদের বড় আধার।'),
('হাকালুকি হাওর','h',24.65,92.03,'Maulvibazar','দেশের বৃহত্তম হাওর; মৌলভীবাজার ও সিলেট জেলা জুড়ে। পরিবেশগতভাবে সংকটাপন্ন এলাকা।'),
('হাইল হাওর ও বাইক্কা বিল','h',24.37,91.66,'Maulvibazar','শ্রীমঙ্গলের কাছে স্থায়ী মৎস্য ও পাখির অভয়াশ্রম।'),
('কিশোরগঞ্জের হাওর','h',24.27,91.06,'Kishoreganj','নিকলী, মিঠামইন, ইটনা ও অষ্টগ্রামের বিস্তীর্ণ হাওর; বর্ষায় সাগরের মতো, শীতে ধানখেত।'),
('চলনবিল','h',24.43,89.25,'Natore','দেশের বৃহত্তম বিল; নাটোর, পাবনা ও সিরাজগঞ্জ জুড়ে।'),
('রাতারগুল জলাবন','f',25.01,91.93,'Sylhet','দেশের প্রধান মিঠাপানির জলাবন; বর্ষায় গাছের গুঁড়ি পানিতে ডুবে থাকে।'),
('লাউয়াছড়া জাতীয় উদ্যান','f',24.32,91.78,'Maulvibazar','মিশ্র চিরসবুজ বন; উল্লুকসহ নানা বন্যপ্রাণীর আবাস।'),
('সাতছড়ি জাতীয় উদ্যান','f',24.12,91.45,'Habiganj','পাহাড়ি মিশ্র চিরসবুজ বন; পাখি ও বানরের জন্য পরিচিত।'),
('রেমা-কালেঙ্গা বন্যপ্রাণী অভয়ারণ্য','f',24.07,91.62,'Habiganj','দেশের অন্যতম বড় প্রাকৃতিক পাহাড়ি বন।'),
('মধুপুর জাতীয় উদ্যান','f',24.68,90.1,'Tangail','মধুপুর গড়ের প্রাচীন শালবন।'),
('ভাওয়াল জাতীয় উদ্যান','f',24.08,90.4,'Gazipur','ঢাকার কাছের শালবন।'),
('রামসাগর জাতীয় উদ্যান','f',25.55,88.62,'Dinajpur','অষ্টাদশ শতকের বিশাল দিঘি ও তার চারপাশের বন।'),
('সিংড়া জাতীয় উদ্যান','f',25.88,88.6,'Dinajpur','বীরগঞ্জের শালবন।'),
('কাপ্তাই হ্রদ','h',22.62,92.2,'Rangamati','কর্ণফুলী নদীতে বাঁধ দিয়ে তৈরি দেশের বৃহত্তম কৃত্রিম হ্রদ; কাপ্তাই জলবিদ্যুৎকেন্দ্র এখানে।'),
('চুনতি বন্যপ্রাণী অভয়ারণ্য','f',21.97,92.08,'Chittagong','এশীয় হাতির চলাচলপথে পাহাড়ি বন।'),
('মেধাকচ্ছপিয়া জাতীয় উদ্যান','f',21.84,92.07,'Cox\'s Bazar','প্রাচীন গর্জন গাছের বন।'),
('হিমছড়ি জাতীয় উদ্যান','f',21.36,92.02,'Cox\'s Bazar','সাগরের পাশে পাহাড়ি বন ও ঝরনা।'),
('নিঝুম দ্বীপ জাতীয় উদ্যান','i',22.05,91.0,'Noakhali','হাতিয়ার দক্ষিণে উপকূলীয় বন; চিত্রল হরিণের জন্য বিখ্যাত।'),
('টেংরাগিরি (ফাতরার বন)','f',21.88,90.03,'Barguna','কুয়াকাটার কাছে উপকূলীয় ম্যানগ্রোভ বন।'),
('সেন্ট মার্টিন দ্বীপ','i',20.62,92.32,'Cox\'s Bazar','দেশের একমাত্র প্রবাল দ্বীপ; পরিবেশগতভাবে সংকটাপন্ন এলাকা।'),
]
nat=[[n,t,round(P(lon,lat)[0],1),round(P(lon,lat)[1],1),k,info] for n,t,lat,lon,k,info in NAT]
out={'riv':path([rv],0.003),'lake':path(lk,0.003,True),'rlab':[[n,round(P(lo,la)[0],1),round(P(lo,la)[1],1)] for n,lo,la in RL],'nat':nat}
print({k:len(v) for k,v in out.items()})
json.dump(out,open('nature.json','w'),ensure_ascii=False)
