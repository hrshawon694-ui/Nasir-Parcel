# SRT -> src/data/cues.ts (raw cues) + src/data/caps.ts (4-5 word caption groups)
import re, json, os, sys
root=os.path.join(os.path.dirname(__file__),'..')
src=sys.argv[1] if len(sys.argv)>1 else os.path.join(root,'public','Cartoon2.srt')
blocks=open(src,encoding='utf-8').read().strip().split('\n\n')
def sec(g): return int(g[0])*3600+int(g[1])*60+int(g[2])+int(g[3])/1000
cues=[]
for b in blocks:
    l=b.split('\n'); m=re.match(r'(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)',l[1])
    g=m.groups(); text=' '.join(l[2:]).replace(' -',' ').lstrip('-').strip()
    cues.append([round(sec(g[:4]),3),round(sec(g[4:]),3),text])
os.makedirs(os.path.join(root,'src','data'),exist_ok=True)
open(os.path.join(root,'src','data','cues.ts'),'w',encoding='utf-8').write('export const CUES:[number,number,string][]='+json.dumps(cues,ensure_ascii=False)+';\n')
toks=[]
for s,e,t in cues:
    ws=[w for w in t.split() if w.strip('-')]
    for j,w in enumerate(ws): toks.append((s+(e-s)*j/len(ws),e,w.lstrip('-')))
groups=[];cur=[]
for tk in toks:
    cur.append(tk)
    end=re.search(r'[।,?!]$',tk[2])
    if (end and len(cur)>=3) or len(cur)>=5: groups.append(cur);cur=[]
if cur: groups.append(cur)
merged=[]
for g in groups:
    if len(g)==1 and merged and len(merged[-1])<6: merged[-1]+=g
    else: merged.append(g)
caps=[]
for i,g in enumerate(merged):
    s=g[0][0]; last=g[-1][1]
    nxt=merged[i+1][0][0] if i+1<len(merged) else last+0.4
    e=nxt if nxt-last<0.6 else last+0.3
    caps.append([round(s,3),round(e,3),' '.join(x[2] for x in g)])
open(os.path.join(root,'src','data','caps.ts'),'w',encoding='utf-8').write('export const CAPS:[number,number,string][]='+json.dumps(caps,ensure_ascii=False)+';\n')
print(len(cues),'cues',len(caps),'captions')
