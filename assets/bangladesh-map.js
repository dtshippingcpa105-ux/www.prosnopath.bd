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
let D=[],GI=[],LY={},div=null,ind='',q='',lyRoad=false,lyRail=false,lyNat=false,NAT=[],SEC={},pendingU=null,sortK='T',sortD=-1,cur=null;
const IND={den:['জনসংখ্যার ঘনত্ব',d=>d.P/d.area,v=>fmt(v)+'/বর্গকিমি'],T:['মোট জনসংখ্যা',d=>d.P,v=>fmt(v)],
 lit:['সাক্ষরতার হার',d=>d.cen?.lit,v=>f1(v)+'%'],urb:['শহুরে জনসংখ্যা',d=>d.cen?.urb,v=>f1(v)+'%'],
 gr:['জনসংখ্যা বৃদ্ধি ২০১১–২২',d=>d.cen?.p11?(d.P/d.cen.p11-1)*100:null,v=>f1(v)+'%'],
 hhs:['গড় খানার আকার',d=>d.hhs,v=>f1(v,2)+' জন'],kidp:['শিশু (০–১৪)',d=>d.kid/d.T*100,v=>f1(v)+'%'],
 sr:['লিঙ্গ অনুপাত',d=>d.M/d.F*100,v=>f1(v)+' (পুরুষ/১০০ নারী)'],ngi:['জিআই পণ্য',d=>d.gi.length,v=>fmt(v)+'টি'],sec:['মুক্তিযুদ্ধের সেক্টর',d=>d.sec[0],v=>'সেক্টর '+bn(v)]};
const SECCOL=[,'#e8590c','#2f9e44','#1971c2','#ae3ec9','#f08c00','#0ca678','#c2255c','#5c940d','#3b5bdb','#868e96','#e03131'];
const NATT={m:['🐅','ম্যানগ্রোভ বন'],h:['🌊','হাওর, বিল ও হ্রদ'],f:['🌳','বন ও সংরক্ষিত এলাকা'],i:['🏝️','দ্বীপ']};
const secTxt=d=>`সেক্টর ${bn(d.sec[0])}${d.sec.length>1?` (আংশিক ${d.sec.slice(1).map(bn).join(', ')})`:''}`;
const colorOf=(d,i)=>{const h=(DH[d.div]+((i*47)%70)-35+360)%360;return `hsl(${h} ${58+(i*13)%22}% ${62+(i*7)%16}%)`};
const scale=(v,mn,mx)=>{if(v==null)return '#cfd5d2';const t=Math.max(0,Math.min(1,(v-mn)/(mx-mn||1)));return `hsl(150 ${45+t*40}% ${90-t*68}%)`};
const byS=s=>D.find(x=>x.s===s);

async function load(){
  const J=window.BDMAP;if(!J)throw new Error('data missing');D=J.districts;GI=J.gi;LY=J.layers;NAT=J.nat||[];SEC=J.sectors||{};
  D.forEach((d,i)=>{d.col=colorOf(d,i);d.s=slug(d.key);d.P=d.cen?.p22||d.T;d.hhs=d.cen?.hhs||(d.cen?.hh?d.P/d.cen.hh:null)});
  const T=D.reduce((a,d)=>a+d.P,0),U=D.reduce((a,d)=>a+d.up.length,0);
  $('#kp').insertAdjacentHTML('afterbegin',`<div><b>${bn((T/1e7).toFixed(2))} কোটি</b><span>জনসংখ্যা (২০২২)</span></div>`);
  $('#kp').insertAdjacentHTML('beforeend',`<div><b>${fmt(U)}</b><span>উপজেলা ও থানা</span></div>`);
  $('#divs').innerHTML=['সব',...DIVS].map(v=>`<button class="chip" data-v="${v}" aria-pressed="${v==='সব'}">${v}</button>`).join('');
  const opts=[...D].sort((a,b)=>a.bn.localeCompare(b.bn,'bn')).map(d=>`<option value="${d.s}">${esc(d.bn)}</option>`).join('');
  $('#ca').innerHTML=opts;$('#cb').innerHTML=opts;
  $('#gilist').innerHTML=GI.map(g=>`<div class="gi"><b>${bn(g[0])}</b>${esc(g[1])}<br>${g[2][0]==='*'?'<small style="color:var(--mute)">সারা দেশ</small>':g[2].map(k=>{const d=D.find(x=>x.key===k);return `<button data-k="${d.s}">${esc(d.bn)}</button>`}).join('')}</div>`).join('');
  $('#seclist').innerHTML=Object.entries(SEC).map(([k,v])=>`<div class="sec"><h3><b style="background:${SECCOL[k]}">${bn(k)}</b> সেক্টর ${bn(k)}</h3><p>${esc(v[0])}</p><p><small>অধিনায়ক:</small> ${esc(v[1].join('; '))}${v[2]?`<br><small>সদর দপ্তর:</small> ${esc(v[2])}`:''}</p><div>${D.filter(d=>d.sec.includes(+k)).sort((a,b)=>a.bn.localeCompare(b.bn,'bn')).map(d=>`<button data-k="${d.s}"${d.sec[0]==+k?'':' class="part"'}>${esc(d.bn)}</button>`).join('')}</div></div>`).join('');
  drawMap();drawList();route();
}
function layerSvg(w,noNat){return (lyRoad?`<path class="road" d="${LY.prim}" stroke-width="${w*.45}" opacity=".55"/><path class="road" d="${LY.trunk}" stroke-width="${w*.8}"/><path class="road" d="${LY.mot}" stroke-width="${w*1.3}" stroke="#a61e4d"/>`:'')+(lyRail?`<path class="rail" d="${LY.rail}" stroke-width="${w*.9}"/>`:'')+(lyNat?`<path class="lake" d="${LY.lake}" stroke-width="${w*.4}"/><path class="riv" d="${LY.riv}" stroke-width="${w*2}"/>`+LY.rlab.map(r=>`<text class="rlab" x="${r[1]}" y="${r[2]}" font-size="${w*8}" stroke-width="${w*2}">${esc(r[0])}</text>`).join('')+(noNat?'':natSvg(w)):'')}
const natSvg=w=>NAT.map((n,i)=>`<g class="nat" data-n="${i}" tabindex="0" role="button" aria-label="${esc(n[0])}"><circle cx="${n[2]}" cy="${n[3]}" r="${w*6.5}" stroke-width="${w*.6}"/><text x="${n[2]}" y="${n[3]}" font-size="${w*8}">${NATT[n[1]][0]}</text><title>${esc(n[0])}</title></g>`).join('');
function natShow(i){const n=NAT[i],d=D.find(x=>x.key===n[4]),b=$('#natpop');b.innerHTML=`<button class="x" aria-label="বন্ধ করুন">✕</button><b>${NATT[n[1]][0]} ${esc(n[0])}</b><small>${NATT[n[1]][1]} · ${esc(d.bn)} জেলা</small><p>${esc(n[5])}</p><a href="#d-${d.s}">${esc(d.bn)} জেলার পাতা →</a>`;b.hidden=false}
document.addEventListener('click',e=>{const g=e.target.closest('.nat');if(g){e.stopPropagation();natShow(+g.dataset.n);return}if(e.target.closest('#natpop .x')||(e.target.closest('#natpop a')))$('#natpop').hidden=true},true);
document.addEventListener('keydown',e=>{const g=e.target.closest&&e.target.closest('.nat');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();natShow(+g.dataset.n)}if(e.key==='Escape')$('#natpop').hidden=true},true);
function drawMap(){
  const s=$('#map');let maxY=0;D.forEach(d=>{maxY=Math.max(maxY,d.bbox[1]+d.bbox[3])});s.setAttribute('viewBox',`-8 -8 1016 ${Math.ceil(maxY)+16}`);
  let fill=d=>d.col,leg='';
  if(ind==='sec'){fill=d=>SECCOL[d.sec[0]];leg='<span>মুক্তিযুদ্ধের সেক্টর (জেলাভিত্তিক, আনুমানিক):</span>'+[1,2,3,4,5,6,7,8,9,11].map(k=>`<span class="sk"><b style="background:${SECCOL[k]}"></b>${bn(k)}</span>`).join('')}
  else if(ind){const g=IND[ind][1],v=D.map(g).filter(x=>x!=null),mn=Math.min(...v),mx=Math.max(...v);fill=d=>scale(g(d),mn,mx);
    leg=`<span>${IND[ind][0]}: ${IND[ind][2](mn)}</span><i></i><span>${IND[ind][2](mx)}</span>`}
  if(lyRoad)leg+=`<span><s></s> মহাসড়ক</span>`;if(lyRail)leg+=`<span><u></u> রেলপথ</span>`;if(lyNat)leg+=`<span><q></q> প্রধান নদী</span>`+Object.values(NATT).map(t=>`<span>${t[0]} ${t[1]}</span>`).join('');
  s.innerHTML=D.map(d=>`<path class="dist" tabindex="0" role="button" aria-label="${esc(d.bn)}" data-k="${d.s}" d="${d.d}" fill="${fill(d)}"/>`).join('')+layerSvg(1.4,true)+
   D.map(d=>`${lyNat?'':`<text class="sym" x="${d.cx}" y="${d.cy-7}">${d.icon}</text>`}<text class="lbl" x="${d.cx}" y="${d.cy+(lyNat?0:9)}">${esc(d.bn)}</text>`).join('')+(lyNat?natSvg(1.4):'');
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
    if(ind==='sec'){items.sort((a,b)=>a.sec[0]-b.sec[0]||a.bn.localeCompare(b.bn,'bn'));
      html=`<h3>মুক্তিযুদ্ধের সেক্টর অনুযায়ী জেলা</h3>`+items.map(d=>`<button class="row" data-k="${d.s}"><span class="sw" style="background:${SECCOL[d.sec[0]]}">${d.icon}</span><span>${esc(d.bn)}<small>${esc(SEC[d.sec[0]][2]?'সদর দপ্তর: '+SEC[d.sec[0]][2]:SEC[d.sec[0]][1][0])}</small></span><em>${secTxt(d)}</em></button>`).join('');
    } else if(ind){const g=IND[ind][1],mx=Math.max(...D.map(g).filter(x=>x!=null));items.sort((a,b)=>(g(b)??-1)-(g(a)??-1));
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
document.addEventListener('click',e=>{const a=e.target.closest('a[data-sec]');if(!a)return;e.preventDefault();history.pushState(null,'',location.pathname);route();setTimeout(()=>$('#secb').scrollIntoView({behavior:'smooth'}),50)});
$('#lyNat').addEventListener('change',e=>{lyNat=e.target.checked;drawMap()});
$('#seclist').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)go(b.dataset.k)});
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
    <div class="tools"><label class="chk"><input type="checkbox" id="dRoad" ${lyRoad?'checked':''}>মহাসড়ক</label><label class="chk"><input type="checkbox" id="dRail" ${lyRail?'checked':''}>রেলপথ</label><label class="chk"><input type="checkbox" id="dNat" ${lyNat?'checked':''}>নদী-হাওর-বন</label></div></div>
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
   ${(()=>{const ns=NAT.map((n,i)=>[n,i]).filter(([n])=>n[4]===d.key);return ns.length?`<div class="card"><h3>🌿 প্রকৃতি ও সংরক্ষিত এলাকা</h3><ul class="natl">${ns.map(([n,i])=>`<li><button data-n="${i}" class="lk nat">${NATT[n[1]][0]} ${esc(n[0])}</button> — ${esc(n[5])}</li>`).join('')}</ul></div>`:''})()}
   <div class="card"><h3>🎖️ মুক্তিযুদ্ধ ১৯৭১</h3><p style="margin:0 0 6px"><b>${secTxt(d)}</b>-এর আওতায় ছিল।</p><ul>${d.sec.map(k=>`<li><b>সেক্টর ${bn(k)}:</b> ${esc(SEC[k][1].join('; '))}${SEC[k][2]?` · সদর দপ্তর ${esc(SEC[k][2])}`:''}</li>`).join('')}</ul><p class="note">১৯৭১ সালের সেক্টর তখনকার জেলা ও সীমান্ত ধরে ভাগ করা হয়েছিল; এখনকার জেলার সাথে মিল আনুমানিক। <a class="lk" href="#secb" data-sec>১১টি সেক্টরের তালিকা</a></p></div>
   <div class="card wide"><h3>🎓 বিশ্ববিদ্যালয়</h3>${uv}</div>
  </div>
  <h3 class="h3b">উপজেলা ও থানাভিত্তিক তথ্য</h3>
  <p class="note">উপজেলার নামে বা মানচিত্রে উপজেলায় ক্লিক করলে সেই উপজেলার আলাদা মানচিত্র ও ইউনিয়নের তালিকা খুলবে। কলামের নামে ক্লিক করে সাজান। জনসংখ্যা ও খানা BBS জনশুমারি ২০২২-এর জেলা প্রতিবেদনের সারণি C01 থেকে; ≈ চিহ্ন থাকলে সংখ্যাটি আনুমানিক (HDX সারণি)।</p>${d.newUp?.length?`<div class="card" style="margin:10px 0"><h3>🆕 নতুন বা আলাদা উপজেলা ও থানা</h3><p style="margin:0 0 6px">এগুলো জনশুমারি ২০২২-এ আলাদা একক, কিন্তু মানচিত্রের সীমানা (২০২০) অনুযায়ী পাশের পুরনো উপজেলা বা থানার ভেতরে পড়েছে। তাই ওপরের টেবিলে সেই পুরনো এককের জনসংখ্যা থেকে এদের অংশ বাদ গেছে।</p><div class="tags">${d.newUp.map(n=>`<span>${esc(n[0])}: ${fmt(n[1])} জন</span>`).join('')}</div></div>`:''}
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
  $('#dNat').addEventListener('change',e=>{lyNat=e.target.checked;$('#lyNat').checked=lyNat;dl();drawMap()});
  svg.addEventListener('click',e=>{const p=e.target.closest('.up');if(p)location.hash='u-'+d.s+'-'+slug(p.dataset.u)});
  table();pcTable('');
  $('#pcf').addEventListener('input',e=>pcTable(e.target.value));
  if(pendingU?.startsWith('pc:')){$('#pcf').value=pendingU.slice(3);pcTable(pendingU.slice(3));$('#pcf').scrollIntoView({block:'center'});pendingU=null}
  else if(pendingU){mark(pendingU,true);pendingU=null}
}
function pcTable(f){const fl=f.trim().toLowerCase().replace(/[০-৯]/g,c=>BD.indexOf(c));
  const rows=cur.pc.filter(p=>!fl||p.some(v=>v.toLowerCase().includes(fl)));
  $('#pct').innerHTML=`<thead><tr><th>থানা/উপজেলা</th><th>পোস্ট অফিস</th><th class="n">পোস্ট কোড</th></tr></thead><tbody>${rows.map(p=>`<tr><td>${esc(p[0])}</td><td>${esc(p[1])}</td><td class="n"><b>${esc(p[2])}</b></td></tr>`).join('')||'<tr><td colspan="3">কিছু পাওয়া যায়নি।</td></tr>'}</tbody>`}
function table(){
  const d=cur,cols=[['bn','নাম'],['type','ধরন'],['T','জনসংখ্যা',1],['hh','খানা',1],['M','পুরুষ',1],['F','নারী',1],['area','আয়তন (বর্গকিমি)',1],['den','ঘনত্ব/বর্গকিমি',1],['kidp','শিশু (০–১৪)',1],['hc','স্বাস্থ্য কমপ্লেক্স',1]];
  const rows=d.up.map(u=>({...u,type:u.metro?'মেট্রো থানা':'উপজেলা',den:u.T/u.area,kidp:u.kid/u.T,hc:u.metro?null:1,hh:u.hh||null}));
  rows.sort((a,b)=>{const A=a[sortK],B=b[sortK];return (typeof A==='string'?A.localeCompare(B,'bn'):(A??-1)-(B??-1))*sortD});
  $('#ut').innerHTML=`<thead><tr>${cols.map(c=>`<th class="${c[2]?'n':''}" data-k="${c[0]}">${c[1]}${sortK===c[0]?(sortD>0?' ▲':' ▼'):''}</th>`).join('')}</tr></thead><tbody>${rows.map(u=>`<tr data-u="${esc(u.en)}"><td><a class="ulink" href="#u-${d.s}-${slug(u.en)}"><b>${esc(u.bn)}</b></a> <small style="color:var(--mute)">${esc(u.en)}</small></td><td>${u.metro?'<span class="pill">মেট্রো থানা</span>':'উপজেলা'}</td><td class="n">${u.o?'':'≈'}${fmt(u.T)}</td><td class="n">${fmt(u.hh)}</td><td class="n">${fmt(u.M)}</td><td class="n">${fmt(u.F)}</td><td class="n">${fmt(u.area)}</td><td class="n">${fmt(u.den)}</td><td class="n">${pct(u.kid,u.T)}</td><td class="n">${u.metro?'—':'১'}</td></tr>`).join('')}<tr><td><b>মানচিত্রের এককগুলোর যোগফল</b></td><td></td><td class="n"><b>${fmt(d.T)}</b></td><td class="n">${fmt(d.up.reduce((a,u)=>a+(u.hh||0),0))}</td><td class="n">${fmt(d.M)}</td><td class="n">${fmt(d.F)}</td><td class="n">${fmt(d.area)}</td><td class="n">${fmt(d.T/d.area)}</td><td class="n">${pct(d.kid,d.T)}</td><td class="n">${fmt(d.nUpz)}</td></tr></tbody>`;
  $('#ut thead').addEventListener('click',e=>{const th=e.target.closest('th');if(!th)return;const k=th.dataset.k;sortD=sortK===k?-sortD:(k==='bn'||k==='type'?1:-1);sortK=k;table()});
  $('#ut tbody').addEventListener('click',e=>{if(e.target.closest('a'))return;const tr=e.target.closest('tr[data-u]');if(tr)mark(tr.dataset.u,false)});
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

// ---------- কুইজ: মানচিত্রে জেলা খুঁজে বের করো ----------
const QM={find:'📍 জেলা খোঁজো',name:'🗺️ কোন জেলা?',fame:'⭐ কিসের জন্য বিখ্যাত?'};
let qMode='find',qDiv=null,Q=null,qTimer=null;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const bestKey=()=>'bdmQuizBest:'+qMode+':'+(qDiv||'all');
const getBest=()=>{try{return JSON.parse(localStorage.getItem(bestKey())||'null')}catch{return null}};
const setBest=v=>{try{localStorage.setItem(bestKey(),JSON.stringify(v))}catch{}};
function qSetup(){
  $('#qsetup').hidden=false;$('#qplay').hidden=true;$('#qend').hidden=true;
  $('#qdivs').innerHTML=['সারা দেশ',...DIVS].map(v=>`<button class="chip" data-v="${v}" aria-pressed="${(qDiv||'সারা দেশ')===v}">${v}${v==='সারা দেশ'?'':' বিভাগ'}</button>`).join('');
  $$('#qmodes .qm').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===qMode));
  const b=getBest();$('#qbest').textContent=b?`এই ধরনে তোমার সেরা স্কোর: ১০-এ ${bn(b.s)} (${bn(b.t)} সেকেন্ডে)`:'';
}
function viewBoxFor(list){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;list.forEach(d=>{const[x,y,w,h]=d.bbox;x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x+w);y1=Math.max(y1,y+h)});const p=Math.max(x1-x0,y1-y0)*.04;return `${x0-p} ${y0-p} ${x1-x0+2*p} ${y1-y0+2*p}`}
function makeQs(){
  const pool=D.filter(d=>!qDiv||d.div===qDiv);const qs=[];
  if(qMode==='fame'){
    const items=[];pool.forEach(d=>{items.push({d,t:`কোন জেলা <b>“${esc(d.tag)}”</b>-এর জন্য বিখ্যাত?`});
      d.gi.forEach(n=>{const g=GI.find(x=>x[0]===n);if(g&&g[2].length===1)items.push({d,t:`<b>“${esc(g[1])}”</b> কোন জেলার জিআই পণ্য?`})});
      d.places.slice(0,2).forEach(pl=>items.push({d,t:`দর্শনীয় স্থান <b>“${esc(pl)}”</b> কোন জেলায়?`}))});
    const used=new Set();for(const it of shuffle(items)){if(used.has(it.d.key))continue;used.add(it.d.key);qs.push(it);if(qs.length===10)break}
  } else shuffle(pool).slice(0,10).forEach(d=>qs.push({d}));
  qs.forEach(q=>{if(qMode!=='find'){const near=shuffle(D.filter(x=>x!==q.d&&x.div===q.d.div)),far=shuffle(D.filter(x=>x!==q.d&&x.div!==q.d.div));q.opts=shuffle([q.d,...[...near,...far].slice(0,3)])}});
  return qs;
}
function qStart(){
  const qs=makeQs();Q={qs,i:0,score:0,wrong:[],t0:Date.now(),answered:false,pool:D.filter(d=>!qDiv||d.div===qDiv)};
  $('#qsetup').hidden=true;$('#qend').hidden=true;$('#qplay').hidden=false;
  const s=$('#qmap');s.setAttribute('viewBox',viewBoxFor(Q.pool));
  s.innerHTML=D.map(d=>`<path class="qd${(!qDiv||d.div===qDiv)?'':' off'}" data-k="${d.s}" d="${d.d}"/>`).join('')+'<g id="qlbl"></g>';
  clearInterval(qTimer);qTimer=setInterval(()=>{$('#qtime').textContent='⏱ '+bn(Math.round((Date.now()-Q.t0)/1000))+' সে.'},1000);
  qShow();
}
function qShow(){
  const q=Q.qs[Q.i];Q.answered=false;
  $('#qnum').textContent=`প্রশ্ন ${bn(Q.i+1)}/${bn(Q.qs.length)}`;$('#qscore').textContent=`✅ ${bn(Q.score)}`;$('#qprog').style.width=(Q.i/Q.qs.length*100)+'%';
  $$('#qmap .qd').forEach(p=>p.setAttribute('class','qd'+((!qDiv||byS(p.dataset.k).div===qDiv)?'':' off')));$('#qlbl').innerHTML='';
  $('#qfb').innerHTML='';$('#qnext').hidden=true;$('#qopts').innerHTML='';
  if(qMode==='find'){$('#qask').innerHTML=`মানচিত্রে এই জেলাটি খুঁজে ক্লিক করো:<big>${esc(q.d.bn)}</big>`}
  else{
    if(qMode==='name'){$(`#qmap .qd[data-k="${q.d.s}"]`).classList.add('tg');$('#qask').innerHTML='মানচিত্রে <b style="color:#f08c00">কমলা রঙের</b> জেলাটির নাম কী?'}
    else $('#qask').innerHTML=q.t;
    $('#qopts').innerHTML=q.opts.map(o=>`<button class="qopt" data-k="${o.s}">${esc(o.bn)}</button>`).join('');
  }
}
function qLabel(d){$('#qlbl').insertAdjacentHTML('beforeend',`<text class="qlb" x="${d.cx}" y="${d.cy}">${esc(d.bn)}</text>`)}
function qAnswer(k){
  if(Q.answered)return;Q.answered=true;const q=Q.qs[Q.i],ok=k===q.d.s,pick=byS(k);
  const tp=$(`#qmap .qd[data-k="${q.d.s}"]`);tp.classList.remove('tg');tp.classList.add('ok');if(!ok)tp.classList.add('show');qLabel(q.d);
  if(!ok&&pick){$(`#qmap .qd[data-k="${k}"]`).classList.add('bad');qLabel(pick)}
  $$('#qopts .qopt').forEach(b=>{b.disabled=true;if(b.dataset.k===q.d.s)b.classList.add('ok');else if(b.dataset.k===k)b.classList.add('bad')});
  if(ok)Q.score++;else Q.wrong.push({q,pick});
  $('#qscore').textContent=`✅ ${bn(Q.score)}`;
  $('#qfb').innerHTML=ok?`<b class="y">ঠিক হয়েছে! 🎉</b> ${q.d.icon} ${esc(q.d.bn)}: ${esc(q.d.tag)}`:`<b class="n">হয়নি।</b> সঠিক উত্তর <b>${esc(q.d.bn)}</b> (${esc(q.d.div)} বিভাগ)। ${q.d.icon} ${esc(q.d.tag)}`;
  $('#qnext').hidden=false;$('#qnext').textContent=Q.i===Q.qs.length-1?'ফল দেখো →':'পরের প্রশ্ন →';$('#qnext').focus({preventScroll:true});
}
function qEnd(){
  clearInterval(qTimer);const t=Math.round((Date.now()-Q.t0)/1000),s=Q.score,n=Q.qs.length;
  const b=getBest(),nb=!b||s>b.s||(s===b.s&&t<b.t);if(nb)setBest({s,t});
  const msg=s===n?['🏆','অসাধারণ! সব উত্তর ঠিক!']:s>=8?['🌟','দারুণ! তুমি বাংলাদেশ ভালো চেনো।']:s>=5?['👍','ভালো হয়েছে! আরেকবার চেষ্টা করলে আরও ভালো হবে।']:['📚','চর্চা চালিয়ে যাও, প্রতিবার শিখবে নতুন কিছু।'];
  $('#qplay').hidden=true;$('#qend').hidden=false;
  $('#qend').innerHTML=`<div class="qendc"><div class="big">${msg[0]}</div><h3>১০-এ ${bn(s)} পেয়েছ</h3><p>${msg[1]} সময় লেগেছে ${bn(t)} সেকেন্ড।${nb&&s>0?' <b>নতুন সেরা স্কোর!</b>':''}</p>
   <div class="tools" style="justify-content:center"><button class="go" id="qagain">আবার খেলো ↻</button><button class="chip" id="qchange">অন্য ধরন বেছে নাও</button></div>
   ${Q.wrong.length?`<div class="qrev"><h3 style="font-size:20px">যেগুলো ভুল হয়েছে, আরেকবার দেখে নাও</h3><ul>${Q.wrong.map(w=>`<li><a href="#d-${w.q.d.s}">${w.q.d.icon} ${esc(w.q.d.bn)}</a>${w.pick?` (তুমি বেছেছিলে ${esc(w.pick.bn)})`:''}: ${esc(w.q.d.tag)}</li>`).join('')}</ul></div>`:''}</div>`;
}
$('#toQuiz').addEventListener('click',()=>{location.hash='quiz'});
$('#qmodes').addEventListener('click',e=>{const b=e.target.closest('.qm');if(!b)return;qMode=b.dataset.m;qSetup()});
$('#qdivs').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;qDiv=b.dataset.v==='সারা দেশ'?null:b.dataset.v;qSetup()});
$('#qstart').addEventListener('click',qStart);
$('#qmap').addEventListener('click',e=>{const p=e.target.closest('.qd');if(!p||qMode!=='find'||!Q||p.classList.contains('off'))return;qAnswer(p.dataset.k)});
$('#qopts').addEventListener('click',e=>{const b=e.target.closest('.qopt');if(b)qAnswer(b.dataset.k)});
$('#qnext').addEventListener('click',()=>{if(Q.i<Q.qs.length-1){Q.i++;qShow()}else qEnd()});
$('#qquit').addEventListener('click',()=>{clearInterval(qTimer);qSetup()});
$('#qend').addEventListener('click',e=>{if(e.target.id==='qagain')qStart();if(e.target.id==='qchange')qSetup()});

// ---------- উপজেলা/থানার নিজস্ব পাতা ----------
const uLoad=ds=>new Promise((ok,no)=>{if(window.BDMAP_U?.[ds])return ok(BDMAP_U[ds]);const sc=document.createElement('script');sc.src='assets/bangladesh-map-u-'+ds+'.js';sc.onload=()=>window.BDMAP_U?.[ds]?ok(BDMAP_U[ds]):no();sc.onerror=no;document.head.appendChild(sc)});
let uCur=null;
async function upazila(d,u){
  $('#ubody').innerHTML='<p style="padding:20px">উপজেলার মানচিত্র লোড হচ্ছে…</p>';
  let X;try{X=(await uLoad(d.s))[u.en]}catch{$('#ubody').innerHTML='<p style="padding:20px">মানচিত্র লোড করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।</p>';return}
  uCur={d,u,X};
  const tmp=document.createElementNS('http://www.w3.org/2000/svg','svg');tmp.style.cssText='position:absolute;visibility:hidden';tmp.innerHTML=`<path d="${u.d}"/>`;document.body.appendChild(tmp);const bb=tmp.firstChild.getBBox();tmp.remove();
  const pad=Math.max(bb.width,bb.height)*.05,fs=Math.max(bb.width,bb.height)/34;
  const rank=[...d.up].sort((a,b)=>b.T-a.T).findIndex(x=>x===u)+1;
  const pcs=d.pc.filter(q=>{const a=q[0].toLowerCase().replace(/[^a-z]/g,''),b=u.en.toLowerCase().replace(/[^a-z]/g,'');return a&&(a.includes(b)||b.includes(a))});
  const hue=parseInt(d.col.slice(4));
  const uns=X.un.map((n,i)=>`<path class="un" data-i="${i}" d="${n[3]}" fill="hsl(${(hue+i*37)%360} 60% ${72+(i*7)%14}%)" stroke-width="${fs/14}"><title>${esc(n[1])}</title></path>`).join('');
  const T=u.T,old=X.am.slice(13).reduce((a,b)=>a+b,0)+X.af.slice(13).reduce((a,b)=>a+b,0);
  $('#ubody').innerHTML=`
  <div class="dhead"><span class="big" aria-hidden="true">${u.metro?'🏙️':'🏘️'}</span><div><h2>${esc(u.bn)} ${u.metro?'থানা':'উপজেলা'}</h2><p>${esc(d.bn)} জেলা · ${esc(d.div)} বিভাগ · ${esc(u.en)}</p></div></div>
  <div class="grid2">
   <div class="dmap"><svg id="usvg" viewBox="${bb.x-pad} ${bb.y-pad} ${bb.width+2*pad} ${bb.height+2*pad}" role="img" aria-label="${esc(u.bn)}-এর ইউনিয়ন মানচিত্র"><defs><clipPath id="uc"><path d="${u.d}"/></clipPath></defs><path d="${u.d}" fill="#fff" stroke="none"/>${uns}<g clip-path="url(#uc)" id="uly"></g><path d="${u.d}" fill="none" stroke="#14231d" stroke-width="${fs/7}"/><g id="unl"></g></svg>
    <div class="tools"><label class="chk"><input type="checkbox" id="uRoad" ${lyRoad?'checked':''}>মহাসড়ক</label><label class="chk"><input type="checkbox" id="uRail" ${lyRail?'checked':''}>রেলপথ</label><label class="chk"><input type="checkbox" id="uNat" ${lyNat?'checked':''}>নদী-হাওর-বন</label></div>
    <div class="uinfo" id="uinfo">কোনো ইউনিয়নে ক্লিক করলে তার নাম ও ওয়েবসাইট এখানে দেখাবে।</div></div>
   <div>
    <div class="stats">
     <div class="st"><b>${fmt(T)}</b><span>জনসংখ্যা (জনশুমারি ২০২২${u.o?'':', আনুমানিক'})</span></div><div class="st"><b>${fmt(u.hh)}</b><span>খানা (পরিবার)${u.hh?' · গড় '+f1(T/u.hh,2)+' জন':''}</span></div>
     <div class="st"><b>${fmt(u.area)}</b><span>আয়তন, বর্গকিমি (আনুমানিক)</span></div>
     <div class="st"><b>${fmt(T/u.area)}</b><span>প্রতি বর্গকিমিতে জন</span></div>
     <div class="st"><b>${fmt(X.un.length)}</b><span>ইউনিয়ন/পৌরসভা/ওয়ার্ড</span></div>
     <div class="st"><b>${f1(u.M/u.F*100)}</b><span>পুরুষ প্রতি ১০০ নারীতে</span><div class="bar"><i style="width:${(u.M/T*100).toFixed(1)}%"></i></div><span>পুরুষ ${fmt(u.M)} · নারী ${fmt(u.F)}</span></div>
     <div class="st"><b>${pct(u.kid,T)}</b><span>শিশু (০–১৪) · প্রবীণ (৬৫+) ${pct(old,T)}</span></div>
     <div class="st"><b>${bn(rank)}/${bn(d.up.length)}</b><span>জেলায় জনসংখ্যার ক্রম</span></div>
     <div class="st"><b>${u.metro?'—':'১'}</b><span>উপজেলা স্বাস্থ্য কমপ্লেক্স</span></div>
    </div>
    <div class="card" style="margin-top:14px"><h3>🗺️ জমির মৌজা ম্যাপ ও দাগ নম্বর</h3>
     <p style="margin:0">দাগ নম্বরসহ মৌজা ম্যাপ ও খতিয়ান সরকারের ভূমি রেকর্ড ও জরিপ অধিদপ্তরের নিজস্ব তথ্য। এগুলো সরকারি পোর্টালে মৌজা বা জেএল নম্বর দিয়ে খুঁজে দেখা যায়, আর সার্টিফাইড কপি নির্ধারিত ফি দিয়ে সংগ্রহ করতে হয়।</p>
     <div class="tools" style="margin-top:10px"><a class="go lk" href="https://dlrms.land.gov.bd" target="_blank" rel="noopener">মৌজা ম্যাপ ও খতিয়ান (DLRMS) ↗</a>${X.portal?`<a class="chip lk" href="https://${esc(X.portal)}" target="_blank" rel="noopener">উপজেলা তথ্য বাতায়ন ↗</a>`:''}</div>
     <p class="note">জমি কেনাবেচা বা মালিকানা যাচাইয়ে শুধু সরকারি পোর্টাল ও ভূমি অফিসের তথ্যের ওপর নির্ভর করুন।</p></div>
   </div>
  </div>
  <div class="cards">
   <div class="card"><h3>👥 বয়স ও লিঙ্গ পিরামিড</h3>${pyramid({agem:X.am,agef:X.af,T:X.am.reduce((a,b)=>a+b,0)+X.af.reduce((a,b)=>a+b,0)})}<p class="note">বয়সভিত্তিক ভাগ HDX সারণি থেকে, তাই আনুমানিক।</p></div>
   <div class="card"><h3>🏘️ ইউনিয়ন ও পৌরসভা (${fmt(X.un.length)}টি)</h3><div class="ulist">${X.un.map((n,i)=>`<button class="chip" data-i="${i}">${esc(n[1])}</button>`).join('')}</div><p class="note">নামে ক্লিক করলে মানচিত্রে দেখাবে। যেসব ইউনিয়নের বাংলা নাম পাওয়া যায়নি, সেগুলো ইংরেজিতে লেখা।</p></div>
  </div>
  ${X.ou.length?`<h3 class="h3b">🏘️ ইউনিয়ন, পৌরসভা ও ওয়ার্ডভিত্তিক জনসংখ্যা (জনশুমারি ২০২২)</h3><div class="tbox"><table class="stack"><thead><tr><th>নাম</th><th>ধরন</th><th class="n">খানা</th><th class="n">জনসংখ্যা</th><th class="n">পুরুষ</th><th class="n">নারী</th></tr></thead><tbody>${[...X.ou].sort((a,b)=>b[4]-a[4]).map(x=>`<tr><td><b>${esc(x[1])}</b>${x[1]!==x[0]?` <small style="color:var(--mute)">${esc(x[0])}</small>`:''}</td><td>${x[2]==='p'?'পৌরসভা':x[2]==='w'?'ওয়ার্ড':'ইউনিয়ন'}</td><td class="n">${fmt(x[3])}</td><td class="n">${fmt(x[4])}</td><td class="n">${fmt(x[5])}</td><td class="n">${fmt(x[6])}</td></tr>`).join('')}</tbody></table></div><p class="note">উৎস: BBS জনশুমারি ২০২২, জেলা প্রতিবেদনের সারণি C01। মানচিত্রের সীমানা ২০২০ সালের, তাই পরে ভাগ হওয়া ইউনিয়ন মানচিত্রে আলাদা দেখা না-ও যেতে পারে।</p>`:''}
  <h3 class="h3b">📮 এই এলাকার পোস্ট অফিস (${fmt(pcs.length)}টি)</h3>
  <div class="tbox"><table class="stack"><thead><tr><th>থানা/উপজেলা</th><th>পোস্ট অফিস</th><th class="n">পোস্ট কোড</th></tr></thead><tbody>${pcs.map(q=>`<tr><td>${esc(q[0])}</td><td>${esc(q[1])}</td><td class="n"><b>${esc(q[2])}</b></td></tr>`).join('')||'<tr><td colspan="3">এই উপজেলার নামে আলাদা পোস্ট অফিসের তালিকা পাওয়া যায়নি। জেলার পাতায় পুরো তালিকা আছে।</td></tr>'}</tbody></table></div>`;
  const svg=$('#usvg'),gl=$('#unl');
  svg.querySelectorAll('.un').forEach(pth=>{const b=pth.getBBox(),n=X.un[pth.dataset.i],f=Math.min(fs*.75,Math.max(fs*.4,Math.sqrt(b.width*b.height)/6));gl.insertAdjacentHTML('beforeend',`<text class="ulbl" x="${b.x+b.width/2}" y="${b.y+b.height/2}" font-size="${f}" stroke-width="${f/4}">${esc(n[1])}</text>`)});
  const ul=()=>{$('#uly').innerHTML=layerSvg(fs/12)};ul();
  $('#uRoad').addEventListener('change',e=>{lyRoad=e.target.checked;$('#lyRoad').checked=lyRoad;ul();drawMap()});
  $('#uRail').addEventListener('change',e=>{lyRail=e.target.checked;$('#lyRail').checked=lyRail;ul();drawMap()});
  $('#uNat').addEventListener('change',e=>{lyNat=e.target.checked;$('#lyNat').checked=lyNat;ul();drawMap()});
  const pick=i=>{$$('#usvg .un.on,.ulist .chip[aria-pressed=true]').forEach(x=>{x.classList.remove('on');x.removeAttribute('aria-pressed')});$(`#usvg .un[data-i="${i}"]`)?.classList.add('on');$(`.ulist .chip[data-i="${i}"]`)?.setAttribute('aria-pressed','true');const n=X.un[i];
    const op=X.ou.find(x=>x[7]===n[0]);$('#uinfo').innerHTML=`<b>${esc(n[1])}</b> <small>(${esc(n[0])})</small>${op?` · জনসংখ্যা ${fmt(op[4])}, খানা ${fmt(op[3])}`:''}${n[2]?` · <a href="https://${esc(n[2])}" target="_blank" rel="noopener">ইউনিয়ন তথ্য বাতায়ন ↗</a>`:''}`};
  svg.addEventListener('click',e=>{const pth=e.target.closest('.un');if(pth)pick(pth.dataset.i)});
  $('.ulist').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b){pick(b.dataset.i);$('.dmap').scrollIntoView({block:'nearest',behavior:'smooth'})}});
  $('#uback').onclick=()=>{location.hash='d-'+d.s};$('#uback').textContent='← '+d.bn+' জেলায় ফিরুন';
}
function route(){
  const h=location.hash.slice(1),d=h.startsWith('d-')&&byS(h.slice(2)),cm=h.startsWith('cmp-')&&h.split('-'),ca=cm&&byS(cm[1]),cb=cm&&byS(cm[2]);
  const um=h.startsWith('u-')&&h.split('-'),ud=um&&byS(um[1]),uu=ud&&ud.up.find(x=>slug(x.en)===um[2]);
  const view=d?'detail':(uu?'upz':(ca&&cb?'cmp':(h==='quiz'?'quiz':'home')));
  $('#bdmHome').style.display=view==='home'?'':'none';$('#gib').style.display=view==='home'?'':'none';$('#secb').style.display=view==='home'?'':'none';
  $('#detail').style.display=view==='detail'?'block':'none';$('#cmp').style.display=view==='cmp'?'block':'none';$('#quiz').style.display=view==='quiz'?'block':'none';$('#upz').style.display=view==='upz'?'block':'none';if(view!=='quiz')clearInterval(qTimer);
  if(view==='detail'){sortK='T';sortD=-1;detail(d);$('.bdm').scrollIntoView();document.title=d.bn+' জেলা · মানচিত্রে বাংলাদেশ | প্রশ্নপাঠ'}
  else if(view==='cmp'){compare(ca,cb);$('.bdm').scrollIntoView();document.title=ca.bn+' বনাম '+cb.bn+' · মানচিত্রে বাংলাদেশ | প্রশ্নপাঠ'}
  else if(view==='upz'){upazila(ud,uu);$('.bdm').scrollIntoView();document.title=uu.bn+', '+ud.bn+' · মানচিত্রে বাংলাদেশ | প্রশ্নপাঠ'}
  else if(view==='quiz'){qSetup();$('.bdm').scrollIntoView();document.title='মানচিত্রে জেলা খুঁজে বের করো: কুইজ | প্রশ্নপাঠ'}
  else document.title='মানচিত্রে বাংলাদেশ: ৬৪ জেলার তথ্য | প্রশ্নপাঠ';
}
addEventListener('hashchange',route);
load().catch(err=>{$('#list').innerHTML='<p style="padding:20px">তথ্য লোড করা যায়নি। পেজটি আবার খুলে দেখুন।</p>';console.error(err)});
}