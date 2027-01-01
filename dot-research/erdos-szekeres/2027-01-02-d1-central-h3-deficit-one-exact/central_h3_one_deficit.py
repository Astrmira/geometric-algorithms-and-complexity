#!/usr/bin/env python3
"""Exact necessary occupancy census for real h3,K6,d1, augmented deficit1."""
import itertools,json
from pathlib import Path
T=[]
for m in range(512):
 if all(not(m>>(3*u+c)&1) or all(m>>(3*i+j)&1 for i in range(u+1) for j in range(c+1)) for u in range(3) for c in range(3)):T.append(frozenset((u+1,c+1) for u in range(3) for c in range(3) if m>>(3*u+c)&1))
S={i for i,t in enumerate(T) if all(c<=2 for u,c in t)};V={i for i,t in enumerate(T) if all(u<=2 for u,c in t)};D=S&V;W=set(range(20))-S-V;assert list(map(len,(T,S,V,D,W)))==[20,10,10,6,6]
def forced_paths(pool,p,d,dim,length):
 if length==0:return []
 out=[]
 for P in itertools.permutations(pool-{p,d},length-1):
  Q=(p,)+P+(d,)
  if not all(T[j]<T[i] for i,j in zip(Q,Q[1:])):continue
  cells=[T[i]-T[j] for i,j in zip(Q,Q[1:])]
  if all(max(x[dim] for x in c)<=min(x[dim] for x in e) for c,e in zip(cells,cells[1:])):out.append((Q,min(x[dim] for x in cells[0])))
 return out
def pathmax(pool,p,d,dim):
 # Longer path physically implies any shorter length with same endpoints.
 return max((k for k in (1,2,3) if forced_paths(pool,p,d,dim,k)),default=0)
bases=[]
for j in sorted(S):bases.append((S-{j},V,set()))
for j in sorted(V):bases.append((S,V-{j},set()))
for j in sorted(D):bases.append((S,V,{j}))
res=[];total=0;reasons={}
for A,B,Z in bases:
 actual=(A&B&D)-Z
 for lm,lw in ((1,1),(2,0)):
  for M in itertools.combinations(sorted(D-Z),lm):
   for O in itertools.combinations(sorted(W),lw):
    total+=1;why=None
    # two-track cap2/cup2 joined by a genuine cross edge whichever x order.
    for d in sorted(actual&set(M)):
     for p,q in itertools.product(sorted(A),sorted(B)):
      if p==q and p in Z:continue
      for (P,u),(Q,c) in itertools.product(forced_paths(A,p,d,0,2),forced_paths(B,q,d,1,2)):
       if max((x[1] for x in T[p]-T[q]),default=0)<=c and max((x[0] for x in T[q]-T[p]),default=0)<=u:why=('two_track',d,P,Q);break
      if why:break
     if why:break
    if not why:
     for w in O:
      for d in sorted(actual):
       u=pathmax(A,w,d,0);c=pathmax(B,w,d,1);r=2+(d in M)
       if u and c and u+c+r-1>=7:why=('outer_track',w,d,u,c,r);break
      if why:break
    if why:reasons[why[0]]=reasons.get(why[0],0)+1;continue
    res.append(dict(A=sorted(A),B=sorted(B),Z=sorted(Z),M=list(M),W=list(O)))
assert total==26*51-6*(51-40) # for Z=1, 5*6+binom(5,2)=40 instead of 51
# transpose axes; same a=b3, preserves K6,d1.
tr={i:T.index(frozenset((c,u) for u,c in t)) for i,t in enumerate(T)}
def key(r):return tuple(tuple(r[k]) for k in ('A','B','Z','M','W'))
def swap(r):return dict(A=sorted(tr[x] for x in r['B']),B=sorted(tr[x] for x in r['A']),Z=sorted(tr[x] for x in r['Z']),M=sorted(tr[x] for x in r['M']),W=sorted(tr[x] for x in r['W']))
assert len(res)==12 and {key(r) for r in res}=={key(swap(r)) for r in res}
reps=[r for r in res if key(r)<=key(swap(r))]
assert len(reps)==6
print('TOTAL',total,'REASONS',reasons,'RESIDUAL',len(res),'SYMMETRY',len(reps),flush=True)
for r in reps:print(r)
Path('central-h3-one-deficit-cases.json').write_text(json.dumps(dict(total=total,reasons=reasons,res=res,reps=reps),separators=(',',':')))
