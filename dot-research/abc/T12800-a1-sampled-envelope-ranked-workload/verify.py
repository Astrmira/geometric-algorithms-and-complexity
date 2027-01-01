from fractions import Fraction as F
from itertools import combinations
from math import comb
import random,json
checks=0
def ck(v):
 global checks
 checks+=1
 assert v
def blocks(orders,t):
 out=[];i=0
 while i<len(orders):
  j=i;U=set()
  while j<len(orders):
   U.update(orders[j][:t]);j+=1
   if len(U)>=2*t:break
  out.append((i,j,U));i=j
 return out
def reversal_count(orders,t,block):
 a,b,U=block
 first={}
 for k in range(a,b):
  for p in orders[k][:t]:
   first.setdefault(p,k)
 old=set(orders[a][:t]);new=sorted(U-old,key=lambda x:(first[x],x));earlier=set(old);pairs=set()
 for k,x in enumerate(new[:t],1):
  absent=earlier-set(orders[first[x]][:t]);ck(len(absent)>=k)
  for y in absent:
   ck(first[y]<first[x]);ck(x not in orders[first[y]][:t]);ck(y in orders[first[y]][:t]);ck(y not in orders[first[x]][:t]);pairs.add(tuple(sorted((x,y))))
  earlier.add(x)
 ck(len(pairs)>=t*(t+1)//2)
 return pairs
def minseq(orders,S):
 return [next(p for p in o if p in S) for o in orders]
def switches(seq):return sum(a!=b for a,b in zip(seq,seq[1:]))
stats=dict(arbitrary_banks=0,arbitrary_blocks=0,reversal_pairs=0,uniform_samples=0,sampled_switches_sum=0,hypergeom_cases=0,polynomial_banks=0,polynomial_orders=0,lex_ties=0,polynomial_pair_flip_checks=0,local_net_banks=0,local_net_sizes=0,actual_source_rank_checks=0)
for n in range(6,101):
 for t in range(1,n//6+1):
  r=(n+6*t-1)//(6*t)+2;u=3*t-1
  ck(r<=n);ck(n-u>=r-2)
  prob=F(comb(n-u,r-2),comb(n,r))
  ck(prob*1000*t*t>=1);stats['hypergeom_cases']+=1
rng=random.Random(97531)
for n in (6,7,8,9,10,11,12,13,15,18):
 for rep in range(5):
  o=[tuple(rng.sample(range(n),n)) for _ in range(1+10*rep)]
  for t in range(1,n//6+1):
   r=(n+6*t-1)//(6*t)+2;B=blocks(o,t)
   ck(B[0][0]==0 and B[-1][1]==len(o));ck(all(a[1]==b[0] for a,b in zip(B,B[1:])))
   pairs=[]
   for j,(a,b,U) in enumerate(B):
    ck(t<=len(U)<3*t)
    if len(U)>=2*t:pairs.append((j,reversal_count(o,t,(a,b,U))))
    else:ck(j==len(B)-1)
   count=[0]*len(B);total=0;C=0
   for z in combinations(range(n),r):
    S=set(z);seq=minseq(o,S);sw=switches(seq);total+=sw;C+=1;inside=0
    for k,(a,b,U) in enumerate(B):
     if switches(seq[a:b]):count[k]+=1;inside+=1
    ck(inside<=sw)
    for k,pa in pairs:
     a,b,U=B[k]
     if tuple(sorted(U&S)) in pa:ck(switches(seq[a:b])>=1)
   ck(C==comb(n,r));ck(all(count[k]*2000>=C for k,pa in pairs));ck(len(pairs)*C<=2000*total)
   stats['arbitrary_banks']+=1;stats['arbitrary_blocks']+=len(B);stats['reversal_pairs']+=sum(len(pa) for k,pa in pairs);stats['uniform_samples']+=C;stats['sampled_switches_sum']+=total
def peval(p,x):
 y=F(0)
 for c in reversed(p):y=y*x+c
 return y
def nets(U,fam):
 ids=sorted(U);maps=[sum(1<<i for i in h) for h in fam]
 for r in range(len(ids)+1):
  for labels in combinations(ids,r):
   x=sum(1<<i for i in labels)
   if all(x&f for f in maps):return set(labels)
 raise AssertionError
for m in range(1,6):
 for n in (5,6,9,12,14,16):
  for rep in range(2):
   polys=[tuple(F(rng.randrange(-4,5)) for _ in range(m+1)) for _ in range(n)]
   if rep:polys[-1]=polys[0]
   grid=[F(j,9) for j in range(-63,64)]
   rows=[[peval(p,x) for p in polys] for x in grid];o=[tuple(sorted(range(n),key=lambda j:(row[j],j))) for row in rows]
   pos=[abs(row[a]-row[b]) for row in rows for a,b in combinations(range(n),2) if row[a]!=row[b]]
   eps=min(pos,default=F(1))/(4*n)
   pert=[[row[j]+j*eps for j in range(n)] for row in rows]
   ck(all(tuple(sorted(range(n),key=lambda j:r[j]))==order and len(set(r))==n for r,order in zip(pert,o)))
   stats['lex_ties']+=sum(n-len(set(row)) for row in rows)
   for a,b in combinations(range(n),2):
    seq=[r[a]<r[b] for r in pert];ck(switches(seq)<=m);stats['polynomial_pair_flip_checks']+=1
   for s in sorted(set([1,2,n//3,n//2])):
    T=[];t=s+1
    while 1:
     T.append(min(t,n))
     if t>=n:break
     t*=2
    E=set()
    for t in T:
     B=blocks(o,t) if t<=n//6 else [(0,len(o),set(range(n)))]
     for a,b,U in B:
      ck(all(set(z[:t])<=U for z in o[a:b]))
      fam=[set(z[:R//2]) for z in o[a:b] for R in range(s+1,t+1) if R>t//2]
      if not fam:continue
      ck(all(len(H)*36>=len(U) and H<=U for H in fam))
      H=nets(U,fam);ck(all(A&H for A in fam))
      E.update((p,q) for p in U for q in H if p!=q)
      stats['local_net_banks']+=1;stats['local_net_sizes']+=len(H)
    for z in o:
     for R in range(s+1,n+1):
      ck(any((z[R-1],q) in E for q in z[:R//2]));stats['actual_source_rank_checks']+=1
   stats['polynomial_banks']+=1;stats['polynomial_orders']+=len(o)
print(json.dumps(dict(checks=checks,stats=stats),sort_keys=True))
