from fractions import Fraction as F
from itertools import product,combinations
from math import isqrt
import random,json
checks=0
def ck(v):
 global checks
 checks+=1
 assert v
def dot(p,q):return sum(a*b for a,b in zip(p,q))
def mindet(fam,n):
 for r in range(n+1):
  for c in combinations(range(n),r):
   mask=sum(1<<i for i in c)
   if all(mask&h for h in fam):return r
 raise AssertionError
def bank(n,seed,s):
 rng=random.Random(seed);X=[]
 while len(X)<n:
  p=tuple(F(7**rng.randrange(0,4)) for _ in range(4))
  if p not in X:X.append(p)
 traces={}
 for B in product(*[sorted(set(p[j] for p in X)) for j in range(4)]):
  inds=[i for i,p in enumerate(X) if all(a<=b for a,b in zip(p,B))]
  if not s<=len(inds)<n:continue
  h=sum(1<<i for i in inds);u=tuple(1/b for b in B);b=F(41,10)
  ck(all((dot(u,p)<b)==(i in inds) and dot(u,p)!=b for i,p in enumerate(X)))
  traces[h]=(u,b,inds)
 return X,traces
def lift(scores,slack):
 # scores are (affine coefficient vector, intercept).
 C=1+max(abs(b)+dot(a,a) for a,b in scores);C=(C.numerator//C.denominator)+2
 M=max(1,int(F(32*C)/slack)+1);stock=[];errs=[]
 for a,b in scores:
  z2=F(C)+b-dot(a,a)/4;ck(z2>0)
  Z=z2*M*M;z=F(isqrt(Z.numerator//Z.denominator),M);er=z2-z*z
  ck(0<=er<slack/4);stock.append(tuple(-v/2 for v in a)+(z,));errs.append(er)
 ck(len(set(stock))==len(stock))
 return C,stock,errs
def d2(p,q):return sum((a-b)**2 for a,b in zip(p,q))
stats=dict(banks=0,heavy_traces=0,source_query_witnesses=0,exact_squared_distances=0,required_source_hyperedge_incidences=0,minimum_hitting_sum=0,threshold_signs=[])
for n,seed,s in [(7,1,2),(8,2,2),(9,3,3),(10,4,3),(11,5,3),(12,6,4),(13,7,4),(14,8,5)]:
 X,T=bank(n,seed,s);ck(T)
 hmin=mindet(T,n);ck(hmin>=1);ts=[1+F(i,n) for i in range(n)]
 for sig in (-1,1):
  shift=F(10000) if sig<0 else F(0)
  P=[tuple(v-shift for v in p) for p in X]
  fam=[];allq=[];m=F(10**100)
  for mask,(u,b,inds) in T.items():
   bb=b-shift*sum(u);ck(sig*bb>0)
   for i,t in enumerate(ts):
    q=tuple(t*z/abs(bb) for z in u)+(t,)
    vals=[dot(q[:4],p)-sig*t for p in P]
    ck(all((v<0)==(j in inds) and v!=0 for j,v in enumerate(vals)))
    m=min(m,min(map(abs,vals)));allq.append((i,mask,q,inds))
  a=min(F(1,100),m/100)
  aff=[(p+(F(-sig),),F(0)) for p in P]+[((F(0),)*4+(-2*a*t,),a*t*t) for t in ts]
  gap=min(a/(n*n),m/2);C,stock,errs=lift(aff,gap)
  found={i:[] for i in range(n)}
  for i,mask,q,inds in allq:
   dist=[d2(p,q+(F(0),)) for p in stock];common=dot(q,q)+C
   for j,(co,b) in enumerate(aff):ck(dist[j]==common+dot(co,q)+b-errs[j])
   o=sorted(range(2*n),key=lambda j:(dist[j],j));R=o.index(n+i)+1
   ck(R==len(inds)+1>s);ck(set(o[:R-1])==set(inds));ck(dist[n+i]<min(dist[n+j] for j in range(n) if j!=i))
   ck(set(o[:R//2])<=set(inds));ck(all(j<n for j in o[:R//2]))
   found[i].append(mask);stats['source_query_witnesses']+=1;stats['exact_squared_distances']+=2*n;stats['required_source_hyperedge_incidences']+=1
  ck(all(set(v)==set(T) and mindet(v,n)==hmin for v in found.values()))
  stats['banks']+=1;stats['heavy_traces']+=len(T);stats['minimum_hitting_sum']+=n*hmin
  if sig not in stats['threshold_signs']:stats['threshold_signs'].append(sig)
print(json.dumps(dict(checks=checks,stats=stats),sort_keys=True))
