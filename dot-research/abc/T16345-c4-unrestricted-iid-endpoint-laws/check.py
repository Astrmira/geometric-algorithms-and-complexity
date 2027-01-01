from fractions import Fraction as Q
from itertools import product
from math import prod
from random import Random
import json

def geometry():
 rng=Random(528154);n=windows=asserts=tw=nt=one=0
 for d in (3,4,5):
  for k in range(4,9):
   for h in range(32):
    R=rng.choice((4,9));ep=Q(1,2)if R==4 else Q(1,3)
    A=Q(rng.randrange(R+1,R+30));C=A/k**(d-1);m=k-1
    ds=[Q(rng.randrange(1,15),rng.randrange(1,10))*Q(2)**rng.randrange(-10,11)for j in range(d)]
    if h%4==0:ds=[Q(rng.randrange(10,14),10)for j in range(d)];A=R*4;C=A/k**(d-1)
    if h%4==1:ds=[Q(1)]*(d-1)+[Q(1,1000)]
    D=max(ds);tiny=[A*x<R*D for x in ds];H=sum(tiny)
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
    P=len(W);p=Q(P,k**d);assert p<=C*(1-min(B));asserts+=1;n+=1;windows+=len(V)
    if H>=2:
     # Every fixed nontiny tuple is a real slice.
     S={}
     for l,r,I in W:
      key=tuple(i for j,i in enumerate(I)if not tiny[j]);S[key]=S.get(key,0)+1
     assert all(v<=1+H*R*k for v in S.values())
     assert P<=m**(d-H)*(1+H*R*k)
     assert p<=Q(1,k*k)+Q(d*R,k)
     asserts+=3;tw+=1
    elif H==0:
     N=[sum(a<ep*A*ds[j]for a in G[j])for j in range(d)]
     good=sum(all(G[j][i]<ep*A*ds[j]for j,i in enumerate(I))for l,r,I in W)
     assert P-good<=d*A*k*ep
     assert good<=prod(N)
     assert good<=k**d*prod(min(Q(v,k),Q(1,2))for v in N)
     assert all((1-ep)*N[j]<=k*B[j] for j in range(d))
     assert p<=prod(B)/(1-ep)**d+d*C*ep
     asserts+=5;nt+=1
    else:one+=1
 return dict(stocks=n,actual_windows=windows,assertions=asserts,two_tiny_stocks=tw,no_tiny_stocks=nt,single_tiny_stocks=one)

def reliability():
 rng=Random(692312);n=0;outcomes=0
 for d in range(3,6):
  for h in range(120):
   s=[Q(2)**rng.randrange(-6,7)for _ in range(rng.randrange(2,7))]
   w=[rng.randrange(1,12)for _ in s];p=[Q(x,sum(w))for x in w]
   R=Q(rng.randrange(1,10));A=R+Q(rng.randrange(1,16))
   rho=sum(p[i]*p[j]for i in range(len(s))for j in range(len(s))if A*s[i]<R*s[j])
   cond=[sum(p[i]for i in range(len(s))if A*s[i]<R*s[j])for j in range(len(s))]
   joint=sum(p[j]*cond[j]**2 for j in range(len(s)));assert joint>=rho*rho
   E1=E2=Q(0)
   for I in product(range(len(s)),repeat=d):
    prob=prod(p[i]for i in I);D=max(s[i]for i in I)
    H=sum(A*s[i]<R*D for i in I)
    if H:E1+=prob
    if H>=2:E2+=prob
    outcomes+=1
   assert rho*rho<=joint<=E2
   assert E1<=d*(d-1)*rho and E1**2<=d*d*(d-1)**2*E2
   n+=1
 return dict(finite_iid_scale_laws=n,actual_tuple_outcomes=outcomes)
def derivative():
 rng=Random(572697);n=0
 for d in range(2,9):
  cs=Q(1,2**(d-1))
  for j in range(120):
   e=Q(rng.randrange(1,100),100);C=cs*(1-e)
   q=[Q(rng.randrange(51),100)for _ in range(d)]
   z=[(1-2*x)/e for x in q];K=min(prod(q),C*(1-min(q)))
   def f(v):return max((1-prod(1-e*x for x in v))/e,1-(1-e)*max(v))
   assert f(z)==(1-2**d*K)/e
   assert 0<=f([min(x,1)for x in z])<=min(d,f(z))
   n+=2
 return n

if __name__=='__main__':print(json.dumps(dict(geometry=geometry(),iid_events=reliability(),derivative_controls=derivative()),sort_keys=True))
