// মানচিত্রে বাংলাদেশ: ৬৪ জেলার ইন্টারঅ্যাকটিভ মানচিত্র ও তথ্য। তথ্য আসে assets/bangladesh-map-data.js (window.BDMAP) থেকে।
{
new MutationObserver(()=>{for(const c of document.querySelectorAll('.bdm .stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document.documentElement,{childList:true,subtree:true});
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const BD='০১২৩৪৫৬৭৮৯',bn=n=>String(n).replace(/\d/g,d=>BD[d]);
const fmt=n=>n==null||isNaN(n)?'—':bn(Math.round(n).toLocaleString('en-IN'));
const f1=(n,d=1)=>n==null||isNaN(n)?'—':bn((+n).toFixed(d));
const pct=(a,b)=>b?bn((a/b*100).toFixed(1))+'%':'—';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=k=>k.toLowerCase().replace(/[^a-z]/g,'');
const DIVS=['ঢাকা','চট্টগ্রাম','রাজশাহী','খুলনা','বরিশাল','সিলেট','রংপুর','ময়মনসিংহ'];
const DH={'ঢাকা':150,'চট্টগ্রাম':200,'রাজশাহী':30,'খুলনা':95,'বরিশাল':260,'সিলেট':320,'রংপুর':55,'ময়মনসিংহ':0};
let D=[],GI=[],LY={},div=null,ind='',q='',lyRoad=false,lyRail=false,pendingU=null,sortK='T',sortD=-1,cur=null;
const IND={den:['জনসংখ্যার ঘনত্ব',d=>d.P/d.area,v=>fmt(v)+'/বর্গকিমি'],T:['মোট জনসংখ্যা',d=>d.P,v=>fmt(v)],
 lit:['সাক্ষরতার হার',d=>d.cen?.lit,v=>f1(v)+'%'],urb:['শহুরে জনসংখ্যা',d=>d.cen?.urb,v=>f1(v)+'%'],
 gr:['জনসংখ্যা বৃদ্ধি ২০১১–২২',d=>d.cen?.p11?(d.P/d.cen.p11-1)*100:null,v=>f1(v)+'%'],
 hhs:['গড় খানার আকার',d=>d.hhs,v=>f1(v,2)+' জন'],kidp:['শিশু (০–১৪)',d=>d.kid/d.T*100,v=>f1(v)+'%'],
 sr:['লিঙ্গ অনুপাত',d=>d.M/d.F*100,v=>f1(v)+' (পুরুষ/১০০ নারী)'],ngi:['জিআই পণ্য',d=>d.gi.length,v=>fmt(v)+'টি']};
const colorOf=(d,i)=>{const h=(DH[d.div]+((i*47)%70)-35+360)%360;return `hsl(${h} ${58+(i*13)%22}% ${62+(i*7)%16}%)`};
const scale=(v,mn,mx)=>{if(v==null)return '#cfd5d2';const t=Math.max(0,Math.min(1,(v-mn)/(mx-mn||1)));return `hsl(150 ${45+t*40}% ${90-t*68}%)`};
const byS=s=>D.find(x=>x.s===s);

async function load(){
  const J=window.BDMAP;if(!J)throw new Error('data missing');D=J.districts;GI=J.gi;LY=J.layers;
  D.forEach((d,i)=>{d.col=colorOf(d,i);d.s=slug(d.key);d.P=d.cen?.p22||d.T;d.hhs=d.cen?.hhs||(d.cen?.hh?d.P/d.cen.hh:null)});
  const T=D.reduce((a,d)=>a+d.P,0),U=D.reduce((a,d)=>a+d.up.length,0);
  $('#kp').insertAdjacentHTML('afterbegin',`<div><b>${bn((T/1e7).toFixed(2))} কোটি</b><span>জনসংখ্যা (২০২২)</span></div>`);
  $('#kp').insertAdjacentHTML('beforeend',`<div><b>${fmt(U)}</b><span>উপজেলা ও থানা</span></div>`);
  $('#divs').innerHTML=['সব',...DIVS].map(v=>`<button class="chip" data-v="${v}" aria-pressed="${v==='সব'}">${v}</button>`).join('');
  const opts=[...D].sort((a,b)=>a.bn.localeCompare(b.bn,'bn')).map(d=>`<option value="${d.s}">${esc(d.bn)}</option>`).join('');
  $('#ca').innerHTML=opts;$('#cb').innerHTML=opts;
  $('#gilist').innerHTML=GI.map(g=>`<div class="gi"><b>${bn(g[0])}</b>${esc(g[1])}<br>${g[2][0]==='*'?'<small style="color:var(--mute)">সারা দেশ</small>':g[2].map(k=>{const d=D.find(x=>x.key===k);return `<button data-k="${d.s}">${esc(d.bn)}</button>`}).join('')}</div>`).join('');
  drawMap();drawList();route();
}
function layerSvg(w){return (lyRoad?`<path class="road" d="${LY.prim}" stroke-width="${w*.45}" opacity=".55"/><path class="road" d="${LY.trunk}" stroke-width="${w*.8}"/><path class="road" d="${LY.mot}" stroke-width="${w*1.3}" stroke="#a61e4d"/>`:'')+(lyRail?`<path class="rail" d="${LY.rail}" stroke-width="${w*.9}"/>`:'')}
function drawMap(){
  const s=$('#map');let maxY=0;D.forEach(d=>{maxY=Math.max(maxY,d.bbox[1]+d.bbox[3])});s.setAttribute('viewBox',`-8 -8 1016 ${Math.ceil(maxY)+16}`);
  let fill=d=>d.col,leg='';
  if(ind){const g=IND[ind][1],v=D.map(g).filter(x=>x!=null),mn=Math.min(...v),mx=Math.max(...v);fill=d=>scale(g(d),mn,mx);
    leg=`<span>${IND[ind][0]}: ${IND[ind][2](mn)}</span><i></i><span>${IND[ind][2](mx)}</span>`}
  if(lyRoad)leg+=`<span><s></s> মহাসড়ক</span>`;if(lyRail)leg+=`<span><u></u> রেলপথ</span>`;
  s.innerHTML=D.map(d=>`<path class="dist" tabindex="0" role="button" aria-label="${esc(d.bn)}" data-k="${d.s}" d="${d.d}" fill="${fill(d)}"/>`).join('')+layerSvg(1.4)+
   D.map(d=>`<text class="sym" x="${d.cx}" y="${d.cy-7}">${d.icon}</text><text class="lbl" x="${d.cx}" y="${d.cy+9}">${esc(d.bn)}</text>`).join('');
  $('#leg').innerHTML=leg;$('#leg').hidden=!leg;filter();
}
function drawList(){
  const ql=q.trim().toLowerCase();let html='';
  if(ql){
    const hits=[],qd=ql.replace(/[০-৯]/g,c=>BD.indexOf(c));
    D.forEach(d=>{if(d.bn.includes(ql)||d.key.toLowerCase().includes(ql))hits.push([d,null]);d.up.forEach(u=>{if(u.bn.includes(ql)||u.en.toLowerCase().includes(ql))hits.push([d,u])})});
    const ph=/^\d{2,4}$/.test(qd)?D.flatMap(d=>d.pc.filter(p=>p[2].startsWith(qd)).map(p=>[d,p])):D.flatMap(d=>d.pc.filter(p=>p[1].toLowerCase().includes(ql)).map(p=>[d,p]));
    html=`<h3>খোঁজার ফল (${fmt(hits.length+ph.length)})</h3>`+hits.slice(0,60).map(([d,u])=>`<button class="row" data-k="${d.s}"${u?` data-u="${esc(u.en)}"`:''}><span class="sw" style="background:${d.col}">${d.icon}</span><span>${esc(u?u.bn:d.bn)}<small>${u?(u.metro?'থানা':'উপজেলা')+', '+esc(d.bn)+' জেলা':esc(d.tag)}</small></span><em>${fmt(u?u.T:d.P)}</em></button>`).join('')
     +ph.slice(0,40).map(([d,p])=>`<button class="row" data-k="${d.s}" data-pc="${esc(p[2])}"><span class="sw" style="background:${d.col}">📮</span><span>${esc(p[1])}<small>${esc(p[0])}, ${esc(d.bn)} জেলা</small></span><em>${bn(p[2])}</em></button>`).join('')
     +(hits.length+ph.length?'':'<p style="padding:10px">কিছু পাওয়া যায়নি। অন্য বানানে চেষ্টা করুন।</p>');
  } else {
    let items=D.filter(d=>!div||d.div===div);
    if(ind){const g=IND[ind][1],mx=Math.max(...D.map(g).filter(x=>x!=null));items.sort((a,b)=>(g(b)??-1)-(g(a)??-1));
      html=`<h3>${IND[ind][0]} অনুযায়ী ক্রম</h3>`+items.map((d,i)=>`<button class="row" data-k="${d.s}"><span class="sw" style="background:${d.col}">${d.icon}</span><span>${bn(i+1)}. ${esc(d.bn)}<small>${esc(d.div)} বিভাগ</small></span><em>${IND[ind][2](g(d))}<i style="width:${g(d)==null?0:Math.max(4,g(d)/mx*80)}px"></i></em></button>`).join('');
    } else {items.sort((a,b)=>a.bn.localeCompare(b.bn,'bn'));
      html=`<h3>${div?div+' বিভাগ':'সব জেলা'} (${fmt(items.length)}টি)</h3>`+items.map(d=>`<button class="row" data-k="${d.s}"><span class="sw" style="background:${d.col}">${d.icon}</span><span>${esc(d.bn)}<small>${esc(d.tag)}</small></span><em>${fmt(d.P)} জন</em></button>`).join('');}
  }
  $('#list').innerHTML=html;
}
function filter(){$$('.dist').forEach(p=>p.classList.toggle('dim',!!div&&byS(p.dataset.k).div!==div))}
const tip=$('#tip');
$('#map').addEventListener('mousemove',e=>{const p=e.target.closest('.dist');if(!p){tip.style.display='none';return}
  const d=byS(p.dataset.k),box=$('.mapbox').getBoundingClientRect();
  tip.innerHTML=`<b>${d.icon} ${esc(d.bn)}</b> <small>(${esc(d.div)} বিভাগ)</small><br>${esc(d.tag)}<br>জনসংখ্যা: ${fmt(d.P)}${ind?`<br>${IND[ind][0]}: ${IND[ind][2](IND[ind][1](d))}`:''}`;
  tip.style.display='block';let x=e.clientX-box.left+14,y=e.clientY-box.top+14;if(x>box.width-260)x-=270;tip.style.left=x+'px';tip.style.top=y+'px'});
$('#map').addEventListener('mouseleave',()=>tip.style.display='none');
const go=k=>{location.hash='d-'+k};
$('#map').addEventListener('click',e=>{const p=e.target.closest('.dist');if(p)go(p.dataset.k)});
$('#map').addEventListener('keydown',e=>{const p=e.target.closest('.dist');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();go(p.dataset.k)}});
$('#list').addEventListener('click',e=>{const r=e.target.closest('.row');if(r){pendingU=r.dataset.u||(r.dataset.pc?'pc:'+r.dataset.pc:null);go(r.dataset.k)}});
$('#gilist').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)go(b.dataset.k)});
$('#divs').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;div=b.dataset.v==='সব'?null:b.dataset.v;$$('#divs .chip').forEach(c=>c.setAttribute('aria-pressed',c===b));filter();drawList()});
$('#q').addEventListener('input',e=>{q=e.target.value;drawList()});
$('#ind').addEventListener('change',e=>{ind=e.target.value;drawMap();drawList()});
$('#lyRoad').addEventListener('change',e=>{lyRoad=e.target.checked;drawMap()});
$('#lyRail').addEventListener('change',e=>{lyRail=e.target.checked;drawMap()});
$('#toCmp').addEventListener('click',()=>{location.hash='cmp-dhaka-chittagong'});
$$('[data-home]').forEach(b=>b.addEventListener('click',()=>{location.hash=''}));
$('#dCmp').addEventListener('click',()=>{location.hash='cmp-'+cur.s+'-'+(cur.s==='dhaka'?'chittagong':'dhaka')});

function pyramid(d,d2){
  const L=['০–৪','৫–৯','১০–১৪','১৫–১৯','২০–২৪','২৫–২৯','৩০–৩৪','৩৫–৩৯','৪০–৪৪','৪৫–৪৯','৫০–৫৪','৫৫–৫৯','৬০–৬৪','৬৫–৬৯','৭০–৭৪','৭৫–৭৯','৮০+'];
  const W=520,rh=17,H=rh*17+34,mid=W/2,lw=38,mxp=Math.max(...d.agem.map(v=>v/d.T),...d.agef.map(v=>v/d.T),...(d2?[...d2.agem.map(v=>v/d2.T),...d2.agef.map(v=>v/d2.T)]:[]));
  const sc=v=>v/mxp*(mid-lw-6);let s='';
  for(let i=0;i<17;i++){const y=H-24-(i+1)*rh,m=d.agem[i]/d.T,f=d.agef[i]/d.T;
    s+=`<rect x="${mid-lw/2-sc(m)}" y="${y+1}" width="${sc(m)}" height="${rh-3}" fill="#2f7de1" rx="2"><title>পুরুষ ${L[i]}: ${fmt(d.agem[i])}</title></rect><rect x="${mid+lw/2}" y="${y+1}" width="${sc(f)}" height="${rh-3}" fill="#e8283c" rx="2"><title>নারী ${L[i]}: ${fmt(d.agef[i])}</title></rect><text x="${mid}" y="${y+rh/2+3}" text-anchor="middle">${L[i]}</text>`;
    if(d2){const m2=d2.agem[i]/d2.T,f2=d2.agef[i]/d2.T;s+=`<path d="M${mid-lw/2-sc(m2)} ${y+1}v${rh-3}M${mid+lw/2+sc(f2)} ${y+1}v${rh-3}" stroke="var(--ink)" stroke-width="2.5"/>`}}
  s+=`<text x="${mid-lw/2-4}" y="${H-6}" text-anchor="end">← পুরুষ</text><text x="${mid+lw/2+4}" y="${H-6}">নারী →</text>`;
  return `<svg class="pyr" viewBox="0 0 ${W} ${H}" role="img" aria-label="বয়স ও লিঙ্গভিত্তিক জনসংখ্যা পিরামিড">${s}</svg>`;
}
const RC=[['mus','মুসলিম','#006a4e'],['hin','হিন্দু','#f08c00'],['bud','বৌদ্ধ','#c2255c'],['chr','খ্রিস্টান','#1c7ed6'],['oth','অন্যান্য','#868e96']];
function relBar(c){if(!c||c.mus==null)return '<p style="margin:0">—</p>';
  return `<div class="rel">${RC.map(r=>c[r[0]]?`<i style="width:${c[r[0]]}%;background:${r[2]}" title="${r[1]} ${f1(c[r[0]],2)}%"></i>`:'').join('')}</div><div class="relk">${RC.filter(r=>c[r[0]]!=null).map(r=>`<span style="--c:${r[2]}">${r[1]} ${f1(c[r[0]],2)}%</span>`).join('')}</div>`}
function census(d){const c=d.cen||{};
  return `<div class="stats">
   <div class="st"><b>${fmt(c.hh)}</b><span>খানা (পরিবার)</span></div>
   <div class="st"><b>${f1(d.hhs,2)}</b><span>গড় খানার আকার (জন)</span></div>
   <div class="st"><b>${f1(c.lit)}%</b><span>সাক্ষরতার হার (৭+ বছর)</span></div>
   <div class="st"><b>${f1(c.urb)}%</b><span>শহরে বাস করে</span></div>
   <div class="st"><b>${fmt(c.p11)}</b><span>জনসংখ্যা ২০১১ · বৃদ্ধি ${c.p11?f1((d.P/c.p11-1)*100)+'%':'—'}</span></div>
   <div class="st"><b>${fmt(c.eth)}</b><span>ক্ষুদ্র নৃগোষ্ঠীর জনসংখ্যা</span></div>
  </div><h3 style="font-size:17px;margin-top:12px">ধর্মভিত্তিক জনসংখ্যা</h3>${relBar(c)}`}

function detail(d){
  cur=d;const [x,y,w,h]=d.bbox,pad=Math.max(w,h)*.04,fs=Math.max(w,h)/48;
  const upPaths=d.up.map((u,i)=>`<path class="up" data-u="${esc(u.en)}" d="${u.d}" fill="hsl(${(parseInt(d.col.slice(4))+i*29)%360} 55% ${70+(i*5)%14}%)" stroke-width="${fs/12}"><title>${esc(u.bn)}: ${fmt(u.T)} জন</title></path>`).join('');
  const cc=d.cc.length?`<ul>${d.cc.map(c=>`<li><b>${esc(c[0])}</b> (প্রতিষ্ঠা ${esc(c[1])})</li>`).join('')}</ul>`:'<p style="margin:0">এই জেলায় কোনো সিটি কর্পোরেশন নেই। জেলা সদরে পৌরসভা রয়েছে।</p>';
  const uv=d.univ.length?`<ul>${d.univ.map(u=>`<li>${esc(u.n)} <span class="pill">${esc(u.t)}</span></li>`).join('')}</ul>`:'<p style="margin:0">তালিকাভুক্ত কোনো বিশ্ববিদ্যালয় পাওয়া যায়নি।</p>';
  const gis=d.gi.map(n=>GI.find(g=>g[0]===n));
  const L=a=>`<div class="tags">${a.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
  $('#dbody').innerHTML=`
  <div class="dhead"><span class="big" aria-hidden="true">${d.icon}</span><div><h2>${esc(d.bn)} জেলা</h2><p>${esc(d.div)} বিভাগ · ${esc(d.tag)}</p></div></div>
  <div class="grid2">
   <div class="dmap"><svg viewBox="${x-pad} ${y-pad} ${w+2*pad} ${h+2*pad}" role="img" aria-label="${esc(d.bn)} জেলার উপজেলা মানচিত্র"><defs><clipPath id="dc"><path d="${d.d}"/></clipPath></defs>${upPaths}<g clip-path="url(#dc)" id="dly"></g><g id="ul"></g></svg>
    <div class="tools"><label class="chk"><input type="checkbox" id="dRoad" ${lyRoad?'checked':''}>মহাসড়ক</label><label class="chk"><input type="checkbox" id="dRail" ${lyRail?'checked':''}>রেলপথ</label></div></div>
   <div>
    <div class="stats">
     <div class="st"><b>${fmt(d.P)}</b><span>মোট জনসংখ্যা (জনশুমারি ২০২২)</span></div>
     <div class="st"><b>${fmt(d.area)}</b><span>আয়তন, বর্গকিমি (আনুমানিক)</span></div>
     <div class="st"><b>${fmt(d.P/d.area)}</b><span>প্রতি বর্গকিমিতে জন</span></div>
     <div class="st"><b>${fmt(d.nUpz)}${d.nThana?' + '+fmt(d.nThana):''}</b><span>উপজেলা${d.nThana?' + মেট্রো থানা':''}</span></div>
     <div class="st"><b>${f1(d.M/d.F*100)}</b><span>পুরুষ প্রতি ১০০ নারীতে</span><div class="bar" title="নীল: পুরুষ, লাল: নারী"><i style="width:${(d.M/d.T*100).toFixed(1)}%"></i></div><span>পুরুষ ${pct(d.M,d.T)} · নারী ${pct(d.F,d.T)}</span></div>
     <div class="st"><b>${pct(d.kid,d.T)}</b><span>শিশু (০–১৪) · প্রবীণ (৬৫+) ${pct(d.old,d.T)}</span></div>
    </div>
    <div class="card" style="margin-top:14px"><h3>📊 জনশুমারি ২০২২-এর আরও সূচক</h3>${census(d)}</div>
   </div>
  </div>
  <div class="cards">
   <div class="card"><h3>👥 বয়স ও লিঙ্গ পিরামিড</h3>${pyramid(d)}<p class="note">প্রতিটি দণ্ড মোট জনসংখ্যার কত শতাংশ তা দেখায়। দণ্ডের ওপর আঙুল রাখলে সংখ্যা দেখা যাবে।</p></div>
   <div class="card"><h3>🏅 জিআই পণ্য (${fmt(gis.length)}টি)</h3>${gis.length?`<ul>${gis.map(g=>`<li>${esc(g[1])} <small style="color:var(--mute)">নিবন্ধন ${bn(g[0])}</small></li>`).join('')}</ul>`:'<p style="margin:0">এই জেলার নামে এখনো কোনো জিআই পণ্য নিবন্ধিত হয়নি। ইলিশ, কালিজিরা, বাগদা চিংড়ি, শীতলপাটি ও ব্ল্যাক বেঙ্গল ছাগল সারা দেশের জিআই পণ্য।</p>'}</div>
   <div class="card"><h3>🏫 শিক্ষাপ্রতিষ্ঠান</h3>
    <div class="stats"><div class="st"><b>${fmt(d.school)}</b><span>মাধ্যমিক বিদ্যালয়</span></div><div class="st"><b>${fmt(d.college)}</b><span>কলেজ</span></div><div class="st"><b>${fmt(d.madrasah)}</b><span>মাদ্রাসা (দাখিল–কামিল)</span></div><div class="st"><b>${fmt(d.univ.length)}</b><span>বিশ্ববিদ্যালয়</span></div></div>
    <p class="note">স্কুল, কলেজ ও মাদ্রাসা: BANBEIS ২০২৩।</p></div>
   <div class="card"><h3>🏥 সরকারি স্বাস্থ্যসেবা</h3>
    <div class="stats"><div class="st"><b>${fmt(d.nUpz)}</b><span>উপজেলা স্বাস্থ্য কমপ্লেক্স</span></div><div class="st"><b>১</b><span>জেলা সদর/জেনারেল হাসপাতাল</span></div></div>
    <p class="note">সরকারি কাঠামো অনুযায়ী প্রতিটি উপজেলায় একটি কমপ্লেক্স থাকে। ইউনিয়ন পর্যায়ে কমিউনিটি ক্লিনিকও আছে।</p></div>
   <div class="card"><h3>⭐ যে জন্য বিখ্যাত</h3><ul>${d.famous.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>
   <div class="card"><h3>🧺 যা পাওয়া যায় ও উৎপন্ন হয়</h3>${L(d.products)}</div>
   <div class="card"><h3>📍 দর্শনীয় স্থান</h3>${L(d.places)}</div>
   <div class="card"><h3>🏙️ সিটি কর্পোরেশন</h3>${cc}</div>
   <div class="card"><h3>👤 উল্লেখযোগ্য ব্যক্তিত্ব</h3>${d.people.join('')==='—'?'<p style="margin:0">—</p>':L(d.people)}</div>
   <div class="card"><h3>🌊 প্রধান নদী</h3>${L(d.rivers)}</div>
   <div class="card wide"><h3>🎓 বিশ্ববিদ্যালয়</h3>${uv}</div>
  </div>
  <h3 class="h3b">উপজেলা ও থানাভিত্তিক তথ্য</h3>
  <p class="note">কলামের নামে ক্লিক করে সাজান। সারিতে ক্লিক করলে মানচিত্রে এলাকাটি চিহ্নিত হবে। উপজেলার সংখ্যাগুলো BBS জনশুমারির উপজেলা সারণি (HDX/OCHA সংস্করণ) থেকে; এর যোগফল জেলার সরকারি মোট (${fmt(d.P)})-এর সাথে কিছুটা আলাদা হতে পারে।</p>
  <div class="tbox"><table class="stack" id="ut"></table></div>
  <h3 class="h3b">📮 পোস্ট অফিস ও পোস্ট কোড (${fmt(d.pc.length)}টি)</h3>
  <input class="pcf" id="pcf" type="search" placeholder="পোস্ট অফিস, থানা বা কোড দিয়ে খুঁজুন" aria-label="পোস্ট কোড খুঁজুন">
  <div class="tbox"><table class="stack" id="pct"></table></div>`;
  const svg=$('#dbody svg'),g=svg.querySelector('#ul');
  svg.querySelectorAll('.up').forEach(p=>{const b=p.getBBox(),u=d.up.find(x=>x.en===p.dataset.u),f=Math.min(fs,Math.max(fs*.55,Math.sqrt(b.width*b.height)/7));
    g.insertAdjacentHTML('beforeend',`<text class="ulbl" x="${b.x+b.width/2}" y="${b.y+b.height/2}" font-size="${f}" stroke-width="${f/4}">${esc(u.bn)}</text>`)});
  const dl=()=>{$('#dly').innerHTML=layerSvg(fs/9)};dl();
  $('#dRoad').addEventListener('change',e=>{lyRoad=e.target.checked;$('#lyRoad').checked=lyRoad;dl();drawMap()});
  $('#dRail').addEventListener('change',e=>{lyRail=e.target.checked;$('#lyRail').checked=lyRail;dl();drawMap()});
  svg.addEventListener('click',e=>{const p=e.target.closest('.up');if(p)mark(p.dataset.u,true)});
  table();pcTable('');
  $('#pcf').addEventListener('input',e=>pcTable(e.target.value));
  if(pendingU?.startsWith('pc:')){$('#pcf').value=pendingU.slice(3);pcTable(pendingU.slice(3));$('#pcf').scrollIntoView({block:'center'});pendingU=null}
  else if(pendingU){mark(pendingU,true);pendingU=null}
}
function pcTable(f){const fl=f.trim().toLowerCase().replace(/[০-৯]/g,c=>BD.indexOf(c));
  const rows=cur.pc.filter(p=>!fl||p.some(v=>v.toLowerCase().includes(fl)));
  $('#pct').innerHTML=`<thead><tr><th>থানা/উপজেলা</th><th>পোস্ট অফিস</th><th class="n">পোস্ট কোড</th></tr></thead><tbody>${rows.map(p=>`<tr><td>${esc(p[0])}</td><td>${esc(p[1])}</td><td class="n"><b>${esc(p[2])}</b></td></tr>`).join('')||'<tr><td colspan="3">কিছু পাওয়া যায়নি।</td></tr>'}</tbody>`}
function table(){
  const d=cur,cols=[['bn','নাম'],['type','ধরন'],['T','জনসংখ্যা',1],['M','পুরুষ',1],['F','নারী',1],['area','আয়তন (বর্গকিমি)',1],['den','ঘনত্ব/বর্গকিমি',1],['kidp','শিশু (০–১৪)',1],['hc','স্বাস্থ্য কমপ্লেক্স',1]];
  const rows=d.up.map(u=>({...u,type:u.metro?'মেট্রো থানা':'উপজেলা',den:u.T/u.area,kidp:u.kid/u.T,hc:u.metro?null:1}));
  rows.sort((a,b)=>{const A=a[sortK],B=b[sortK];return (typeof A==='string'?A.localeCompare(B,'bn'):(A??-1)-(B??-1))*sortD});
  $('#ut').innerHTML=`<thead><tr>${cols.map(c=>`<th class="${c[2]?'n':''}" data-k="${c[0]}">${c[1]}${sortK===c[0]?(sortD>0?' ▲':' ▼'):''}</th>`).join('')}</tr></thead><tbody>${rows.map(u=>`<tr data-u="${esc(u.en)}"><td><b>${esc(u.bn)}</b> <small style="color:var(--mute)">${esc(u.en)}</small></td><td>${u.metro?'<span class="pill">মেট্রো থানা</span>':'উপজেলা'}</td><td class="n">${fmt(u.T)}</td><td class="n">${fmt(u.M)}</td><td class="n">${fmt(u.F)}</td><td class="n">${fmt(u.area)}</td><td class="n">${fmt(u.den)}</td><td class="n">${pct(u.kid,u.T)}</td><td class="n">${u.metro?'—':'১'}</td></tr>`).join('')}<tr><td><b>উপজেলা সারণির যোগফল</b></td><td></td><td class="n"><b>${fmt(d.T)}</b></td><td class="n">${fmt(d.M)}</td><td class="n">${fmt(d.F)}</td><td class="n">${fmt(d.area)}</td><td class="n">${fmt(d.T/d.area)}</td><td class="n">${pct(d.kid,d.T)}</td><td class="n">${fmt(d.nUpz)}</td></tr></tbody>`;
  $('#ut thead').addEventListener('click',e=>{const th=e.target.closest('th');if(!th)return;const k=th.dataset.k;sortD=sortK===k?-sortD:(k==='bn'||k==='type'?1:-1);sortK=k;table()});
  $('#ut tbody').addEventListener('click',e=>{const tr=e.target.closest('tr[data-u]');if(tr)mark(tr.dataset.u,false)});
}
function mark(en,scroll){
  $$('.up.on,#ut tr.on').forEach(x=>x.classList.remove('on'));
  $$(`.up[data-u="${CSS.escape(en)}"],#ut tr[data-u="${CSS.escape(en)}"]`).forEach(x=>x.classList.add('on'));
  if(scroll){const tr=$(`#ut tr[data-u="${CSS.escape(en)}"]`);tr&&tr.scrollIntoView({block:'nearest',behavior:'smooth'})}else $('.dmap').scrollIntoView({block:'nearest',behavior:'smooth'});
}
function mini(d){const [x,y,w,h]=d.bbox,p=Math.max(w,h)*.06;return `<svg viewBox="${x-p} ${y-p} ${w+2*p} ${h+2*p}" role="img" aria-label="${esc(d.bn)}"><path d="${d.d}" fill="${d.col}" stroke="#fff" stroke-width="${Math.max(w,h)/150}"/><text x="${d.cx}" y="${d.cy}" font-size="${Math.max(w,h)/6}" text-anchor="middle" dominant-baseline="central">${d.icon}</text></svg>`}
function compare(a,b){
  $('#ca').value=a.s;$('#cb').value=b.s;
  const R=[['মোট জনসংখ্যা (২০২২)',d=>d.P,fmt,1],['আয়তন (বর্গকিমি, আনুমানিক)',d=>d.area,fmt,1],['জনসংখ্যার ঘনত্ব',d=>d.P/d.area,v=>fmt(v)+'/বর্গকিমি',1],
   ['উপজেলা ও থানা',d=>d.up.length,fmt,1],['লিঙ্গ অনুপাত (পুরুষ/১০০ নারী)',d=>d.M/d.F*100,f1,0],
   ['শিশু (০–১৪)',d=>d.kid/d.T*100,v=>f1(v)+'%',0],['প্রবীণ (৬৫+)',d=>d.old/d.T*100,v=>f1(v)+'%',0],
   ['খানা (পরিবার)',d=>d.cen?.hh,fmt,1],['গড় খানার আকার',d=>d.hhs,v=>f1(v,2),0],['সাক্ষরতার হার',d=>d.cen?.lit,v=>f1(v)+'%',1],
   ['শহুরে জনসংখ্যা',d=>d.cen?.urb,v=>f1(v)+'%',1],['জনসংখ্যা বৃদ্ধি ২০১১–২২',d=>d.cen?.p11?(d.P/d.cen.p11-1)*100:null,v=>f1(v)+'%',0],
   ['ক্ষুদ্র নৃগোষ্ঠী',d=>d.cen?.eth,fmt,0],['মাধ্যমিক বিদ্যালয়',d=>d.school,fmt,1],['কলেজ',d=>d.college,fmt,1],['মাদ্রাসা',d=>d.madrasah,fmt,1],
   ['বিশ্ববিদ্যালয়',d=>d.univ.length,fmt,1],['প্রতি মাধ্যমিক বিদ্যালয়ে জনসংখ্যা',d=>d.school?d.P/d.school:null,fmt,0],['সিটি কর্পোরেশন',d=>d.cc.length,fmt,1],
   ['জিআই পণ্য',d=>d.gi.length,fmt,1],['পোস্ট অফিস',d=>d.pc.length,fmt,1]];
  const bar=(v,mx,c)=>v==null?'':`<i style="width:${Math.max(2,v/mx*100)}%;background:${c}"></i>`;
  $('#cbody').innerHTML=`<div class="cgrid">
   <div class="chd">${mini(a)}<h3>${esc(a.bn)}</h3><p class="note" style="margin:0">${esc(a.div)} বিভাগ · ${esc(a.tag)}</p></div>
   <div class="chd">${mini(b)}<h3>${esc(b.bn)}</h3><p class="note" style="margin:0">${esc(b.div)} বিভাগ · ${esc(b.tag)}</p></div></div>
  <div class="tbox"><table class="ctab stack"><thead><tr><th>সূচক</th><th class="n">${esc(a.bn)}</th><th class="n">${esc(b.bn)}</th><th style="width:30%">তুলনা</th></tr></thead><tbody>
   ${R.map(([n,g,fm,hi])=>{const va=g(a),vb=g(b),mx=Math.max(va||0,vb||0)||1,wa=hi&&va!=null&&vb!=null&&va>vb,wb=hi&&va!=null&&vb!=null&&vb>va;
     return `<tr><td>${n}</td><td class="n ${wa?'cwin':''}">${fm(va)}</td><td class="n ${wb?'cwin':''}">${fm(vb)}</td><td><div class="cb">${bar(va,mx,'var(--g)')}</div><div class="cb" style="margin-top:3px">${bar(vb,mx,'var(--r)')}</div></td></tr>`}).join('')}
  </tbody></table></div>
  <div class="cards">
   <div class="card"><h3>ধর্মভিত্তিক জনসংখ্যা: ${esc(a.bn)}</h3>${relBar(a.cen)}<h3 style="margin-top:14px">${esc(b.bn)}</h3>${relBar(b.cen)}</div>
   <div class="card"><h3>বয়স পিরামিড</h3>${pyramid(a,b)}<p class="note">রঙিন দণ্ড ${esc(a.bn)}, কালো দাগ ${esc(b.bn)}-এর একই বয়সের ভাগ।</p></div>
   <div class="card"><h3>জিআই পণ্য</h3><p style="margin:0"><b>${esc(a.bn)}:</b> ${a.gi.map(n=>esc(GI.find(g=>g[0]===n)[1])).join(', ')||'—'}</p><p><b>${esc(b.bn)}:</b> ${b.gi.map(n=>esc(GI.find(g=>g[0]===n)[1])).join(', ')||'—'}</p></div>
   <div class="card"><h3>যে জন্য বিখ্যাত</h3><p style="margin:0"><b>${esc(a.bn)}:</b> ${a.famous.map(esc).join('; ')}</p><p><b>${esc(b.bn)}:</b> ${b.famous.map(esc).join('; ')}</p></div>
  </div>
  <p class="note">সবুজ গাঢ় সংখ্যা মানে সেই সূচকে জেলাটির মান বেশি।</p>`;
}
$('#ca').addEventListener('change',()=>{location.hash='cmp-'+$('#ca').value+'-'+$('#cb').value});
$('#cb').addEventListener('change',()=>{location.hash='cmp-'+$('#ca').value+'-'+$('#cb').value});
$('#swap').addEventListener('click',()=>{location.hash='cmp-'+$('#cb').value+'-'+$('#ca').value});
function route(){
  const h=location.hash.slice(1),d=h.startsWith('d-')&&byS(h.slice(2)),cm=h.startsWith('cmp-')&&h.split('-'),ca=cm&&byS(cm[1]),cb=cm&&byS(cm[2]);
  const view=d?'detail':(ca&&cb?'cmp':'home');
  $('#bdmHome').style.display=view==='home'?'':'none';$('#gib').style.display=view==='home'?'':'none';
  $('#detail').style.display=view==='detail'?'block':'none';$('#cmp').style.display=view==='cmp'?'block':'none';
  if(view==='detail'){sortK='T';sortD=-1;detail(d);$('.bdm').scrollIntoView();document.title=d.bn+' জেলা · মানচিত্রে বাংলাদেশ | প্রশ্নপাঠ'}
  else if(view==='cmp'){compare(ca,cb);$('.bdm').scrollIntoView();document.title=ca.bn+' বনাম '+cb.bn+' · মানচিত্রে বাংলাদেশ | প্রশ্নপাঠ'}
  else document.title='মানচিত্রে বাংলাদেশ: ৬৪ জেলার তথ্য | প্রশ্নপাঠ';
}
addEventListener('hashchange',route);
load().catch(err=>{$('#list').innerHTML='<p style="padding:20px">তথ্য লোড করা যায়নি। পেজটি আবার খুলে দেখুন।</p>';console.error(err)});
}