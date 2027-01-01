#!/usr/bin/env python3
"""Independent set-based exact census; no solver. Replays mixed C-track filters."""
import itertools,functools,collections
T=[]
for m in range(512):
 R=frozenset((u+1,c+1) for u in range(3) for c in range(3) if m>>(3*u+c)&1)
 if all((v,d) in R for u,c in R for v in range(1,u+1) for d in range(1,c+1)):T.append(R)
assert len(T)==20
S=set(i for i,r in enumerate(T) if all(c<=2 for u,c in r));V=set(i for i,r in enumerate(T) if all(u<=2 for u,c in r));D=S&V;W=set(range(20))-S-V
bit=lambda A:sum(1<<i for i in A)
MAX=[[[max((x[z] for x in T[i]-T[j]),default=0) for j in range(20)] for i in range(20)] for z in range(2)]
MIN=[[[min((x[z] for x in T[i]-T[j]),default=4) for j in range(20)] for i in range(20)] for z in range(2)]
@functools.lru_cache(None)
def bank(P,dim):
 # Alternative direct path enumeration over strict inclusion order.
 first={};reach={}
 for d in P:
  for p in P:
   if not T[d]<T[p]:continue
   reach[p,d]=1
   J=[j for j in P if T[d]<T[j]<T[p]]
   for j in J:
    if MAX[dim][p][j]<=MIN[dim][j][d]:
     reach[p,d]=max(reach[p,d],2);first[p,d]=max(first.get((p,d),0),MIN[dim][p][j])
    if any(T[d]<T[k]<T[j] and MAX[dim][p][j]<=MIN[dim][j][k] and MAX[dim][j][k]<=MIN[dim][k][d] for k in J):reach[p,d]=3
 return first,reach
@functools.lru_cache(None)
def forbidden(A0,B0,Z,O):
 A=set(A0);B=set(B0);Z=set(Z);O=set(O);S0=A-Z;V0=B-Z
 aa,ar=bank(tuple(sorted(A|O)),0);bb,br=bank(tuple(sorted(B|O)),1)
 F2=set();F3=set()
 for s,v in itertools.product(S0,V0):
  for w in O:
   x,y=ar.get((w,s),0),br.get((w,v),0)
   if x and y:
    if x+y>=6:F2.add((s,v))
    if x+y>=5:F3.add((s,v))
  if (s,v) not in F3:
   for p,q in itertools.product(A|O,B|O):
    if p==q and p in Z|O:continue
    u,c=aa.get((p,s),0),bb.get((q,v),0)
    if u and c and MAX[1][p][q]<=c and MAX[0][q][p]<=u:F3.add((s,v));break
 return F2,F3
# independently form cases by deleting chosen boundary slots, then choose Z/M/O
slots=[('S',s) for s in S]+[('V',v) for v in V]
res=set();ct=collections.Counter();total=0
for missing in range(3):
 for miss in itertools.combinations(slots,missing):
  A=S-{d for k,d in miss if k=='S'};B=V-{d for k,d in miss if k=='V'}
  for zz in itertools.combinations(sorted(A&B&D),2-missing):
   Z=set(zz);S0=A-Z;V0=B-Z
   for lm in (1,2,3):
    for mm in itertools.combinations(sorted(D-Z),lm):
     M=set(mm)
     for oo in itertools.combinations(sorted(W),3-lm):
      O=set(oo);total+=1
      F2,F3=forbidden(tuple(sorted(A)),tuple(sorted(B)),tuple(sorted(Z)),tuple(sorted(O)))
      if any((d,d) in F2 for d in S0&V0&D):ct['same_type']+=1;continue
      if any(all((s,v) in F2 for v in V0) for s in S0&D) or any(all((s,v) in F2 for s in S0) for v in V0&D):ct['nonempty']+=1;continue
      ok=True
      for t in M:
       ss={t} if t in S0 else S0;vv={t} if t in V0 else V0
       if all((s,v) in F3 for s in ss for v in vv):ok=False;break
      if not ok:ct['middle_route']+=1;continue
      res.add(tuple(map(bit,(A,B,Z,M,O))))
reference={tuple(map(int,l.split()[1:])) for l in open('central-h3-deficit2-strong.out') if l.startswith('case ')}
assert total==55160 and ct=={'same_type':39711,'middle_route':14739} and len(res)==710 and res==reference
print('INDEPENDENT MATCH',total,dict(ct),len(res),'banks',bank.cache_info(),'forbidden',forbidden.cache_info(),flush=True)
