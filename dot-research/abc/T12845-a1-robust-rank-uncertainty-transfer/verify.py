from fractions import Fraction as F
from itertools import permutations,combinations,product
import random,json
checks=0
def ck(v):
 global checks
 checks+=1
 assert v
def flo(v):return v.numerator//v.denominator
stats=dict(permutation_banks=0,admissible_permutations=0,possible_prefix_sets=0,relative_cutoff_source_checks=0,additive_cutoff_checks=0,threshold_hitting_cases=0,euclidean_reference_queries=0,euclidean_uncertainty_queries=0,euclidean_pair_margin_checks=0,euclidean_rank_displacements=0,euclidean_transfer_checks=0)
for n in range(2,9):
 for b in range(n):
  fam=[set() for _ in range(n+1)]
  for o in permutations(range(1,n+1)):
   r={v:i+1 for i,v in enumerate(o)}
   if max(abs(i-r[i]) for i in r)>b:continue
   stats['admissible_permutations']+=1
   for K in range(1,n+1):fam[K].add(frozenset(o[:K]))
   for s in range(1,n//2+1):
    if 2*b<s:
     u=s-b;theta=F(s-2*b,2*(s+b))
     for i in range(1,n+1):
      R=r[i]
      if R<=s:continue
      ck(i>u)
      for j in range(1,max(1,flo(theta*i))+1):ck(r[j]<=R//2);stats['relative_cutoff_source_checks']+=1
    for i in range(1,n+1):
     R=r[i]
     if R>max(s+b,3*b):
      ck(i>s)
      for j in range(1,i//2+1):ck(r[j]<= (R+3*b)//2<R);stats['additive_cutoff_checks']+=1
  for K in range(1,n+1):
   pref=set(range(1,max(0,K-b)+1));univ=set(range(1,min(n,K+b)+1))
   expected={frozenset(v) for v in combinations(sorted(univ),K) if pref<=set(v)}
   ck(fam[K]==expected)
   if K>b:
    ck(all(1 in h for h in fam[K]))
    val=1
   else:
    val=min(n,K+b)-K+1
    for j in range(1,val):ck(any(not(set(range(1,j+1))&h) for h in fam[K]))
    ck(all(set(range(1,val+1))&h for h in fam[K]))
   stats['threshold_hitting_cases']+=1;stats['possible_prefix_sets']+=len(expected)
  stats['permutation_banks']+=1
rng=random.Random(71811)
def dist(a,b):return sum((x-y)**2 for x,y in zip(a,b))
for n in [5,8,12,20,32]:
 for rep in range(14):
  P=[tuple(F(rng.randrange(-12,13),3) for _ in range(3)) for _ in range(n)]
  for x in [F(j,7) for j in (-19,-7,0,7,19)]:
   for tau in [F(1,1000),F(1,20),F(1,2)]:
    X=(x,F(0),F(0));h=[dist(X,p) for p in P]
    b_i=[sum(abs(h[i]-h[j])<=2*tau*(abs(P[i][1]-P[j][1])+abs(P[i][2]-P[j][2])) for j in range(n) if i!=j) for i in range(n)]
    b=max(b_i);o=sorted(range(n),key=lambda i:(h[i],i));r0={p:i+1 for i,p in enumerate(o)}
    for dy,dz in product((-tau,F(0),tau),repeat=2):
     q=(x,dy,dz);g=[dist(q,p) for p in P];R={p:i+1 for i,p in enumerate(sorted(range(n),key=lambda i:(g[i],i)))}
     for i,j in combinations(range(n),2):
      ck(abs((g[i]-g[j])-(h[i]-h[j]))<=2*tau*(abs(P[i][1]-P[j][1])+abs(P[i][2]-P[j][2])))
      stats['euclidean_pair_margin_checks']+=1
     for i in range(n):ck(abs(R[i]-r0[i])<=b_i[i]);stats['euclidean_rank_displacements']+=1
     for s in set([1,n//3,n//2]):
      if 2*b<s:
       theta=F(s-2*b,2*(s+b));u=s-b
       for i in range(n):
        if R[i]>s:
         ck(r0[i]>u)
         for j in o[:max(1,flo(theta*r0[i]))]:ck(R[j]<=R[i]//2);stats['euclidean_transfer_checks']+=1
     stats['euclidean_uncertainty_queries']+=1
    stats['euclidean_reference_queries']+=1
print(json.dumps(dict(checks=checks,stats=stats),sort_keys=True))
