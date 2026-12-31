from pathlib import Path
from itertools import combinations as C
from fractions import Fraction
import hashlib,json
raw=Path('classes.json').read_bytes();assert hashlib.sha256(raw).hexdigest()=='cdbdc1e1913b45b8e959c2e079686873a5b61ed93e67b8acf395bee54c8813d8';BANK=json.loads(raw)
def bits(x):return tuple(i for i in range(16)if x>>i&1)
def mask(a):return sum(1<<i for i in a)
for ci,a,edge,k in [(2,3,(0,1),4),(6,3,(0,1),4),(10,3,(0,1),4),(16,3,(0,1),4),(17,3,(0,1),4),(19,3,(0,1),4),(44,0,(3,6),5)]:
 F=BANK[ci][0];U=set(v for f in F for v in bits(f));T={mask(t)for f in F for t in C(bits(f),3)};E={mask(e)for f in F for e in C(bits(f),2)};H={f^(F[i-1]&f&F[(i+1)%9])for i,f in enumerate(F)};bad={f&F[(i+1)%9]for i,f in enumerate(F)};e=mask(edge)
 L=[bits(f^e)for f in F if f&e==e];deg={x:sum(x in t for t in L)for t in L for x in t};assert len(L)==len(deg)==k and set(deg.values())=={2} and e not in H
 vis={min(deg)}
 while True:
  old=len(vis)
  for p,q in L:
   if p in vis or q in vis:vis.update((p,q))
  if len(vis)==old:break
 assert len(vis)==k
 R={t for t in T if (t in bad)^((t&e)==e)};assert len(R)==(7 if k==4 else 6) and all(t>>a&1 for t in R)
 G={i:set(j for j,g in enumerate(F)if j!=i and (f&g)in R)for i,f in enumerate(F)};active={i for i in G if G[i]};assert len(active)==len(R) and all(len(G[i])==2 for i in active)
 vis={min(active)}
 while True:
  old=len(vis)
  for i in list(vis):vis|=G[i]
  if len(vis)==old:break
 assert vis==active
 def b(f):return int((f not in H)^(f==e))
 c={edge[0]:0}
 while len(c)<len(U)-1:
  old=len(c)
  for f in E:
   x,y=bits(f)
   if a in (x,y):continue
   if x in c and y in c:assert c[x]^c[y]==b(f)
   elif x in c:c[y]=c[x]^b(f)
   elif y in c:c[x]=c[y]^b(f)
  assert len(c)>old
 assert all(c[x]^c[y]==b(f)for f in E for x,y in [bits(f)]if a not in (x,y))
 B=[0,0];exception=0;M=[]
 for i in active:
  t=tuple(v for v in bits(F[i])if v!=a);r={v:b(mask((a,v)))^c[v]for v in t};j=int(sum(r.values())>=2);assert len(set(r.values()))==2;B[j]+=1
  tight=[v for v in t if mask((a,v))in H]
  if tight:
   assert len(tight)==1 and j==0 and r[tight[0]]==0 and sum(c[v]==0 for v in t)==2;exception+=1
  else:assert all(c[v]==1-r[v]for v in t)
  M.append(t)
 assert exception==2
 D=Fraction(B[1]-B[0]+6-k,3)
 assert D==(1 if ci in (2,16)else Fraction(1,3))
 print('PARTIAL_VIRTUAL',ci,a,edge,k,B,D,c,flush=True)
