from itertools import combinations as C,permutations
from collections import Counter,defaultdict
import json,hashlib
a=15;x=0;y=1;z1=7;p=8;z2=9;q=10
U0=(x,y,z1,p,z2,q,a)
F6=[tuple(sorted(t))for t in ((a,x,y,z1),(a,x,z1,p),(a,x,p,z2),(a,x,y,z2),(a,y,z2,q),(a,y,q,z1))]
T6=[tuple(v for v in f if not(v in F6[i-1]and v in F6[(i+1)%6]))for i,f in enumerate(F6)]
Bcore=(z1,p,z2,q)
# Normalize new B labels by first appearance after arbitrary cycle rotation/reversal.
def canon(L):
 R=[]
 for D in (L,L[::-1]):
  for i in range(4):
   T=D[i:]+D[:i];mp={};n=11;W=[]
   for v in T:
    if v<=10:W.append(v)
    else:
     if v not in mp:mp[v]=n;n+=1
     W.append(mp[v])
   R.append(tuple(W))
 return min(R)
cycles=set(canon(tuple(L))for L in permutations(range(7,15),4))
# residual symmetry: swap x,y maps p,q; swap z1,z2 fixes p,q.
# can use further quotient later, start all normalized cycles.
def verify(F,FA,bad):
 Q=set(F);S={};L=defaultdict(set);todo=[]
 class Stop(Exception):pass
 def put(e,s):
  e=tuple(sorted(e))
  if e in S and S[e]!=s:raise Stop('status')
  # prescribed A/B colors away a (only virtual e_A is N), and incident a statuses
  if a not in e:
   exp=int((e[0]<7)==(e[1]<7) and e!=virt)
   if s!=exp:raise Stop('color')
  elif e[0]<7:
   exp=int(e[0] not in (x,y) and e!=virt)
   if s!=exp:raise Stop('a_color')
  elif s:raise Stop('a_B_tight')
  S[e]=s
 def addQ(f,e):
  f=tuple(sorted(f))
  if f in FA:
   want=FA[f]
   if e and tuple(e)!=want:raise Stop('bad_tight')
   H={want}if want else set()
  else:
   if not e:raise Stop('unknown_good')
   H={tuple(e),tuple(v for v in f if v not in e)}
  Q.add(f)
  for pair in C(f,2):put(pair,int(pair in H))
  for g in H:
   old=len(L[g]);L[g].update(v for v in f if v not in g)
   if len(L[g])>3:raise Stop('link')
   if len(L[g])==3 and old<3:todo.append(g)
 try:
  for f in F:addQ(f,FA[f])
  while todo:
   e=todo.pop()
   for t in C(sorted(L[e]),2):addQ(e+t,e)
  face=Counter(t for f in Q for t in C(f,3))
  if max(face.values())>2:raise Stop('ridge')
  # all known triangles with no H exactly given marked bad ridges.
  for t in face:
   hs=[e for e in C(t,2)if S[e]]
   if len(hs)>1 or (not hs and t not in bad):raise Stop('triangle')
  # any all E monochromatic five already safe
  for color in (range(7),range(7,15)):
   for J in C(color,5):
    if all(e in S for e in C(J,2)):raise Stop('monoK5')
  return dict(Q=sorted(Q),H=sorted(e for e,x0 in S.items()if x0),N=sorted(e for e,x0 in S.items()if not x0))
 except Stop as e:return e.args[0]
cand=[];rej=Counter()
for kind,virt0 in enumerate(((2,a),(x,y),(x,2),(2,3))):
 virt=tuple(sorted(virt0))
 if kind==1:
  # shared C6 facets themselves are a-xy-z1 and a-xy-z2; square must
  # complete a-z1-w-z2-a, with one other B label w, normalized outside.
  Lbank=[(a,z1,w,z2)for w in (p,q,11)]
 else:Lbank=sorted(cycles)
 for L0 in Lbank:
  Q4=[tuple(sorted(virt+(L0[i],L0[(i+1)%4])))for i in range(4)]
  F=sorted(set(F6)|set(Q4))
  FA={f:(()if f in Q4 else e)for f,e in zip(F6,T6)}
  for f in Q4:
   if f not in FA:FA[f]=tuple(v for v in f if v not in virt)
  bad6={tuple(v for v in f if v in F6[(i+1)%6])for i,f in enumerate(F6)}
  bad4={tuple(v for v in f if v in Q4[(i+1)%4])for i,f in enumerate(Q4)}
  if bad6&bad4:rej['bad_overlap']+=1;continue
  R=verify(F,FA,bad6|bad4)
  if isinstance(R,str):rej[R]+=1;continue
  cand.append(dict(kind=kind,virtual=virt,link=L0,F=F,FA=[(f,FA[f])for f in F],badT=sorted(bad6|bad4),**R))
print('C4C6_PENTAGON_PATH_BANK',len(cycles)*3+3,len(cycles),rej,len(cand),Counter(z['kind']for z in cand),flush=True)
raw=(json.dumps(cand,separators=(',',':'),sort_keys=True)+'\n').encode();print('SHA',len(raw),hashlib.sha256(raw).hexdigest(),flush=True);import base64,gzip;print('BANK_B64',base64.b64encode(gzip.compress(raw,mtime=0)).decode(),flush=True)
