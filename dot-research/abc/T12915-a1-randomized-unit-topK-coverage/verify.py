from fractions import Fraction as F
from itertools import combinations,permutations
from math import comb
import random,json
checks=0
def ck(v):
 global checks
 checks+=1
 assert v
def C(n,k):return comb(n,k) if 0<=k<=n else 0
def cert(lo,g,S,L,K):
 if len(S)<L:return False
 t=sorted((g[i],i) for i in S)[L-1]
 return L+sum((lo[i],i)<t for i in range(len(lo)) if i not in S)<=K
def off(lo,g,L,K):
 n=len(lo)
 for r in range(L,n+1):
  for ss in combinations(range(n),r):
   if cert(lo,g,set(ss),L,K):return r
def reads(lo,g,L,K,o):
 S=set()
 for i in o:
  S.add(i)
  if cert(lo,g,S,L,K):return len(S)
 raise AssertionError
stats=dict(hypergeom_cases=0,uniform_position_subsets=0,interval_banks=0,actual_LK_cases=0,actual_shuffle_orders=0,adaptive_distribution_banks=0,adaptive_distribution_inputs=0,weighted_lower_hypotheses=0)
for n in range(1,21):
 for K in range(1,n+1):
  for L in range(1,K+1):
   D=n-K+L;d=min(D,K);num=C(K,L);formula=F(d)-F(C(d,L+1),num)
   direct=sum(F(num-C(j,L),num) for j in range(d));ck(formula==direct)
   if n<=12:
    total=0
    for z in combinations(range(1,K+1),L):total+=min(max(z),D);stats['uniform_position_subsets']+=1
    ck(F(total,num)==formula)
   if K<=D:ck(formula/L==F(K+1,L+1))
   else:ck(F(D,L+1)<=formula/L)
   stats['hypergeom_cases']+=1
rng=random.Random(545812)
for n in range(1,8):
 for rep in range(10):
  lo=[F(rng.randrange(-4,5)) for i in range(n)];g=[l+F(rng.randrange(0,9),4) for l in lo]
  if rep==0:lo=[F(0)]*n;g=[F(rng.randrange(2)) for i in range(n)]
  o=sorted(range(n),key=lambda i:(lo[i],i))
  for K in range(1,n+1):
   for L in range(1,K+1):
    m=off(lo,g,L,K);D=n-K+L;d=min(D,K);bound=(F(d)-F(C(d,L+1),C(K,L)))*m/L
    total=0;cnt=0
    for pre in permutations(o[:K]):
     r=reads(lo,g,L,K,list(pre)+o[K:]);ck(r<=min(m+K-L,D));total+=r;cnt+=1;stats['actual_shuffle_orders']+=1
    ck(F(total,cnt)<=bound);stats['actual_LK_cases']+=1
  stats['interval_banks']+=1
for n in range(2,11):
 for K in range(1,n+1):
  for L in range(1,K+1):
   D=n-K+L;d=min(D,K);N=C(K,L);expected=F(d)-F(C(d,L+1),N)
   for rep in range(3):
    total=0;hist={}
    for good0 in combinations(range(K),L):
     good=set(good0);lo=[0]*n;g=[0 if i in good else 1 for i in range(n)];S=set();inside=0;last=None;seen=0;stop=None
     ck(cert(lo,g,good,L,K))
     # A deterministic adaptive policy whose choices explicitly depend on previous good/bad answers.
     histcode=rep+5
     for step in range(n):
      avail=sorted(set(range(n))-S)
      j=avail[(histcode*17+step*3+rep)%len(avail)]
      S.add(j);histcode=histcode*31+j*3+g[j]*7
      if j<K:
       inside+=1
       if j in good:
        seen+=1
        if seen==L:last=inside
      if stop is None and cert(lo,g,S,L,K):stop=len(S)
     ck(last is not None and stop is not None);ck(stop>=min(last,D));total+=stop;hist[last]=hist.get(last,0)+1;stats['adaptive_distribution_inputs']+=1
    ck(all(hist.get(j,0)==C(j-1,L-1) for j in range(L,K+1)))
    ck(F(total,N)>=expected);stats['adaptive_distribution_banks']+=1
print(json.dumps(dict(checks=checks,stats=stats),sort_keys=True))
