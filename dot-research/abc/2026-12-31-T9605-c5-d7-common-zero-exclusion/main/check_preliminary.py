import itertools as it,collections
C=it.combinations
from itertools import permutations as perm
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
   for path in perm(U[1:]):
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


import json,hashlib,time
t0=time.time();SIG=Counter();rawcount={}
for n in (5,6,7):
 for T in triangulations(tuple(range(n))):
  if (0,2,3)not in T or (0,1,3)not in T:continue
  E={e for t in T for e in C(t,2)}
  if (1,2)in E:continue
  if not all(e in E for e in [(0,1),(0,2),(0,3),(1,3),(2,3)]):continue
  c0={v for v in range(4,n)if tuple(sorted((0,1,v)))in T};c1={v for v in range(4,n)if tuple(sorted((2,3,v)))in T};assert len(c0)==len(c1)==1
  rawcount[n]=rawcount.get(n,0)+1
  ud=tuple(sum(v in e for e in E)for v in range(4));wd=tuple(sorted(sum(v in e for e in E)for v in range(4,n)))
  if max(wd)>5 or (n==7 and min(wd)<4):continue
  if n==7 and c0!=c1:
   aa,bb=next(iter(c0)),next(iter(c1));xx=next(v for v in range(4,n)if v not in (aa,bb));assert tuple(sorted((aa,xx)))in E and tuple(sorted((bb,xx)))in E
  ww=sum(min(e)>=4 for e in E)
  d0=sum(next(iter(c0))in e for e in E);d1=sum(next(iter(c1))in e for e in E)
  SIG[(n,ud,wd,int(c0==c1),ww,d0,d1)]+=1
S=list(sorted(SIG));print("SIGS",rawcount,len(S),dict(Counter(x[0]for x in S)),flush=True)
# group by two back-facing ports and reuse.
by=collections.defaultdict(list)
for x in S:by[x[1][3],x[1][2]].append(x)
# State use local signatures; fix first two then recursively propagate.
H=Counter();states=0;vis=0
def finish(L):
 global states
 if L[-1][1][0]!=L[0][1][3]or L[-2][1][1]!=L[0][1][2]or L[-1][1][1]!=L[1][1][2]:return
 R={i for i,x in enumerate(L)if x[3]};a=sum(x[0]==5 for x in L);b=sum(x[0]==6 for x in L);c=7-a-b
 if a>2 or len(R)>3 or (len(R)==3 and a>1):return
 if any((i+3)%7 in R for i in R):return
 k6=sum(x[2].count(3)for x in L);k10=sum(x[2].count(5)for x in L);iw=sum(x[4]for x in L)
 if k6%2 or k10%2:return
 
 # Actual non-tight-edge link valences for attachment labels on their endpoint vertices.
 if any(L[i][5]==3 and L[(i+3)%7][6]==3 for i in range(7)):return
 reqH=0;reqO=0;used=set()
 for u in R:
  d=L[u][5];assert d==L[u][6] and d in (4,5)
  other=(L[(u+3)%7][6],L[(u-3)%7][5])
  if d==4:
   if other!=(4,4):return
   reqO+=1
  else:
   if other!=(3,3):return
   reqH+=1
  used.update((u,(u-3)%7))
 for i in range(7):
  if i in used:continue
  if 5 in (L[i][5],L[(i+3)%7][6]):reqH+=1
 
 n44=n34=n5=0
 for i in range(7):
  if i in used:continue
  t=tuple(sorted((L[i][5],L[(i+3)%7][6])))
  if 5 in t:n5+=1
  elif t==(4,4):n44+=1
  else:assert t==(3,4);n34+=1
 ex=[]
 for x in L:
  W0=list(x[2]);W0.remove(x[5])
  if not x[3]:W0.remove(x[6])
  ex.extend(W0)
 ex6,ex8,ex10=[ex.count(k)for k in (3,4,5)]
 assert len(ex)==7+len(R)-2*a-b
 H[(a,b,len(R),k6,k10,iw,reqH,reqO,n44,n34,n5,ex6,ex8,ex10)]+=1;states+=1
def rec(L):
 global vis
 if len(L)==7:finish(L);return
 for x in by[L[-1][1][0],L[-2][1][1]]:
  if x[3] and any(y[3] and (len(L)-i)in (3,4)for i,y in enumerate(L)):continue
  if sum(y[0]==5 for y in L)+(x[0]==5)>2:continue
  if sum(y[3]for y in L)+x[3]>3:continue
  vis+=1;rec(L+[x])
for x in S:
 for y in S:
  if x[1][0]!=y[1][3]:continue
  rec([x,y])
print("RING",vis,states,len(H),round(time.time()-t0,2),flush=True)
# Degree spectrum further filter previous global constraints and W valence counts.
F=Counter();ALL=set()
for a,b,r,k6,k10,iw,reqH,reqO,n44,n34,n5,ex6,ex8,ex10 in H:
 c=7-a-b
 if a+b==0:continue
 for p in range(1,10):
  if 9-p<r or 2*a+b>3+p or (b-p)%2==0:continue
  M=(9+3*p-6*a-3*b)//2
  if M<max(a,(r+1)//2):continue
  T=15-p+2*a+b;K=21-2*a-b
  for h in range(10-p):
   # h stacked W14 vertices. Reuse W may be either.
   q=9-p-h
   if h<reqH or q<reqO:continue
   packed=False
   for h34 in range(n34+1):
    pp=p-(n34-h34);hh=h-reqH-h34;oo=q-reqO
    if min(pp,hh,oo)<0:continue
    for h44 in range(n44+1):
     for o44 in range(n44-h44+1):
      pa=pp-(n44-h44-o44);ha=hh-h44;oa=oo-o44
      if min(pa,ha,oa)<0:continue
      assert pa+ha+oa==2+r
      dp={(0,0,0)}
      for count,options in ((pa,[(0,0,0),(1,0,0),(0,1,0)]),(ha,[(0,0,0),(1,0,0),(0,1,0),(0,0,1),(2,0,0)]),(oa,[(0,0,0),(0,1,0),(0,2,0)])):
       for _ in range(count):
        dp={tuple(a+b for a,b in zip(x,y))for x in dp for y in options}
      if (ex6,ex8,ex10)in dp:packed=True;break
     if packed:break
    if packed:break
   if not packed:continue
   if k6>2*(p+h)or k10>2*h:continue
   k8=K-k6-k10
   if k8>3*p+2*h+6*q:continue
   d6=2*(p+h)-k6;d10=2*h-k10
   # simple max degree2 and triangle-free N10 graph bounds
   if d10//2>(h*(h-1)//2 if h<=2 else min(h,h*h//4)):continue
   if d6//2>((p+h)*(p+h-1)//2):continue
   if d6==6 and p+h==3 and p>0:continue
   if d6==8 and p==4 and h==0:continue
   # tight W-W link incidence lower on W from B skeleton.
   D={0:0}
   for i in range(9):
    cost=[9,5,2]if i<p else[12,7,3,2]
    A={}
    for z,v in D.items():
     for k,cost0 in enumerate(cost):A[z+k]=min(A.get(z+k,10000),v+cost0)
    D=A
   if D.get(K,10000)>3*T-iw:continue
   F[a,b,p,h,r,k6,k10,iw,reqH,reqO,n44,n34,n5,ex6,ex8,ex10]+=1;ALL.add((a,b,p))
print("COMB",len(F),"DEG",len(ALL),sorted(ALL),flush=True)
raw=(json.dumps([list(k)+[v]for k,v in sorted(H.items())],separators=(',',':'))+'\n').encode()
print("RING_SHA",len(raw),hashlib.sha256(raw).hexdigest())

assert len(S)==13 and states==172 and len(H)==19 and len(F)==46 and len(ALL)==10
assert len(raw)==634 and hashlib.sha256(raw).hexdigest()=='6f7c984b808a6175c5bdf85ea7677cb8d45ac796b9958430ceb990156f5aeb2e'
