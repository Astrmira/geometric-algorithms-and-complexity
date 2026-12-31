
from itertools import combinations as C, permutations as P
from functools import lru_cache
from collections import Counter
@lru_cache(None)
def triangulations(V):
 V=tuple(V);n=len(V);S=set()
 if n==4:return (tuple(C(V,3)),)
 assert 5<=n<=7
 # All degree-three cases, inverse stellar subdivision of one face.
 for v in V:
  W=tuple(x for x in V if x!=v)
  for O in triangulations(W):
   st=set(O)
   for F in O:
    O2=st-{F}
    O2.update(tuple(sorted((v,*e)))for e in C(F,2))
    S.add(tuple(sorted(O2)))
 # All degree≥4 irreducibles, complete at n<=7 by Euler + K3,3/ear.
 if n==6:
  a=V[0]
  for b in V[1:]:
   U=[x for x in V if x not in (a,b)];c=U[0]
   for d in U[1:]:
    e,f=[x for x in U if x!=c and x!=d]
    sides=((a,b),(c,d),(e,f))
    O=tuple(sorted(tuple(sorted((x,y,z)))for x in sides[0]for y in sides[1]for z in sides[2]))
    S.add(O)
 if n==7:
  for apex in C(V,2):
   U=[x for x in V if x not in apex]
   a=U[0]
   for path in P(U[1:]):
    if path[0]>path[-1]:continue
    cyc=(a,*path)
    O=tuple(sorted(tuple(sorted((v,cyc[i],cyc[(i+1)%5])))for v in apex for i in range(5)))
    S.add(O)
 # Independent exact check: sphere by connectivity, all edge degrees2,
 # every vertex link a simple cycle, Euler=2.
 for O in S:
  assert len(O)==2*n-4
  ed=Counter(e for t in O for e in C(t,2))
  assert len(ed)==3*n-6 and set(ed.values())=={2}
  for v in V:
   nv={x for e in ed if v in e for x in e if x!=v}
   lnk=[tuple(x for x in t if x!=v)for t in O if v in t]
   d=Counter(x for e in lnk for x in e)
   assert set(d)==nv and set(d.values())=={2}
   seen={min(nv)}
   while True:
    old=len(seen)
    for a,b in lnk:
     if a in seen or b in seen:seen.update((a,b))
    if len(seen)==old:break
   assert seen==nv
 return tuple(sorted(S))

from itertools import combinations as C
from collections import Counter
import hashlib,json,time
def exact_cover_graph(V):
 E=list(C(V,2));em={e:1<<i for i,e in enumerate(E)};N=len(E)
 TRI=list(C(V,3));tm=[sum(em[e]for e in C(t,2))for t in TRI];te=[tuple(i for i in range(N)if m>>i&1)for m in tm]
 inc0=[sum(1<<j for j,m in enumerate(tm)if m>>e&1)for e in range(N)]
 out=set();cases=0;calls=0;bad=0
 for edge in C(range(N),3*len(V)-6):
  cases+=1;g=sum(1<<e for e in edge)
  poss=sum(1<<j for j,m in enumerate(tm)if m&g==m)
  inc=[x&poss for x in inc0]
  if any(inc[e].bit_count()<2 for e in edge):bad+=1;continue
  def rec(P,S,once,twice):
   nonlocal calls;calls+=1
   if twice==g:
    O=tuple(TRI[j]for j in range(len(TRI))if S>>j&1)
    if len(O)!=2*len(V)-4:return
    for v in V:
     lnk=[tuple(x for x in t if x!=v)for t in O if v in t]
     verts={x for e in lnk for x in e}
     if len(verts)<3:return
     seen={min(verts)}
     while True:
      old=len(seen)
      for a,b in lnk:
       if a in seen or b in seen:seen.update((a,b))
      if len(seen)==old:break
     if seen!=verts:return
    out.add(O);return
   best=None
   for e in edge:
    if twice>>e&1:continue
    k=1 if once>>e&1 else 2
    x=inc[e]&P
    if x.bit_count()<k:return
    cost=x.bit_count() if k==1 else x.bit_count()*(x.bit_count()-1)//2
    if best is None or cost<best[0]:best=(cost,x,k,e)
    if cost==1:break
   _,x,k,e=best
   # Choose exactly the remaining necessary triangles on pivot edge, removing all
   # other candidates through that edge; no duplicate enumeration.
   z=[j for j in range(len(TRI))if x>>j&1]
   for J in C(z,k):
    P1=P&~x;S1=S;o=once;t=twice;ok=True
    for j in J:
     m=tm[j]
     if m&t:ok=False;break
     t|=m&o;o|=m;S1|=1<<j
    if not ok:continue
    for ee in edge:
     if t>>ee&1:P1&=~inc[ee]
    rec(P1,S1,o,t)
  rec(poss,0,0,0)
 print('COVER',len(V),cases,bad,calls,len(out),flush=True)
 return tuple(sorted(out))

t0=time.time()
expected={4:(1,36,'99f8426a95c86507e4cf6d0ce359c51f08b1dbd9904a3a57d82790a06c5f948a'),5:(10,502,'0d9c7f4c7e74e795bb2aae6760e40aebd5c05cdb0904a6446421dd80b00da676'),6:(195,12872,'99fc3135c98074b7d7a3034d0186f99d4fbe62f06bbf9bf0beab6041fb0cf8d8'),7:(5712,468386,'596dbb6a5fc551ca0b54b96fbf60d5dd197c2d9b5530bb42f5b3a1dafe38638b')}
for n in range(4,8):
 V=tuple(range(n));a=triangulations(V);b=exact_cover_graph(V);assert a==b
 raw=(json.dumps(a,separators=(',',':'))+'\n').encode()
 z=(len(a),len(raw),hashlib.sha256(raw).hexdigest());assert z==expected[n]
 print("MATCH",n,*z,round(time.time()-t0,3),flush=True)
