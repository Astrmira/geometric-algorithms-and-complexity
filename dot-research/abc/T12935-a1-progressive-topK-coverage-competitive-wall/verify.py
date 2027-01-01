from fractions import Fraction as F
from itertools import product,combinations,permutations
import random,json
checks=0
def ck(v):
 global checks
 checks+=1
 assert v
def cert(path,lev,L,K):
 E=[i for i,j in enumerate(lev) if j==len(path[i])-1]
 if len(E)<L:return False
 t=sorted((path[i][-1][0],i) for i in E)[L-1]
 return L+sum((path[i][lev[i]][0],i)<t for i in range(len(path)) if i not in E)<=K
def offline(path,c,L,K):
 best=None;sol=None
 for a in product(*[range(len(p)) for p in path]):
  cost=sum(sum(c[i][:j]) for i,j in enumerate(a))
  if (best is None or cost<best) and cert(path,a,L,K):best=cost;sol=a
 return best,sol
def formula(path,c,L,K):
 n=len(path);g=[(p[-1][0],i) for i,p in enumerate(path)];l=[(p[0][0],i) for i,p in enumerate(path)];e=[sum(a) for a in c];best=None;bestlev=None
 for h,t in enumerate(g):
  A=[i for i in range(n) if g[i]<t];B=[i for i in range(n) if l[i]<=t];C=[i for i in B if g[i]>t];d=max(0,len(B)-K)
  if len(A)<L-1 or len(C)<d:continue
  sel=sorted(A,key=lambda i:(e[i],i))[:L-1];X=[]
  for i in C:
   v=next(j for j,(lo,hi) in enumerate(path[i]) if (lo,i)>t)
   X.append((sum(c[i][:v]),i,v))
  X=sorted(X)[:d];val=e[h]+sum(e[i] for i in sel)+sum(a for a,i,v in X);lev=[0]*n;lev[h]=len(path[h])-1
  for i in sel:lev[i]=len(path[i])-1
  for a,i,v in X:lev[i]=v
  ck(cert(path,lev,L,K))
  if best is None or val<best:best=val;bestlev=lev
 return best,bestlev
def credit(path,c,L,K,opt):
 n=len(path);k=K-L+1;lev=[0]*n;credit=[[F(0)]*len(a) for a in c];spent=F(0);incs=F(0);steps=0
 while not cert(path,lev,L,K):
  U=sorted((i for i in range(n) if lev[i]<len(c[i])),key=lambda i:(path[i][lev[i]][0],i))
  W=U[:k];ck(any(lev[i]<opt[i] for i in W));d=min(c[i][lev[i]]-credit[i][lev[i]] for i in W);ck(d>0)
  for i in W:credit[i][lev[i]]+=d;ck(credit[i][lev[i]]<=c[i][lev[i]])
  incs+=d;steps+=1
  for i in U:
   j=lev[i]
   if credit[i][j]==c[i][j]:
    spent+=c[i][j];lev[i]+=1
    if cert(path,lev,L,K):break
  ck(incs<=sum(sum(credit[i][:opt[i]]) for i in range(n)))
 ck(spent<=sum(sum(x) for x in credit)<=k*incs);return spent,steps
stats=dict(banks=0,offline_LK_cases=0,credit_increments=0,terminal_cost_fallback_cases=0,adversarial_banks=0,cheap_prefix_lower_checks=0)
rng=random.Random(227731)
for n in range(1,8):
 for rep in range(22):
  path=[];c=[]
  for i in range(n):
   g=F(rng.randrange(-9,10),4);lo=g-F(rng.randrange(1,10),3);hi=g+F(rng.randrange(1,10),3);P=[(lo,hi)]
   stage=rng.randrange(1,4)
   for j in range(stage-1):
    a,b=P[-1];a=a+(g-a)*F(rng.randrange(0,3),3);b=b-(b-g)*F(rng.randrange(0,3),3)
    ck(a<=g<=b and a<b);P.append((a,b))
   P.append((g,g));path.append(P);c.append([F(rng.randrange(1,40),rng.randrange(1,6)) for _ in range(stage)])
  for K in range(1,n+1):
   for L in range(1,K+1):
    op,S=offline(path,c,L,K);v,V=formula(path,c,L,K);ck(op==v and cert(path,V,L,K))
    a,steps=credit(path,c,L,K,V);ck(a<=(K-L+1)*op);stats['credit_increments']+=steps;stats['offline_LK_cases']+=1
    if K==n:ck(op==sum(sorted(map(sum,c))[:L]));stats['terminal_cost_fallback_cases']+=1
  stats['banks']+=1
for n in range(2,16):
 for K in range(1,n):
  for L in range(1,K+1):
   d=n-K;k=K-L+1
   targets=list(range(L+d-1,n));ck(len(targets)==k)
   for rep in range(4):
    order=rng.sample(targets,k);rare=order[-1];path=[];c=[]
    for i in range(n):
     if i<L:path.append([(F(-1,4),F(1,4)),(F(0),F(0))]);c.append([F(1,100000)])
     elif i<L+d-1:path.append([(F(2),F(3)),(F(2),F(2))]);c.append([F(k+10)])
     elif i==rare:path.append([(F(-1),F(1)),(F(1,2),F(1)),(F(1),F(1))]);c.append([F(1),F(k+10)])
     else:path.append([(F(-1),F(1)),(F(-1),F(-1,2)),(F(-1),F(-1))]);c.append([F(1),F(k+10)])
    lev=[1 if i<L else 0 for i in range(n)]
    for i in order:
     ck(not cert(path,lev,L,K));lev[i]=1;stats['cheap_prefix_lower_checks']+=1
    ck(cert(path,lev,L,K))
    want=1+F(L,100000);opt,V=formula(path,c,L,K);ck(opt==want)
    lc=sum(sum(c[i][:j]) for i,j in enumerate(lev));ck(lc>=k)
    stats['adversarial_banks']+=1
print(json.dumps(dict(checks=checks,stats=stats),sort_keys=True))
