from fractions import Fraction as F
from itertools import product
from bisect import bisect_left
from math import comb,prod
import random,json

def pad():
 checks=0
 for B in (1,2,3,4,5,10,31,50,99,1000,2**20):
  s=(4*(B+2)-1).bit_length()
  assert 2**(s-1)<4*(B+2)<=2**s
  assert 2**s-F(3,2)**s>=B
  for t in range(s,s+12):
   c=F(1,2**s*3**(t-s))
   for l in range(2,21):
    assert c*(l+2)**t-B>=l;checks+=1
   # base slack and child identity using equal and mixed side lengths
   if t==s:
    for l in range(2,21):
     assert c*((l+2)**t-(l+1)**t)>=B;checks+=1
   else:
    assert c*2*4**(t-1)>=B;checks+=1
    for m in range(2,17):
     for left in range(m-1):
      right=m-2-left
      assert c*(m+2)*5**(t-1)-B == c*(left+2)*5**(t-1)-B+c*(right+2)*5**(t-1)-B+B
      checks+=1
 return checks

def stock(m,lam,d,active,R,Q,rng):
 k=3*(2*m+1);delta=lam**2;eps=delta/d**2;x=[];ix=[];local=[]
 for u in range(3 if active else 2*m+1):
  base=len(x);a=[F(0)]
  if active:
   for t in range(m):
    a.append(a[-1]+delta)
    a.append(a[-1]+(1+F(rng.randrange(Q),Q-1)if t<m-1 else 1))
   assert len(a)==2*m+1;ix.append([base+1+2*t for t in range(m)])
  else:
   a=[F(0),eps,2*eps];ix.append([base+1])
  x.extend([u*R+v for v in a]);local.append(a)
 assert len(x)==k and all(x[i]<x[i+1]for i in range(k-1))
 W=[[( (1-lam)*x[i-1]+lam*x[i],(1-lam)*x[i]+lam*x[i+1]) for i in I]for I in ix]
 for u,arr in enumerate(W):
  for t,(L,H)in enumerate(arr):
   assert H>L
   if active:
    assert L==u*R+local[u][2*t]+lam*delta and H-L<=3*lam
   else:assert L==u*R+lam*eps and H-L==eps
 return W

def controls():
 rng=random.Random(512018);groups=tuples=retained=collisions=stock_count=0;counts={}
 for m,lam,d in product((2,3,4),(F(1,100),F(1,10000)),(2,3,4)):
  k=3*(2*m+1);step=100*d*k
  for s in {0,1,d//2,d}:
   V=[stock(m,lam,d,j<s,step**(j+1),128,rng)for j in range(d)]
   stock_count+=d
   cnt=0;outer=[]
   for p in product(*(range(len(v))for v in V)):
    E=[(sum(x[0]for x in t),sum(x[1]for x in t))for t in product(*(v[i]for v,i in zip(V,p)))]
    assert len(E)==m**s and all(0<y-x<=4*lam*(s+1)for x,y in E)
    # Count intersecting pairs exactly; starts sorted, later start < earlier end.
    A=sorted(E);starts=[x for x,y in A]
    edges=sum(bisect_left(starts,y)-i-1 for i,(x,y)in enumerate(A))
    collisions+=edges;tuples+=len(E);groups+=1
    end=None;pack=[]
    for x,y in sorted(E,key=lambda t:t[1]):
     if end is None or x>=end:pack.append((x,y));end=y
    assert len(pack)>=len(E)-edges
    retained+=len(pack);cnt+=len(pack)
    outer.append((min(x for x,y in E),max(y for x,y in E)))
   assert len(outer)==3**s*(2*m+1)**(d-s)
   outer.sort();assert all(outer[i][1]<outer[i+1][0]for i in range(len(outer)-1))
   assert cnt<=3**s*(2*m+1)**(d-s)*m**s
   assert F(3**s*(2*m+1)**(d-s)*m**s,k**d)==F(m,2*m+1)**s*F(1,3)**(d-s)
   counts[str(m)]=counts.get(str(m),0)+1
 return dict(block_products=groups,actual_candidate_sums=tuples,pack_retained=retained,within_block_collisions=collisions,motif_stocks=stock_count,normalized_count_tests=counts)

def tilt():
 tests=0
 for m in (2,3,4,7,10):
  a,b=F(m,2*m+1),F(1,3)
  for d in range(2,31):
   for p in (F(0),F(1,d),F(2,d),F(1,3),F(1)):
    C=p*a+(1-p)*b;t=p*a/C
    for s in range(d+1):
     x=comb(d,s)*p**s*(1-p)**(d-s)*a**s*b**(d-s)
     y=C**d*comb(d,s)*t**s*(1-t)**(d-s)
     assert x==y
     tests+=1
 return tests
def anti():
 tests=0
 for Q in (2,3,5,10,33):
  G=[1+F(i,Q-1)for i in range(Q)]
  for p in range(40):
   C=F(p-20,10)
   for w in (F(1,100),F(1,10),F(1,2),F(1),F(3)):
    assert F(sum(abs(x+C)<=w for x in G),Q)<=2*w+F(1,Q)
    tests+=1
 return tests
def check():return {'padded_exact_controls':pad(),'physical':controls(),'binomial_tilt_exact_controls':tilt(),'anti_concentration_exact_controls':anti(),'endpoint_power_lower_exact_factor':'1/(6 log 2)','endpoint_power_upper_exact_factor':'log_2(3/2)'}
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
