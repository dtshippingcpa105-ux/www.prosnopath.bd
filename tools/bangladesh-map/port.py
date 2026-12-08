import re,json
src=open('/home/claude/bdmap/index.html').read()
css='\n'.join(re.findall(r'<style>(.*?)</style>',src,re.S))
css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
css=css.replace(':root{color-scheme:light dark;',':root{').replace(':root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}','')
# light-dark(a,b) -> a (site is light only)
css=re.sub(r'light-dark\(([^,()]+),([^()]+)\)',r'\1',css)
css=css.replace('.wrap','.bw')
def prefix_sel(sel):
    out=[]
    for s in sel.split(','):
        s=s.strip()
        if not s: continue
        if s==':root': out.append('.bdm')
        elif s=='body': out.append('.bdm')
        elif s=='*': out.append('.bdm *')
        elif s.startswith('*,'): out.append('.bdm '+s)
        elif s in('header',): out.append('.bdm .bdm-hero')
        elif s.startswith('header '): out.append('.bdm .bdm-hero'+s[6:])
        elif s=='footer': out.append('.bdm .bdm-src')
        elif s.startswith('footer '): out.append('.bdm .bdm-src'+s[6:])
        elif s=='html': continue
        else: out.append('.bdm '+s)
    return ','.join(out)
def process(block):
    res='';i=0
    while i<len(block):
        j=block.find('{',i)
        if j<0: break
        sel=block[i:j].strip()
        if sel.startswith('@media'):
            depth=1;k=j+1
            while depth:
                if block[k]=='{':depth+=1
                elif block[k]=='}':depth-=1
                k+=1
            inner=block[j+1:k-1]
            if 'prefers-reduced-motion' in sel: res+=sel+'{'+inner+'}\n'
            else: res+=sel+'{'+process(inner)+'}\n'
            i=k;continue
        k=block.find('}',j)
        body=block[j+1:k]
        ps=prefix_sel(sel)
        if ps: res+=ps+'{'+body+'}\n'
        i=k+1
    return res
out=process(css)
out='/* মানচিত্রে বাংলাদেশ: শুধু .bdm-এর ভেতরে প্রযোজ্য */\n'+out
open('/home/claude/www.prosnopath.bd/assets/bangladesh-map.css','w').write(out)
# JS
js=re.findall(r'<script>\n\{(.*?)\n\}\n</script>',src,re.S)[0]
js='{'+js+'\n}'
a="""async function load(){
  const r=await fetch('data.json');const rd=r.body.getReader();let got=0,ch=[];
  for(;;){const {done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;$('#prog').textContent=fmt(got/1024)+' KB'}
  const all=new Uint8Array(got);let o=0;for(const c of ch){all.set(c,o);o+=c.length}
  const J=JSON.parse(new TextDecoder().decode(all));"""
assert a in js
js=js.replace(a,"""async function load(){
  const J=window.BDMAP;if(!J)throw new Error('data missing');""")
js=js.replace("document.title='বাংলাদেশের জেলা মানচিত্র'","document.title='মানচিত্রে বাংলাদেশ: ৬৪ জেলার তথ্য | প্রশ্নপাঠ'")
js=js.replace("+' জেলা · বাংলাদেশ মানচিত্র'","+' জেলা · মানচিত্রে বাংলাদেশ | প্রশ্নপাঠ'").replace("+' · বাংলাদেশ মানচিত্র'","+' · মানচিত্রে বাংলাদেশ | প্রশ্নপাঠ'")
js=js.replace("$('#home').style.display","$('#bdmHome').style.display")
js=js.replace("scrollTo(0,0)","$('.bdm').scrollIntoView()")
js='// মানচিত্রে বাংলাদেশ: ৬৪ জেলার ইন্টারঅ্যাকটিভ মানচিত্র ও তথ্য। তথ্য আসে assets/bangladesh-map-data.js (window.BDMAP) থেকে।\n'+js
open('/home/claude/www.prosnopath.bd/assets/bangladesh-map.js','w').write(js)
# data
d=open('/home/claude/bdmap/data.json').read()
open('/home/claude/www.prosnopath.bd/assets/bangladesh-map-data.js','w').write('// মানচিত্রে বাংলাদেশ-এর তথ্য (উৎস পাতার নিচে)। data/ বিল্ড স্ক্রিপ্ট থেকে তৈরি।\nwindow.BDMAP='+d+';\n')
# body
body=re.search(r'<body>(.*?)<script>\n\{',src,re.S).group(1)
body=re.sub(r'<style>.*?</style>\n?','',body,flags=re.S)
body=body.replace('<header class="band">','<section class="band bdm-hero">').replace('</div></header>','</div></section>',1)
body=body.replace('<footer class="band">','<section class="band bdm-src">').replace('</div></footer>','</div></section>')
body=body.replace('<main class="band" id="home">','<section class="band" id="bdmHome">').replace('</div></main>','</div></section>')
body=body.replace('class="wrap"','class="bw"')
body=body.replace('<h1><span class="dot"></span>বাংলাদেশ: ৬৪ জেলার মানচিত্র</h1>','<h1><span class="dot"></span>মানচিত্রে বাংলাদেশ</h1>')
body=body.replace('<p>যেকোনো জেলায় ক্লিক করুন: নিজস্ব মানচিত্র,','<p>৬৪ জেলার পূর্ণাঙ্গ তথ্যভান্ডার। যেকোনো জেলায় ক্লিক করুন: নিজস্ব মানচিত্র,')
body=body.replace('<p style="padding:20px">মানচিত্রের তথ্য লোড হচ্ছে… <span id="prog"></span></p>','<p style="padding:20px">মানচিত্রের তথ্য লোড হচ্ছে…</p>')
open('body.html','w').write(body)
print(len(out),len(js),len(body))
