from itertools import combinations as C,product,permutations
from collections import Counter,defaultdict
import json,hashlib
A=tuple(range(8));B=tuple(range(8,15));a=15
# a tight neighbors 0, 11..14, non-tight 1..6, 8,9,10, missing 7.
trueA={0:1,**{i:0 for i in range(1,7)},**{i:0 for i in range(8,11)},**{i:1 for i in range(11,15)}}
def c(v):return v>=8
def compatible(e,s):
 if a in e:
  v=e[0];return v in trueA and trueA[v]==s
 return (c(e[0])==c(e[1]))==bool(s)
class Stop(Exception):pass
def pair(x,y):return tuple(sorted((x,y)))
def close(F,FA):
 S={pair(v,a):s for v,s in trueA.items()};Q=set();L=defaultdict(set);todo=[]
 def put(e,s):
  e=tuple(sorted(e))
  if not compatible(e,s) or (e in S and S[e]!=s):raise Stop('status')
  S[e]=s
 def addQ(q,e):
  q=tuple(sorted(q));e=tuple(sorted(e))
  if len(set(q))!=4:raise Stop('nonsimple')
  H={e}if q in FA else {e,tuple(v for v in q if v not in e)}
  if q in FA and e!=FA[q]:raise Stop('badstatus')
  Q.add(q)
  for f in C(q,2):put(f,int(f in H))
  for f in H:
   k=len(L[f]);L[f].update(v for v in q if v not in f)
   if len(L[f])>3:raise Stop('link>3')
   if len(L[f])==3 and k<3:todo.append(f)
 for q,e in FA.items():addQ(q,e)
 for x,y in C((8,9,10),2):addQ((0,x,y,a),(0,a))
 while todo:
  e=todo.pop()
  for b in C(sorted(L[e]),2):addQ(e+b,e)
 # every closed triangle actual two incidences
 R=Counter(t for q in Q for t in C(q,3))
 if max(R.values())>2:raise Stop('ridge>2')
 if set(R.values())=={2}:raise Stop('closed')
 # known all five same-color clique already safe
 for K in (A,B):
  for J in C(K,5):
   if all(e in S for e in C(J,2)):raise Stop('monoK5')
 # mandatory degree bounds
 for w in tuple(range(16)):
  delta=sum(w in q and w not in FA[q]for q in F)
  d=sum(w in e for e in S);h=sum(w in e and x for e,x in S.items());n=d-h
  if not any((2*D-4-delta)%3==0 and (2*D-4-delta)//3>=h and D-(2*D-4-delta)//3>=n for D in range(max(5,d),16)):raise Stop('deg')
 return dict(Q=sorted(Q),H=sorted(e for e,x in S.items()if x),N=sorted(e for e,x in S.items()if not x))
def canonical(P):
 # only canonicalize internal labels 4,5,6 by first appearance.
 seen={i:i for i in (1,2,3)};next0=4
 for p in P:
  for v in p:
   if v not in seen:seen[v]=next0;next0+=1
 return tuple(tuple(seen[v]for v in p)for p in P)
allP=set();keep=[];rej=Counter()
for l1 in range(1,5):
 for l2 in range(1,6-l1):
  l3=6-l1-l2
  P=[]
  for (u,v),l in zip(((1,2),(2,3),(3,1)),(l1,l2,l3)):
   P.append([(u,*pt,v)for pt in permutations([x for x in range(1,7)if x not in (u,v)],l-1)])
  for paths in product(*P):allP.add(canonical(paths))
for P in sorted(allP):
 F=[]
 for (x,y,u),p in zip(((8,9,1),(9,10,2),(10,8,3)),P):
  F.append(tuple(sorted((x,y,u,a))))
  for u,v in zip(p,p[1:]):F.append(tuple(sorted((y,u,v,a))))
 assert len(F)==9 and len(set(F))==9
 FA={}
 for i,q in enumerate(F):
  e=tuple(x for x in q if not(x in F[i-1] and x in F[(i+1)%9]));assert e==tuple(x for x in q if c(x)==c(q[0]))or len(e)==2
  FA[q]=e
 try:R=close(F,FA)
 except Stop as z:rej[z.args[0]]+=1;continue
 keep.append(dict(paths=P,F=F,**R))
raw=(json.dumps(keep,separators=(',',':'),sort_keys=True)+'\n').encode()
print('PATH_BANK',len(allP),rej,len(keep),len(raw),hashlib.sha256(raw).hexdigest(),flush=True)
print('DIST',Counter(tuple(sorted(len(p)-1 for p in z['paths']))for z in keep),flush=True)
print('BANK',json.dumps(keep,separators=(',',':')),flush=True)
