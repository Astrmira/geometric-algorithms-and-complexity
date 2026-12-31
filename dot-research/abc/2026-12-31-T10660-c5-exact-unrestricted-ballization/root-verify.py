from fractions import Fraction as F
from itertools import combinations, permutations
from pathlib import Path
import json
D=Path(__file__).parent
c=json.loads((D/"certificate.json").read_text())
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
def mul(a,b):
    c=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b): c[i+j]+=x*y
    return c
def pdet(A):
    n=len(A);ans=[F(0)]
    for p in permutations(range(n)):
        s=(-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n));q=[F(s)]
        for i in range(n):q=mul(q,A[i][p[i]])
        ans += [F(0)]*max(0,len(q)-len(ans))
        for i,x in enumerate(q):ans[i]+=x
    return ans
P=[tuple(map(F,p)) for p in c['P']];eps=F(c['epsilon']);h=F(c['h']);i=c['input_data']
u=[]
for n in i['t_num']:
 t=F(n,i['t_den']);u.append(((1-t*t)/(1+t*t),2*t/(1+t*t)))
a=[F(x,i['h_den']) for x in i['h_num']];b=[3*z+x*x for z,(x,y) in zip(a,u)]
assert list(map(F,c['b']))==b
for p,(x,y),ai,bi in zip(P,u,a,b):
 assert p==(h*(1+eps*ai/2)*x,h*(1+eps*ai/2)*y,h*h*eps*bi)
rho=F(1);npoly=0
R=[[[F(1)],[x,x*ai/2],[y,y*ai/2],[bi]] for (x,y),ai,bi in zip(u,a,b)]
H=[[ai,ai*ai/4+h*h*bi*bi] for ai,bi in zip(a,b)]
for k in (4,5):
 for ids in combinations(range(10),k):
  A=[R[i]+([H[i]] if k==5 else []) for i in ids];z=pdet(A);assert z[0]
  tail=sum(map(abs,z[1:]));rho=min(rho,abs(z[0])/(2*tail)) if tail else rho;npoly+=1
assert rho==F(c['rho']) and eps<=rho
def alltraces(base,height):
 circuits=[]
 for ids in combinations(range(10),5):
  dep=[(-1)**j*det([base[i] for i in ids if i!=ids[j]]) for j in range(5)]
  assert all(dep);D=sum(dep[j]*height[i] for j,i in enumerate(ids));assert D
  mp=sum(1<<i for i,d in zip(ids,dep) if d>0);mn=sum(1<<i for i,d in zip(ids,dep) if d<0)
  circuits.append((mp|mn,mp,mn,D))
 return {T for T in range(1024) if all(not ((T&m)==p and D>=0 or (T&m)==n and D<=0) for m,p,n,D in circuits)}
lead=alltraces([[F(1),x,y,bi] for (x,y),bi in zip(u,b)],a)
real=alltraces([[F(1),*p] for p in P],[sum(x*x for x in p) for p in P])
assert lead==real==set(c['all_traces'])
trip={x for x in real if x.bit_count()==3};pair={x for x in real if x.bit_count()==2}
assert trip==set(c['triples'])
safe4=[sum(1<<i for i in ids) for ids in combinations(range(10),4) if not any(all(i in ids for i in range(10) if t>>i&1) for t in trip)]
assert len(safe4)==26
for ids in combinations(range(10),5):
 m=sum(1<<i for i in ids);assert any(m&t==t for t in trip)
seen=set()
for v in c['balls']:
 center=list(map(F,v['center']));r2=F(v['radius_squared']);assert r2>0
 powers=[sum((p[i]-center[i])**2 for i in range(3))-r2 for p in P]
 assert all(powers);labels=[i for i,q in enumerate(powers) if q<0];msk=sum(1<<i for i in labels)
 assert labels==v['labels'] and msk==v['mask'] and msk not in seen
 seen.add(msk)
assert seen==trip|pair
print(json.dumps({'polynomials':npoly,'rho_exact':str(rho),'all_actual_strict_traces':len(real),'pairs':len(pair),'triples':len(trip),'safe4':len(safe4),'safe5':0,'physical_balls':len(seen),'physical_powers':10*len(seen)},indent=2))
