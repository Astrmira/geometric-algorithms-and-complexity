from fractions import Fraction as Q
from itertools import product
from math import comb,prod
import json
def tails():
 n=0
 for d in range(4,151):
  N=d-1
  for k in range(2,N):
   m=N-k;r=Q(k,k+2*m)
   assert comb(N-1,k-1)*r**(k-1)>=1
   assert r*(1+Q((2*k+1)*m,k*(k+1)))<1
   assert Q(N,k)*r/(1-r*Q(m,k+1))<1
   n+=1
 return n

def hessian():
 n=0
 for d in range(3,42):
  for k in range(1,d):
   a=Q(1,k+1)
   eta=[(Q(1,3),Q(1)),(Q(0),-Q(1,3)),(a,-Q(2,3))]if k==1 else [(a/2,Q(1)),(Q(0),-Q(1,2)),(a,-Q(1,2))]
   assert sum(w for u,w in eta)==0
   for j in range(d-1):
    def f(L):
     s=j*a+sum(L);m=max([a]*bool(j)+list(L)+[0])
     return max(s,1-m)
    for u,w in eta:
     assert f([u])-f([0])==(-u if j==0 else u if j>=k else 0)
    H=sum(w*v*f([u,t])for u,w in eta for t,v in eta)
    if k==1:assert H==(-Q(1,9)if j==0 else 0)
    else:assert H==(a/4 if j==0 else -a/4 if j==k-1 else 0)
    n+=1
 return n

def residual():
 def loss(d,a,p):
  return sum(comb(d,j)*p**j*(1-p)**(d-j)*(1 if j==0 else max(j*a,1-a))for j in range(d+1))
 for d,p in [(4,Q(1,3)),(5,Q(1,5))]:
  assert loss(d,Q(1,3),p)<Q(d-1,d)+Q(2,d*2**d)
 assert loss(4,Q(1,3),Q(1,3))==Q(188,243)
 assert loss(5,Q(1,3),Q(1,5))==Q(7477,9375)
 for d in range(6,101):assert loss(d,Q(1,3),Q(1,d))<Q(5,6)<=Q(d-1,d)+Q(2,d*2**d)
 return 97

if __name__=='__main__':print(json.dumps(dict(binomial_tail_bounds=tails(),literal_signed_conditional_hessians=hessian(),last_reciprocal_comparisons=residual()),sort_keys=True))
