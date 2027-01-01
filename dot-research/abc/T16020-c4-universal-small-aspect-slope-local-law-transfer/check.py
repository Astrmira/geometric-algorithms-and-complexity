from fractions import Fraction as F
from itertools import product,combinations
from math import prod
import json

def guarded(x,S,w,i):
 return (sum(a*x[i+s]for s,a in zip(S,w)),
         sum(a*x[i+s+1]for s,a in zip(S,w)))
def physical():
 banks=motifs=controls=windows=padding=0
 for S,d,m,p in product(((0,),(0,1),(0,1,3),(0,2,5),(0,1,2,3,4,5)),(2,3,4,5),(3,5,8),(1,2,5)):
  q=max(S)+1;Z=sum(m**j for j in range(d))
  if Z<q+p or m**d>120000:continue
  for e in (F(1,len(S)),F(1,10**9)):
   w=[1-(len(S)-1)*e]+[e]*(len(S)-1);assert all(a>0 for a in w)
   sbar=sum(a*s for s,a in zip(S,w));k=(p+q)*m-p+1+3
   V=[]
   for j in range(d):
    T=F(m**j);delta=T/Z;x=[];ix=[]
    for u in range(m):
     ix.append(len(x))
     x.extend(u*T+h*delta for h in range(q+1))
     if u<m-1:
      x.extend(u*T+q*delta+h*(T-q*delta)/p for h in range(1,p))
    assert len(x)==(p+q)*m-p+1
    before=[guarded(x,S,w,i)for i in ix]
    while len(x)<k:x.append(x[-1]+delta);padding+=1
    A=[guarded(x,S,w,i)for i in ix];assert A==before
    assert A==[(u*T+sbar*delta,u*T+(sbar+1)*delta)for u in range(m)]
    g=[b-a for a,b in zip(x,x[1:])];assert min(g)==delta and max(g)/min(g)<=T/(p*delta)
    controls+=len(A);motifs+=1;V.append(A)
   E=sorted((sum(a for a,b in U),sum(b for a,b in U))for U in product(*V))
   assert E==[(sbar+i,sbar+i+1)for i in range(m**d)]
   windows+=len(E);banks+=1
 return dict(physical_cluster_banks=banks,actual_motifs=motifs,exact_guard_transforms=controls,real_disjoint_sum_windows=windows,padding_sites=padding)
def slopes():
 tests=0;out=[]
 for d,q in product(range(2,9),(1,2,3,10,50,100)):
  for p in range(1,201):
   C=F(1,p*(p+q)**(d-1))
   # p*C=(p+q)^-(d−1); raising to d gives exactly ((p+q)^−d)^(d−1).
   assert (p*C)**d==F(1,(p+q)**d)**(d-1)
   G=F(1,(p+q)**d)
   assert G/C==F(p,p+q)
   D=F(1,(p+1)*(p+q+1)**(d-1));assert D<C
   ratio=F(p*(p+q)**(d-1),(p+q+1)**d)
   assert 0<ratio<=1
   tests+=1
 for d in range(2,9):
  for q,p in [(10,1000),(50,10000),(100,100000)]:
   C=F(1,p*(p+q)**(d-1));ratio=F(p,p+q)
   # Uniform slope bound if q/p small; avoid floating C roots in exact checker.
   assert q**d*C<=F(q,p)**d
   out.append(dict(d=d,q=q,p=p,C=str(C),exact_lower_to_C_ratio=str(ratio)))
 return dict(exact_slope_controls=tests,uniform_examples=out)
def prime(p):
 if p<2:return False
 j=2
 while j*j<=p:
  if p%j==0:return False
  j+=1
 return True
def replication():
 tests=centers=actual=guards=0
 for d,r,m in [(2,4,5),(3,4,4),(3,6,3),(4,5,3)]:
  ps=[];x=m
  while len(ps)<r:
   if prime(x):ps.append(x)
   x+=1
  # Two local motifs on fixed common scale; cycle through them independently in concrete controls.
  local=[[F(0),F(1),F(3),F(7)],[F(0),F(2),F(3),F(5)]]
  k0=len(local[0]);S=(0,1);w=(F(1,2),F(1,2));D=max(x[-1]for x in local)
  delta=min(b-a for x in local for a,b in zip(x,x[1:]));W=d*D
  steps=[F(W*prod(ps[j]for j in range(r)if j!=i),m**(r-d))for i in range(r)]
  for J in combinations(range(r),d):
   U=sorted((sum(steps[i]*u for i,u in zip(J,idx)),idx)for idx in product(range(m),repeat=d))
   assert len(U)==m**d and all(U[i][0]+W<=U[i+1][0]for i in range(len(U)-1))
   # Real block guards from actual concatenated local motifs.
   V=[]
   for i in J:
    X=[];Xs=[]
    for u in range(m):
     z=local[(i+u)%2];base=len(X);X.extend(u*steps[i]+a for a in z)
     Xs.append([(a+u*steps[i],b+u*steps[i])for a,b in [guarded(z,S,w,h)for h in range(k0-max(S)-1)]])
     for h,(a,b)in enumerate(Xs[-1]):assert guarded(X,S,w,base+h)==(a,b);guards+=1
    g=[b-a for a,b in zip(X,X[1:])];assert min(g)>=delta and max(g)/min(g)<=max(steps)/delta
    V.append(Xs)
   E=[]
   for center,idx in U:
    A=[V[h][u]for h,u in enumerate(idx)]
    E0=sorted((sum(a for a,b in t),sum(b for a,b in t))for t in product(*A))
    # any local greedy disjoint pack lies in actual open enclosing range.
    end=None
    for a,b in sorted(E0,key=lambda z:z[1]):
     assert center<=a<b<=center+W
     if end is None or a>=end:E.append((a,b));end=b
   E.sort();assert all(E[i][1]<=E[i+1][0]for i in range(len(E)-1))
   tests+=1;centers+=len(U);actual+=len(E)
 return dict(distinct_prime_label_subsets=tests,exact_disjoint_block_centers=centers,actual_local_pack_windows=actual,guard_translation_checks=guards)
def check():return dict(physical=physical(),slope=slopes(),arithmetic_replication=replication())
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
