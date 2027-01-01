from fractions import Fraction as Q
from itertools import product
from math import prod,comb
from random import Random
import json

def K(v,C):return min(prod(v),C*(1-min(v)))
def E(nu,d,C,extra=()):
 return sum(prod(p for x,p in T)*K(tuple(x for x,p in T)+extra,C)for T in product(nu,repeat=d))
def law(rng):
 z=[Q(rng.randrange(51),100)for _ in range(rng.randrange(1,5))]
 w=[rng.randrange(1,12)for _ in z]
 return [(x,Q(a,sum(w)))for x,a in zip(z,w)]
def algebra():
 rng=Random(578120);n=0;j1=j2=j3=0
 for d in range(3,7):
  for _ in range(120):
   C=Q(rng.randrange(1,100),100*2**(d-1))
   H,L=law(rng),law(rng);p=Q(rng.randrange(101),100);q=1-p
   MH=E(H,d,C);ML=E(L,d,C);T=E(H,d-1,C,(Q(1,2),));T2=E(H,d-2,C,(Q(1,2),Q(1,2)))
   mix=[(x,q*v)for x,v in H]+[(Q(1,2),p)]
   MP=E(mix,d,C);M=max(MH,ML,C/2,MP)
   assert T2>=T/2 and T<=2*M
   lhs=q**d*MH+p**d*ML+d*p*q**(d-1)*T
   assert lhs<=M;n+=1
   if T<=M:j1+=1
   elif p>=Q(1,2):j2+=1
   else:
    assert comb(d,2)*p*p*q**(d-2)*T2>=p**d*ML;j3+=1
 return dict(two_group_laws=n,cases_small_T=j1,cases_majority_lower=j2,cases_mixture_cover=j3)
def tiers():
 rng=Random(991283);checks=0
 for d in (3,4,5):
  for z in range(90):
   C=Q(rng.randrange(1,100),100*2**(d-1))
   l=[law(rng)for _ in range(rng.randrange(2,8))]
   w=[rng.randrange(1,15)for _ in l];p=[Q(v,sum(w))for v in w]
   s=Q(0);vals=[];T=[];M=C/2
   for a,nu in zip(p,l):
    v=E(nu,d,C);t=E(nu,d-1,C,(Q(1,2),))
    pp=s/(s+a);qq=a/(s+a)
    mix=[(x,qq*v)for x,v in nu]+[(Q(1,2),pp)]
    M=max(M,v,E(mix,d,C));vals.append(v);T.append(t);s+=a
   f=s=Q(0)
   for a,v,t in zip(p,vals,T):
    f+=a**d*v+d*s*a**(d-1)*t;s+=a
    assert f<=M*s**d;checks+=1
 return dict(tier_prefix_controls=checks)
def geometry():
 rng=Random(36691);stocks=windows=assertions=0
 for d in range(3,6):
  for k in range(4,9):
   for h in range(30):
    A=Q(rng.randrange(8,30));C=A/k**(d-1);R=4;eps=Q(1,2);m=k-1
    ds=[Q(rng.randrange(10,16),10)for _ in range(d-1)]+[Q(1,1000)]
    D=max(ds);tiny=[A*x<R*D for x in ds];assert sum(tiny)==1
    X=[];G=[]
    for x in ds:
     a=[x]+[x*(1+(A-1)*Q(rng.randrange(11),10))for _ in range(m-1)]
     rng.shuffle(a);G.append(a);z=[Q(0)]
     for v in a:z.append(z[-1]+v)
     X.append(z)
    B=[1-X[j][-1]/(A*ds[j]*k)for j in range(d)]
    V=[]
    for I in product(range(m),repeat=d):
     l=sum(X[j][i]for j,i in enumerate(I));r=sum(X[j][i+1]for j,i in enumerate(I));V.append((r,l,I))
    W=[];prev=None
    for r,l,I in sorted(V):
     if prev is None or l>=prev:W.append((l,r,I));prev=r
    P=len(W);p=Q(P,k**d)
    N=[sum(a<eps*A*ds[j]for a in G[j])for j in range(d-1)]
    good=sum(all(G[j][I[j]]<eps*A*ds[j]for j in range(d-1))for l,r,I in W)
    assert P-good<=d*A*k*eps
    assert good<=Q(k,2)*prod(min(v,Q(k,2))for v in N)
    assert p<=C*(1-min(B[:-1]))+Q(R,k**(d-1))
    windows+=len(V);stocks+=1;assertions+=3
 return dict(physical_single_tiny_stocks=stocks,actual_windows=windows,assertions=assertions)
if __name__=='__main__':print(json.dumps(dict(algebra=algebra(),tiers=tiers(),physical=geometry()),sort_keys=True))
