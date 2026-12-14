from itertools import combinations,product
from fractions import Fraction as F
from math import isqrt
from random import Random
p=F(13,25);q=1-p;t=q/p
scale=10**13
def sqr(z):
 assert z>=0
 k=isqrt(z.numerator*scale**2//z.denominator)
 return F(k,scale),F(k+1,scale)
def add(a,b):return a[0]+b[0],a[1]+b[1]
def sm(vals):
 ans=(F(0),F(0))
 for v in vals:ans=add(ans,v)
 return ans
def mul(c,v):return tuple(c*x for x in v)
def law(A):
 def ux(a,b):
  m=q*a+p*b
  return m,b/m-1
 return [ux(a,b) for a,b in zip(*A) if a or b]
def mix(A,B):
 return sm(mul(m*n,sqr((1-x*y)*(1+t*x*y))) for (m,x),(n,y) in product(law(A),law(B)))
def channel(A):
 return sm(sqr(x*y) for x,y in zip(*A))
def all_part(A,B):
 L=len(A)
 W={}
 assert all(A[i]*B[i+1]>=A[i+1]*B[i] for i in range(L-1))
 for ii in combinations(range(1,L),2):
  inds=[0,*ii,L]
  W[ii]=[[F(sum(r[i:j]),sum(r)) for i,j in zip(inds,inds[1:])] for r in (A,B)]
 return W
def win(C):
 z=min(C,key=lambda z:C[z][1])
 assert all(z==t0 or C[z][1]<x[0] for t0,x in C.items())
 return z
W=all_part([240,236,284,60,76,69,48,9],[120,124,161,58,102,251,440,388])
x=win({i:channel(z) for i,z in W.items()})
y=win({i:mix(z,W[x]) for i,z in W.items()})
z=win({i:mix(z,z) for i,z in W.items()})
assert (x,y,z)==((5,7),(4,6),(4,6))
a=mix(W[x],W[x]);b=mix(W[y],W[y])
assert a[0]-b[1]>F(66,100000)
print("exact single surrogate, tangent, nonlinear optimum cuts:",x,y,z)
for n,c in [('previous',a),('tangent',b)]:
 print(n,c[0].numerator/c[0].denominator,c[1].numerator/c[1].denominator)
rng=Random(4439);checks=0
for i in range(40):
 A=[rng.randrange(1,80) for _ in range(7)]
 B=[rng.randrange(1,80) for _ in range(7)]
 ix=sorted(range(len(A)),key=lambda z:F(B[z],A[z]))
 P=all_part([A[j] for j in ix],[B[j] for j in ix])
 for ai,bi in combinations(P,2):
  C,D=P[ai],P[bi]
  u,v,w=mix(C,C),mix(D,D),mix(C,D)
  assert 2*w[0]>u[1]+v[1]
  checks+=1
print("strict exact mixed-affinity concavity controls:",checks)
