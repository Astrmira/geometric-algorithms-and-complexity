from fractions import Fraction as F
from itertools import product,combinations
from math import gcd,prod,ceil,factorial
import random,json

def actual_intervals(x,S=(0,),w=(F(1),)):
 q=max(S)+1;y=[sum(a*x[i+s]for s,a in zip(S,w))for i in range(len(x)-q+1)]
 return list(zip(y,y[1:]))
def pack(V):
 E=sorted((sum(v[i][1]for v,i in zip(V,u)),sum(v[i][0]for v,i in zip(V,u)),u)for u in product(*(range(len(v))for v in V)))
 P=[];end=None
 for b,a,u in E:
  if end is None or a>=end:P.append(u);end=b
 return P
def bound():
 rng=random.Random(745841);stocks=requests=0
 for S,d in product(((0,),(0,1),(0,1,3)),(2,3,4)):
  w=tuple(F(1,len(S))for _ in S);q=max(S)+1
  for _ in range(70):
   m=rng.randrange(2,7);k=m+q;A=F(0);V=[]
   for j in range(d):
    g=[F(rng.randrange(1,25),rng.randrange(1,5))for _ in range(k-1)];A=max(A,max(g)/min(g))
    x=[F(0)]
    for t in g:x.append(x[-1]+t)
    V.append(actual_intervals(x,S,w))
   P=pack(V);L=F(m+1,2)**(d-1)
   for j in range(d):
    r=[sum(u[j]==i for u in P)for i in range(m)]
    assert max(r)<=L
   assert len(P)<=A*m/(1+(A-1)/L)
   stocks+=1;requests+=len(P)
 return dict(weighted_bound_stocks=stocks,actual_pack_requests=requests)
def hetero():
 tests=windows=aspects=0
 for d,m in product(range(2,8),range(2,6)):
  Z=sum(m**j for j in range(d));k=2*(m+1)+1
  V=[]
  for j in range(d):
   T=F(m**j);delta=T/Z;x=[u*T+a for u in range(m)for a in (F(0),delta)]
   while len(x)<k:x.append(x[-1]+delta)
   g=[b-a for a,b in zip(x,x[1:])];A=max(g)/min(g)
   assert A==Z-1 and A<=F(k,2)**(d-1);aspects+=1
   V.append([actual_intervals(x)[2*u]for u in range(m)])
  E=sorted((sum(a for a,b in U),sum(b for a,b in U))for U in product(*V))
  assert E==[(F(i),F(i+1))for i in range(m**d)]
  tests+=1;windows+=len(E)
 return dict(heterogeneous_exact_radix_cases=tests,actual_disjoint_intervals=windows,aspect_controls=aspects)
def isprime(p):
 if p<2:return False
 if p%2==0:return p==2
 d=3
 while d*d<=p:
  if p%d==0:return False
  d+=2
 return True
def nextprime(u,used):
 p=max(2,ceil(u))
 while not isprime(p)or p in used:p+=1
 used.add(p);return p
def primes():
 rng=random.Random(87931);banks=pair_checks=windows=sample_windows=0;cases=[]
 for scales in [(2,11,53),(1,7,29,127),(3,19,101,503)]:
  r=len(scales)
  for m in (12,37,10000,100000):
   Q={};used=set();S={}
   for i,j in combinations(range(r),2):S[i,j]=nextprime(scales[j],used)
   # Widths only need pair-specific gap spacing, choose at most 3/4 of target.
   delta=[F(3*s,4)for s in scales]
   assert all(delta[i]+delta[j]<=S[i,j]for i,j in S)
   T=[]
   for j in range(r):
    L=prod(v for (a,b),v in S.items()if j in (a,b))
    target=max([m*S[i,j]for i in range(j)]+[m*scales[j]])
    Q[j]=nextprime(F(target,L),used);T.append(Q[j]*L)
   A=max(F(t,d)-1 for t,d in zip(T,delta));k=max(2*m,ceil(2*A))
   assert all(F(t,d)-1<=F(k,2)for t,d in zip(T,delta));banks+=1
   for i,j in S:
    P=S[i,j];assert gcd(T[i],T[j])==P and T[j]//P>=m
    if m<=40:
     # Entire actual local narrow pack, plus implied append at width delta to reach k.
     assert all(t>2*d for t,d in [(T[i],delta[i]),(T[j],delta[j])])
     X=[u*T[i]+a for u in range(m)for a in (F(0),delta[i])]
     Y=[u*T[j]+a for u in range(m)for a in (F(0),delta[j])]
     U=actual_intervals(X)[::2];V=actual_intervals(Y)[::2]
     E=sorted((a+c,b+d)for a,b in U for c,d in V)
     assert len(E)==m*m and all(E[z][1]<=E[z+1][0]for z in range(len(E)-1))
     windows+=len(E)
    else:
     I=set((rng.randrange(m),rng.randrange(m))for _ in range(150))
     E=sorted((u*T[i]+v*T[j],u*T[i]+v*T[j]+delta[i]+delta[j])for u,v in I)
     assert all(E[z][1]<=E[z+1][0]for z in range(len(E)-1))
     sample_windows+=len(E)
    pair_checks+=1
   cases.append(dict(labels=r,local_narrow_count=m,k_for_budget=k,steps=T,widths=list(map(str,delta)),max_aspect=str(A)))
 return dict(prime_code_cases=banks,pairwise_exact_gcd_checks=pair_checks,all_actual_windows=windows,sampled_large_m_windows=sample_windows,cases=cases)
def codes():
 cp=vd=sums=0
 for r in range(2,11):
  D=factorial(r);n=(r+4)*D+10;m=n-(r+2)*D
  b=(n-r*D-1)//D*D+1;A=[b+j*D for j in range(r)]
  assert min(A)>=m and max(A)<=n
  for a,b in combinations(A,2):
   assert gcd(a,b)==1;cp+=1
 for d in range(2,7):
  r=d+3;n=3;B=2*d*r**(d-1)*n+1
  a=[sum(l**j*B**j for j in range(d))for l in range(1,r+1)]
  for S in combinations(a,d):
   E={sum(v*t for v,t in zip(S,U))for U in product(range(n),repeat=d)}
   assert len(E)==n**d;vd+=1;sums+=len(E)
 return dict(coprime_label_checks=cp,vandermonde_label_subsets=vd,vandermonde_distinct_sums=sums)
def check():return dict(width_debt=bound(),heterogeneous=hetero(),iid_prime_factors=primes(),replication_codes=codes())
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
