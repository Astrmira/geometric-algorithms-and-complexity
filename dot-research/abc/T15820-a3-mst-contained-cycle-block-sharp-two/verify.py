from itertools import combinations
from fractions import Fraction as F
from random import Random
from math import isqrt
import json
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def ori(a,b,c):return det(sub(b,a),sub(c,a))
def d2(a,b):return dot(sub(a,b),sub(a,b))
def E(a,b):return tuple(sorted((a,b)))
def proper(P,e,f):
 a,b=e;c,d=f
 return len({a,b,c,d})==4 and ori(P[a],P[b],P[c])*ori(P[a],P[b],P[d])<0 and ori(P[c],P[d],P[a])*ori(P[c],P[d],P[b])<0
def adj(n,G):
 L=[[]for _ in range(n)]
 for a,b in G:L[a].append(b);L[b].append(a)
 return L
def nav(P,G):
 n=len(P);L=adj(n,G);D=[[d2(a,b)for b in P]for a in P]
 return all(any(D[u][t]<D[s][t]for u in L[s])for s in range(n)for t in range(n)if s!=t)
def parts(n,G):
 A=[{i}for i in range(n)]
 for a,b in G:
  C=A[a]|A[b]
  for x in C:A[x]=C
 return [frozenset(c)for c in A]
def mst(P,preferred=None):
 n=len(P);T=set();A=[{i}for i in range(n)]
 for a,b in sorted(combinations(range(n),2),key=lambda e:(d2(P[e[0]],P[e[1]]),0 if preferred is not None and e in preferred else 1,e)):
  if A[a] is A[b]:continue
  C=A[a]|A[b]
  for x in C:A[x]=C
  T.add((a,b))
 return T
def contact(P,s,u,a,b):
 v=sub(P[u],P[s]);w=sub(P[b],P[a]);z=sub(P[a],P[s]);t=F(det(z,w),det(v,w));assert 0<t<1
 return tuple(p+t*h for p,h in zip(P[s],v)),t
def convex_member(p,a,b,c):
 z=ori(a,b,c);return all(z*h>=0 for h in(ori(a,b,p),ori(b,c,p),ori(c,a,p)))
stats={'stocks':0,'links':0,'blocks':0,'unicyclic_blocks':0,'crossing_blocks_repaired':0,'first_contacts':0,'bridge_contacts':0,'internal_MST_cut_contacts':0,'suffix_checks':0,'targets_inherited':0,'visible_spokes':0,'repair_nav_rows':0,'plane_pairs':0,'mst_missing':0,'ties_stocks':0}
samples=[]
def audit(P,G,T,tag=None):
 n=len(P);G=set(G);T=set(T);assert T==mst(P,T) and T<=G and nav(P,G)
 assert all(ori(*p)for p in combinations(P,3))
 stats['stocks']+=1;stats['links']+=len(G)
 if len(set(d2(P[a],P[b])for a,b in combinations(range(n),2)))<n*(n-1)//2:stats['ties_stocks']+=1
 BR={e:parts(n,G-{e})for e in G if len(set(parts(n,G-{e})))>1};blocks=set(parts(n,G-set(BR)));stats['blocks']+=len(blocks)
 J=set(T);record=[]
 for K in blocks:
  H={e for e in G if set(e)<=K}
  if len(K)==1:assert not H;continue
  assert len(H)==len(K)
  stats['unicyclic_blocks']+=1;e,=H-T;s,u=e;L=d2(P[s],P[u]);assert all(len([f for f in H if x in f])==2 for x in K)
  if not any(proper(P,e,f)for f in T):J.add(e);continue
  stats['crossing_blocks_repaired']+=1;chosen=[]
  for x,y in (e,e[::-1]):
   Q=[x];whilelast=x
   # Complementary path from x to y in the unique cycle.
   A=adj(n,H-{e})
   while Q[-1]!=y:
    nxt=[v for v in A[Q[-1]]if v not in Q];assert len(nxt)==1;Q.append(nxt[0])
   assert set(Q)==set(K)
   targets=[t for t in range(n)if t!=x and d2(P[y],P[t])<d2(P[x],P[t])]
   for t in targets:
    flags=[d2(P[v],P[t])<d2(P[x],P[t])for v in Q]
    k=flags.index(True);assert all(flags[k:]);stats['suffix_checks']+=1
   f=min((f for f in T if proper(P,(x,y),f)),key=lambda f:contact(P,x,y,*f)[1]);p,_=contact(P,x,y,*f);a,b=f
   if f in BR:
    w=next(v for v in f if v in K);stats['bridge_contacts']+=1
   else:
    assert a in K and b in K;v1,v2=sorted(f,key=Q.index);w=v2
    cut=parts(n,T-{f});assert cut[x]==cut[v1]and cut[y]==cut[v2]and cut[x]!=cut[y]
    assert d2(P[v1],P[y])>=d2(P[v1],P[v2]) and d2(P[x],P[v2])>=d2(P[v1],P[v2])
    stats['internal_MST_cut_contacts']+=1
   stats['first_contacts']+=1
   assert d2(P[x],P[w])<L and all(d2(P[w],P[t])<d2(P[x],P[t])for t in targets)
   stats['targets_inherited']+=len(targets)
   assert ori(P[x],p,P[w])
   candidates=[v for v in range(n)if v!=x and convex_member(P[v],P[x],p,P[w])]
   assert w in candidates;v=w;sg=1 if ori(P[x],p,P[w])>0 else -1
   for j in candidates:
    if sg*ori(P[x],P[j],P[v])>0:v=j
   assert v in K and all(not proper(P,(x,v),g)for g in T)
   assert d2(P[x],P[v])<L and all(d2(P[v],P[t])<d2(P[x],P[t])for t in targets)
   stats['visible_spokes']+=1;chosen.append(E(x,v));J.add(E(x,v))
  assert not proper(P,*chosen);record.append(dict(block=sorted(K),removed=e,added=chosen))
 assert nav(P,J)and all(not proper(P,e,f)for e,f in combinations(J,2))
 stats['repair_nav_rows']+=n*(n-1);stats['plane_pairs']+=len(J)*(len(J)-1)//2
 if tag:samples.append(dict(tag=tag,n=n,beta=len(G)-n+1,T=sorted(T),G=sorted(G),J=sorted(J),repair=record))
def sharp(k):
 de=F(1,k);eta=de*de;h=F(isqrt(3*k**6)//2,k**3)
 a=(F(0),F(0));b=(F(1),F(0));c=(F(1,2)-de,h);d=(c[0]+eta,c[1]-eta)
 p=(c[0]-1000,c[1]+1200);q=(F(-1001),-F(4004,5));r=(d[0]+1002,d[1]+F(4008,5))
 P=[a,b,c,d,p,q,r];T={(0,1),(0,3),(2,3),(2,4),(0,5),(3,6)};G=T|{(1,2)}
 return P,G,T
for k in(100,1000,10000):
 P,G,T=sharp(k);audit(P,G,T,'old-sharp-'+str(k))
P,G,T=sharp(100)
# Two cyclic blocks with original mandatory leaf branches and one additional bridge.
P=[(10*x+7*y,-7*x+10*y)for x,y in P]
K=[(F(0),F(0)),(F(3),F(101,100)),(F(2),F(4)),(F(-1),F(3))]
D=F(10**20);P+= [(x+D,y+F(1,7))for x,y in K]
G|={(7,8),(8,9),(9,10),(7,10),(6,10)}
T1=mst(P);assert T<=T1 and T1<=G
audit(P,G,T1,'two-block-sharp-plus-convex-cycle')
rng=Random(81290)
for n in range(4,13):
 for trial in range(160):
  P=[(rng.randrange(-70,71),rng.randrange(-70,71))for _ in range(n)]
  if len(set(P))<n or any(not ori(*p)for p in combinations(P,3)):continue
  T=mst(P);es=list(set(combinations(range(n),2))-T);rng.shuffle(es)
  good=[e for e in es if nav(P,T|{e})]
  if not good:continue
  cross=[e for e in good if any(proper(P,e,f)for f in T)]
  e=(cross if cross else good)[0]
  audit(P,T|{e},T)
print(json.dumps(dict(stats=stats,samples=samples),sort_keys=True,indent=2))