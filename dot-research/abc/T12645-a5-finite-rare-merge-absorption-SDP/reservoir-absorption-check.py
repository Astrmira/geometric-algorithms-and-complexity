from fractions import Fraction as F
from random import Random
from collections import defaultdict,deque
import json
rng=Random(2027010106);checks=0
def ck(v):
 global checks
 checks+=1
 assert v
def pd(M):
 M=[row[:] for row in M]
 for k in range(len(M)):
  d=M[k][k]
  if d<=0:return False
  for i in range(k+1,len(M)):
   for j in range(k+1,len(M)):M[i][j]-=M[i][k]*M[k][j]/d
 return True
def qf(M,w):return sum(M[i][j]*w[i]*w[j] for i in range(len(w)) for j in range(len(w)))
stats=dict(original_models=0,absorptions=0,paths=0,truncated=0,deleted=0,source_preservation=0,compressed_signed_scores=0,boundary_cuts=0)
def decompose(src,dem,flow):
 r=len(src);S=r;T=r+1;e=defaultdict(F)
 for i in range(r):
  e[S,i]+=src[i];e[i,T]+=dem[i]
  for j in range(r):
   if i!=j:e[i,j]+=flow[i][j]
 for i in range(r):ck(src[i]+sum(flow[j][i] for j in range(r))==dem[i]+sum(flow[i]))
 res=[]
 while any(e[S,i] for i in range(r)):
  q=deque([S]);pre={S:None}
  while q and T not in pre:
   a=q.popleft()
   for (u,v),z in list(e.items()):
    if u==a and z and v not in pre:pre[v]=u;q.append(v)
  ck(T in pre)
  path=[T]
  while path[-1]!=S:path.append(pre[path[-1]])
  path=path[::-1];pairs=list(zip(path,path[1:]));z=min(e[p] for p in pairs)
  for p in pairs:e[p]-=z
  res.append((path[1:-1],z))
  stats['paths']+=1
 return res
for n in range(2,18):
 for r in range(2,9):
  for _ in range(12):
   w=[rng.randrange(1,10) for i in range(r)];m=[F(a,2*sum(w)) for a in w];D=F(1,2)
   a=[F(rng.randrange(1,9),2000*n*r) for i in range(r)]
   pats=[]
   for t in range(3):
    ell=rng.randint(1,n);j=[0]*r
    for k in range(rng.randrange(n-ell+1)):j[rng.randrange(r)]+=1
    s=F(n,3*ell);y=[z*F(ell,n) for z in m];pats.append((s,ell,j,y))
   ck(sum(s*l for s,l,j,y in pats)==n)
   C=[[sum(s*((F(j[i],n)+y[i])*(F(j[k],n)+y[k])-F(j[i]*(i==k),n*n)) for s,l,j,y in pats)for k in range(r)]for i in range(r)]
   K=[[n*a[i]*a[j]*C[i][j] for j in range(r)]for i in range(r)]
   B=[[F(0) if i==j else m[i]*m[j]/4 for j in range(r)]for i in range(r)]
   L=[D*z for z in m];Q=[[D*D]+[F(0)]*r]+[[F(0)]+[m[i]*m[j]-B[i][j]-K[i][j] for j in range(r)]for i in range(r)]
   ck(pd(Q));stats['original_models']+=1
   theta=[sum(s*j[i]/n for s,l,j,y in pats) for i in range(r)]
   tails=[a[i]*m[i]/2 for i in range(r)];short=[a[i]*theta[i] for i in range(r)];src=[tails[i]+short[i] for i in range(r)]
   flow=[[F(0)]*r for i in range(r)];dem=[F(0)]*r
   for i in range(r):
    for t in range(2):
     path=[i]+[rng.randrange(r) for p in range(rng.randrange(1,5))]
     z=src[i]/2;dem[path[-1]]+=z
     for u,v in zip(path,path[1:]):
      if u!=v:flow[u][v]+=z
   # merge opposite flows, maintaining conservation; paths need redecompose.
   for i in range(r):
    for j in range(i+1,r):
     z=min(flow[i][j],flow[j][i]);flow[i][j]-=z;flow[j][i]-=z
   for i in range(r):
    ck(a[i]*dem[i]/2<=L[i])
    ck(K[i][i]>=a[i]*a[i]*m[i]*m[i])
    for j in range(r):ck(a[i]*flow[i][j]/2<=B[i][j])
   paths=decompose(src,dem,flow)
   for z0 in range(4):
    Z=set(rng.sample(range(r),rng.randrange(1,r)));A=[i for i in range(r) if i not in Z]
    newf=[[F(0)]*r for i in range(r)];newg=[F(0)]*r;kept=[F(0)]*r
    for path,z in paths:
     if path[0] in Z:stats['deleted']+=1;continue
     kept[path[0]]+=z
     if any(v in Z for v in path):
      ix=next(k for k,v in enumerate(path) if v in Z);path=path[:ix];stats['truncated']+=1
     for i,j in zip(path,path[1:]):newf[i][j]+=z
     newg[path[-1]]+=z
    DD=D+sum(m[i] for i in Z);newL={i:L[i]+sum(B[i][z]+K[i][z] for z in Z) for i in A}
    QQ=[[DD*DD]+[DD*m[i]-newL[i] for i in A]]+[[DD*m[i]-newL[i]]+[Q[i+1][j+1] for j in A] for i in A]
    ck(pd(QQ));stats['absorptions']+=1
    # Short shape removal preserves the exact active block.
    for i in A:
     ck(kept[i]==src[i]);ck(src[i]+sum(newf[j][i] for j in A)==newg[i]+sum(newf[i][j] for j in A))
     ck(newg[i]<=dem[i]+sum(flow[i][j] for j in Z));ck(a[i]*newg[i]/2<=newL[i]);stats['source_preservation']+=1
     for j in A:ck(newf[i][j]<=flow[i][j])
    ck(sum(newg)==sum(src[i] for i in A))
    for t in range(3):
     w=[F(rng.randrange(-10,11),8) for i in range(len(A)+1)]
     old=[w[0]]+[w[0] if i in Z else w[A.index(i)+1] for i in range(r)]
     orig=qf(Q,old);ck(qf(QQ,w)>=orig>=0);stats['compressed_signed_scores']+=1
    # Boundary cut inequalities including high and low height cases.
    az=min(a[i] for i in Z);amax=max(a[i] for i in Z);mz=sum(m[i] for i in Z)
    ck(sum(src[i] for i in Z)<=4*mz/az)
    ck(sum(src[i] for i in Z)<=amax*(2*n-1));stats['boundary_cuts']+=1
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
