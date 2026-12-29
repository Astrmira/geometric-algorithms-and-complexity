"""Exact C4 seven-site Farkas audit at G=1011/500. Usage: python3 CHECKER REPOSITORY [EVIDENCE_DIR]."""
from pathlib import Path
from fractions import Fraction as F
import hashlib, json, math, sys, zlib, base64
from collections import Counter
if not __debug__: raise RuntimeError("Enable assertions.")
if not 2<=len(sys.argv)<=3: raise SystemExit(__doc__)
root=Path(sys.argv[1]).resolve()
evidence=Path(sys.argv[2]).resolve() if len(sys.argv)==3 else Path(__file__).resolve().parent
study=root/"experiments"/"geometry_20261224"
digest={"base-certificates":"73008d665bf1d8ef747cf0b7d32bd5da844f10bbbd390ec5f0b099a4429bec0b","nonlinear-2":"8b7c0266090b935195e2330eece7dc03b5e93d9ef13e08f54d20ecb669f0632f","nonlinear-29a":"eda9aa182a1145c988143b6d52dcbafb7f770474a3d19a0c0e152fbfcfd237af","nonlinear-29b":"892bf2822b48b1c619905f7e53487a1a18eaf72e4e35d0ac2663654c2e068254","replay-atlas":"7d30a8fb4a538d5728398b5c5a9a60df48c763423b69f64f1e3b5412d99d766d","plan":"ae8b4993af8ebf7a483b034fc751d26e340f142626d3939c967102e76287d160","script":"b269328458ac2cce0fbd997da63ffc416c68b464963c6930f3adce4aef93569c"}
groups=("base-certificates","nonlinear-2","nonlinear-29a","nonlinear-29b")
def basepath(name):
 return study/"verify_seven.py" if name=="script" else study/"certificates"/(name+".json")
def rd(name):
 s=basepath(name).read_text(encoding="utf-8-sig")
 assert hashlib.sha256(s.encode()).hexdigest()==digest[name], "unexpected dependency: "+name
 return s
for n in digest:rd(n)
src=rd("script").split("def rankproof(atlas):")[0]
assert src.count("G0 = F(101, 50)")==1
src=src.replace("G0 = F(101, 50)","G0 = F(1011, 500)")
ns={"__file__":str(basepath("script")),"__name__":"c4_pinned_geometry_atlas"}
exec(compile(src,str(basepath("script")),"exec"),ns)
for n in ("G0","atlas","charts","form","times","one0","inds"):globals()[n]=ns[n]
G=G0
assert (G-1)**2 < F(9,16)*G
assert 1/(1+F(12,29)*(1-1/(G-1)))>F(199,200)**2
def walk(lst,arcs,t,path):
 global nterm
 if t[0]=='L':
  assert path not in used;used.add(path);den,W=overlay["bank"][path];target=[0]*67
  assert int(den)>0
  for ii,ww in W:
   assert 0<=ii<len(lst) and int(ww)>0
   for j,v in enumerate(lst[ii]):target[j]+=int(ww)*v
  assert target[65]>=int(den) and min(target)>=0
  nterm+=len(W);return
 typ,i,w,old,children=t;assert typ=="B" and len(children)==5 and 0<=i<len(arcs);w=F(w);d=F(overlay["branches"][path]);assert 0<d<F(1,2) and w>1 and path not in seen;seen.add(path)
 y=F(355,113)*d;assert y<F(157,100);upper=sum((-1)**k*y**(2*k+1)/math.factorial(2*k+1) for k in range(9))
 assert upper**2 < F(199,200)**2*G/w*((w-1)/(G-1))**2
 u,v,z=arcs[i];sa=u+times(v,-w)
 walk(lst+[form(sa)],arcs,children[0],path+'0')
 for j,child in zip(range(-2,2),children[1:]):walk(lst+[form(times(sa)),form(times(z),times(one0,2*(j+d))),form(z,times(one0,-2*(j+1-d)))],arcs,child,path+str(j+3))
recovered=set(); total=Counter()
for group in groups:
 obj=json.loads((evidence/("c4-seven-global-"+group+".json")).read_text())
 assert obj["format"]=="c4-seven-farkas-zlib-b64-v1" and obj["G"]=="1011/500" and obj["group"]==group
 overlay=json.loads(zlib.decompress(base64.b64decode(obj["packed"],validate=True)))
 certs=json.loads(rd(group))
 if group!="base-certificates":certs=[json.loads(zlib.decompress(base64.b64decode(s,validate=True))) for s in certs]
 used=set();seen=set();nterm=0;colorcount=0
 for c in certs:
  j=int(c["k"].split("-")[0]);assert c["G"]==[[a] for a in inds]
  assert any(all(d[k]==c[k] for k in ("s","e","bound","G")) for d in atlas[j]["sw"])
  key=(j,tuple(c["s"]),c["e"],c["bound"]);assert key not in recovered;recovered.add(key)
  cases=list(charts(c["s"][0]+(c["s"][1]<<20),c["e"],c["bound"]))
  assert len(cases)==len(c["cases"])
  for (mix,lst,arcs),item in zip(cases,c["cases"]):
   assert mix==tuple(item["mask"]);colorcount+=1
   walk(lst,arcs,item.get("tree",["L",item.get("cert")]),c["k"]+str(mix)+"/")
 assert used==set(overlay["bank"]) and seen==set(overlay["branches"])
 rr=dict(cases=len(certs),colorings=colorcount,leaves=len(used),splits=len(seen),terms=nterm)
 total.update(rr);print(group,rr,flush=True)
direct={x[0] for x in recovered}
assert all(sum(t[0]==j for t in recovered)==len(atlas[j]["sw"]) for j in direct)
rest=set(range(31))-direct-{atlas[j]["mirror"] for j in direct}
assert rest=={21,30} and all(atlas[j]["canon"]=="35619836" for j in rest)
assert dict(total)==dict(cases=54,colorings=78,leaves=370,splits=73,terms=8184)
print("Farkas totals:",dict(total),"direct:",len(direct),"remaining:",sorted(rest))
print("For remaining two mirrored types run c4-seven-orbit-replay.js and c4-seven-orbit-audit.js (G=517/250).")
