from fractions import Fraction as F
from itertools import permutations,combinations
import random,json
checks=0
def ck(v):
 global checks
 checks+=1
 assert v
def cert(lo,g,S,L,K):
 if len(S)<L:return False
 t=sorted((g[i],i) for i in S)[L-1]
 return L+sum((lo[i],i)<t for i in range(len(lo)) if i not in S)<=K
def offline(lo,g,c,L,K):
 n=len(lo);best=None;sol=None
 for r in range(L,n+1):
  for z in combinations(range(n),r):
   S=set(z);v=sum(c[i] for i in S)
   if (best is None or v<best) and cert(lo,g,S,L,K):best=v;sol=S
 return best,sol
def orderread(lo,g,c,L,K,o):
 S=set()
 for i in o:
  S.add(i)
  if cert(lo,g,S,L,K):return sum(c[j] for j in S),S
 raise AssertionError
def credit(lo,g,c,L,K,Sopt):
 n=len(lo);order=sorted(range(n),key=lambda i:(lo[i],i));k=K-L+1;R=set();a=[F(0)]*n;incs=F(0);steps=0
 while not cert(lo,g,R,L,K):
  W=[i for i in order if i not in R][:k];ck(W and set(W)&(Sopt-R))
  d=min(c[i]-a[i] for i in W);ck(d>0)
  for i in W:a[i]+=d;ck(a[i]<=c[i])
  incs+=d;steps+=1
  sat=[i for i in range(n) if i not in R and a[i]==c[i]]
  ck(sat)
  for i in sat:
   R.add(i)
   if cert(lo,g,R,L,K):break
  ck(incs<=sum(a[i] for i in Sopt))
 ck(sum(a)<=k*incs);ck(sum(c[i] for i in R)<=sum(a));ck(all(a[i]<=c[i] for i in range(n)))
 return sum(c[i] for i in R),R,steps
stats=dict(instance_banks=0,weighted_LK_cases=0,credit_increments=0,unit_LK_cases=0,adversarial_order_cases=0,adversarial_prefix_checks=0,weighted_lower_reduction_cases=0)
rng=random.Random(772441)
for n in range(1,11):
 for rep in range(35):
  lo=[F(rng.randrange(-4,5)) for _ in range(n)];hi=[l+rng.randrange(1,7) for l in lo]
  g=[l+F(rng.randrange(0,13),12)*(u-l) for l,u in zip(lo,hi)];c=[F(rng.randrange(1,90),rng.randrange(1,6)) for _ in range(n)]
  if rep==0:lo=[F(0)]*n;hi=[F(1)]*n;g=[F(rng.randrange(2)) for _ in range(n)]
  for K in range(1,n+1):
   for L in range(1,K+1):
    op,S=offline(lo,g,c,L,K);ck(op is not None and cert(lo,g,S,L,K));t=sorted((g[i],i) for i in S)[L-1];B={i for i in range(n) if (lo[i],i)<=t};ck(S<=B and len(B-S)<=K-L)
    a,R,steps=credit(lo,g,c,L,K,S);b,T=orderread(lo,g,c,L,K,sorted(range(n),key=lambda i:(c[i],i)))
    ck(a<=(K-L+1)*op);ck(b<=(n-K+1)*op);ck(cert(lo,g,R,L,K) and cert(lo,g,T,L,K))
    stats['weighted_LK_cases']+=1;stats['credit_increments']+=steps
    u,S0=offline(lo,g,[1]*n,L,K);a0,R0=orderread(lo,g,[1]*n,L,K,sorted(range(n),key=lambda i:(lo[i],i)))
    ck(a0<=u+K-L);ck(a0*L<=K*u)
    R1=set(range(n-K+L));ck(cert(lo,g,R1,L,K));ck(min(a0,len(R1))*L<=min(K,n-K+L)*u)
    stats['unit_LK_cases']+=1
  stats['instance_banks']+=1
for n in range(1,8):
 for K in range(1,n+1):
  for L in range(1,K+1):
   for order in permutations(range(n)):
    inside=[i for i in order if i<K];good=set(inside[K-L:]);ck(len(good)==L)
    lo=[0]*n;g=[0 if i in good else 1 for i in range(n)];ck(cert(lo,g,good,L,K))
    R=set();lower=min(K,n-K+L)
    for i in order:
     R.add(i);ok=cert(lo,g,R,L,K);stats['adversarial_prefix_checks']+=1
     if ok:ck(len(R)>=lower);break
    else:raise AssertionError
    stats['adversarial_order_cases']+=1
for n in range(1,14):
 for K in range(1,n+1):
  for L in range(1,K+1):
   np=n-L+1;kp=K-L+1;groupl=list(range(L-1,n));w=[F(1,10000)]*(L-1)+[F(1)]*np
   for rep in range(6):
    order=rng.sample(range(n),n);unc=[i for i in order if i>=L-1];inside=[i for i in unc if i<L-1+kp];good=inside[-1]
    g=[F(-1)]*(L-1)+[F(0) if i==good else F(1) for i in groupl];lo=[F(-2)]*(L-1)+[F(0)]*np
    S=set(range(L-1))|{good};ck(cert(lo,g,S,L,K));opt=1+F(L-1,10000)
    cost,R=orderread(lo,g,w,L,K,order);ru=sum(i>=L-1 for i in R);ck(ru>=min(kp,np-kp+1));ck(cost/opt>=F(min(kp,np-kp+1),1)/opt);stats['weighted_lower_reduction_cases']+=1
print(json.dumps(dict(checks=checks,stats=stats),sort_keys=True))
