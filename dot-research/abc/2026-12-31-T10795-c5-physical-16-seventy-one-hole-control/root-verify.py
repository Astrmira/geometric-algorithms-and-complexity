from fractions import Fraction as F
from itertools import combinations
from pathlib import Path
import json
D=Path(__file__).parent
load=lambda name:json.loads((D/name).read_text())
def det(A):
    a=[list(x) for x in A]; n=len(a); out=F(1)
    for j in range(n):
        k=next((k for k in range(j,n) if a[k][j]),None)
        if k is None: return F(0)
        if k!=j: a[j],a[k]=a[k],a[j];out=-out
        p=a[j][j];out*=p
        for i in range(j+1,n):
            r=a[i][j]/p
            for l in range(j+1,n): a[i][l]-=r*a[j][l]
    return out
c=load('certificate.json');inp=load('input.json');P=[tuple(map(F,p)) for p in load('physical-stock.json')]
balls=load('physical-balls-0.json')+load('physical-balls-1.json');cover=sum((load('cover-map-'+str(j)+'.json') for j in range(5)),[])
n=16; den=inp['den'];eps=F(c['epsilon']);h=F(c['h']);u=[]
for z in inp['t_num']:
 t=F(z,den);u.append(((1-t*t)/(1+t*t),2*t/(1+t*t)))
a=[F(x,den) for x in inp['a_num']];b=[F(x,den) for x in inp['b_num']]
assert len(P)==len(u)==n
for p,(x,y),ai,bi in zip(P,u,a,b):assert p==(h*(1+eps*ai/2)*x,h*(1+eps*ai/2)*y,h*h*eps*bi)
def alltraces(base,height):
 minors={ids:det([base[i] for i in ids]) for ids in combinations(range(n),4)}
 assert all(minors.values())
 good=bytearray(b'\x01')*(1<<n)
 for ids in combinations(range(n),5):
  dep=[(-1)**j*minors[ids[:j]+ids[j+1:]] for j in range(5)]
  D=sum(dep[j]*height[i] for j,i in enumerate(ids));assert D
  pos=sum(1<<i for i,z in zip(ids,dep) if z>0);neg=sum(1<<i for i,z in zip(ids,dep) if z<0)
  # Height sum positive excludes the subset on the positive cofactor signs and vice versa.
  fixed=pos if D>0 else neg
  rem=((1<<n)-1)^(pos|neg);s=rem
  while True:
   good[fixed|s]=0
   if not s: break
   s=(s-1)&rem
 return {i for i,v in enumerate(good) if v}
lead=alltraces([[F(1),x,y,bi] for (x,y),bi in zip(u,b)],a)
real=alltraces([[F(1),*p] for p in P],[sum(x*x for x in p) for p in P])
assert lead==real==set(c['all_traces'])
trip={x for x in real if x.bit_count()==3};pair={x for x in real if x.bit_count()==2}
assert trip==set(c['triples'])
allf={sum(1<<i for i in ids) for ids in combinations(range(n),5)}
covered={m for m in allf if any(m&t==t for t in trip)};missing=allf-covered
assert missing==set(c['safe5'])
assert len(cover)==len(covered) and {m for m,t in cover}==covered and all(m&t==t and t in trip for m,t in cover)
seen=set()
for ball in balls:
 center=list(map(F,ball['center']));r2=F(ball['radius_squared']);assert r2>0
 powers=[sum((p[i]-center[i])**2 for i in range(3))-r2 for p in P];assert all(powers)
 labels=[i for i,q in enumerate(powers) if q<0];msk=sum(1<<i for i in labels)
 assert labels==ball['labels'] and msk==ball['mask'] and msk not in seen
 seen.add(msk)
assert seen==trip|pair
print(json.dumps({'n':n,'actual_base_gp':1820,'actual_lift_gp':4368,'all_strict_traces':len(real),'pairs':len(pair),'triples':len(trip),'covered_fives':len(covered),'safe5':len(missing),'balls':len(seen),'physical_powers':n*len(seen)},indent=2))
