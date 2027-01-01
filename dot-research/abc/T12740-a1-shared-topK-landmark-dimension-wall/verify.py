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
stats=dict(banks=0,heavy_traces=0,witness_queries=0,exact_squared_distances=0,minimum_heavy_hits=0,minimum_prefix_hits=0,line_cluster_banks=0,line_cluster_witnesses=0)
for n,seed,K in [(7,11,2),(8,12,2),(9,13,3),(10,14,3),(11,15,3),(12,16,4),(13,17,4),(14,18,5),(16,18,4)]:
 X,T=bank(n,seed,K);ck(T);hmin=mindet(T,n)
 for sig in (-1,1):
  # Reflection generates original halfspaces with negative or positive last normal; normalize and re-reflect.
  raw=[p[:3]+(sig*p[3],) for p in X];qs=[];m=F(10**100)
  for mask,(u,b,inds) in T.items():
   signed=u[:3]+(sig*u[3],);ck(sig*signed[3]>0)
   ck(all((dot(signed,p)<b)==(i in inds) for i,p in enumerate(raw)))
   q=tuple(a/abs(signed[3]) for a in signed[:3]);threshold=b/abs(signed[3])
   vals=[dot(q,p[:3])+p[3]-threshold for p in X]
   ck(all((v<0)==(i in inds) and v!=0 for i,v in enumerate(vals)))
   m=min(m,min(map(abs,vals)));qs.append((mask,inds,q))
  aff=[(p[:3],p[3]) for p in X];C,stock,errs=lift(aff,m)
  prefix=[]
  for mask,inds,q in qs:
   dist=[d2(p,q+(F(0),)) for p in stock];o=sorted(range(n),key=lambda j:(dist[j],j));common=dot(q,q)+C
   ck(set(o[:len(inds)])==set(inds));ck(set(o[:K])<=set(inds))
   for j,(co,b) in enumerate(aff):ck(dist[j]==common+dot(co,q)+b-errs[j])
   prefix.append(sum(1<<j for j in o[:K]))
   stats['witness_queries']+=1;stats['exact_squared_distances']+=n
  prefmin=mindet(prefix,n);ck(prefmin>=hmin)
  stats['banks']+=1;stats['heavy_traces']+=len(T);stats['minimum_heavy_hits']+=hmin;stats['minimum_prefix_hits']+=prefmin
for n in range(2,61):
 for K in range(1,n+1):
  g=n//K;stock=[F(100*n*j)+F(i,K) for j in range(g) for i in range(K)]
  stock+=[F(100*n*g+j+1) for j in range(n-g*K)]
  ck(len(set(stock))==n)
  fam=[]
  for j in range(g):
   q=F(100*n*j)+F(1,2);o=sorted(range(n),key=lambda i:((stock[i]-q)**2,i))
   top=set(o[:K]);ck(top==set(range(j*K,(j+1)*K)));fam.append(top);stats['line_cluster_witnesses']+=1
  ck(sum(map(len,fam))==len(set().union(*fam)));ck(2*K*g>=n);stats['line_cluster_banks']+=1
print(json.dumps(dict(checks=checks,stats=stats),sort_keys=True))
