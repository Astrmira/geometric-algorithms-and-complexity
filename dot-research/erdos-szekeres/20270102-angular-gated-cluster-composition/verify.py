#!/usr/bin/env python3
"""Exact independently enumerated angular-gated microcluster controls across four directions and true B/C filters."""
import random,itertools,functools,hashlib,json
from fractions import Fraction as F
from pathlib import Path
R=random.Random(202701020425);dirs=[(1,0,0,1),(0,-1,1,0),(1,1,0,1),(1,-2,0,1)];assert all(a*d-b*c>0 for a,b,c,d in dirs)
def proj(P,T):a,b,c,d=T;return [(a*x+b*y,c*x+d*y) for x,y in P]
def delta(P,i,j):return P[j][0]-P[i][0],P[j][1]-P[i][1]
def det2(a,b):return a[0]*b[1]-a[1]*b[0]
def det(P,i,j,k):return det2(delta(P,i,j),delta(P,i,k))
def slope(P,i,j):a,b=delta(P,i,j);assert a>0;return F(b,a)
def gp(P):return all(len({x for x,y in proj(P,T)})==len(P) for T in dirs) and len({y for x,y in P})==len(P) and all(det(P,*q) for q in itertools.combinations(range(len(P)),3))
def randomstock(n):
 while True:
  P=[(R.randrange(-80,81),R.randrange(-80,81)) for i in range(n)]
  if gp(P):return P

def ps(A):
 for i in range(1<<len(A)):yield tuple(v for j,v in enumerate(A) if i>>j&1)

def allowed(P,i,j,mode):
 if mode=='all':return True
 a,b=delta(P,i,j);return (a*b>0)==(mode=='B')

def direct(P,T,mode,sign):
 # Direct coordinate DP; no use of parent labels or angular-gated constraints.
 Q=proj(P,T);L=sorted(range(len(P)),key=lambda i:Q[i][0]);E={};M={(i,i):0 for i in L}
 for j in L[::-1]:
  for i in L:
   if Q[i][0]>=Q[j][0] or not allowed(P,i,j,mode):continue
   E[i,j,j]=1
   for k in L:
    if Q[k][0]<=Q[j][0]:continue
    z=[1+v for (a,b,c),v in E.items() if a==j and c==k and sign*det(Q,i,j,b)>0]
    if z:E[i,j,k]=max(z)
 for (i,j,k),v in E.items():M[i,k]=max(M.get((i,k),0),v)
 return M,E

def embed(P,Q):
 L=[(i,j) for i in range(len(P)) for j in range(len(Q[i]))];K=10**6;assert all(det2(delta(Q[i],u,v),delta(P,i,j)) for i in range(len(P)) for u,v in itertools.combinations(range(len(Q[i])),2) for j in range(len(P)) if i!=j)
 while True:
  X=[(K*P[i][0]+Q[i][j][0],K*P[i][1]+Q[i][j][1]) for i,j in L];ok=gp(X)
  if ok:
   for T in dirs:
    p=proj(P,T);q=[proj(a,T) for a in Q];x=proj(X,T)
    for a,b in itertools.combinations(range(len(X)),2):
     i,u=L[a];j,v=L[b]
     if i!=j:
      if (x[b][0]>x[a][0])!=(p[j][0]>p[i][0]) or allowed(X,a,b,'B')!=allowed(P,i,j,'B'):ok=False;break
      # All child-vs-incident parent perpendicularity-free slope comparisons hold exactly.
      for k in (i,j):
       for s,t in itertools.combinations(range(len(q[k])),2):
        s,t=sorted((s,t),key=lambda z:q[k][z][0]);a0,b0=sorted((a,b),key=lambda z:x[z][0]);i0,j0=sorted((i,j),key=lambda z:p[z][0]);l=slope(q[k],s,t)
        if (l<slope(x,a0,b0))!=(l<slope(p,i0,j0)):ok=False;break
       if not ok:break
     if not ok:break
    if not ok:break
    for a,b,c in itertools.combinations(range(len(X)),3):
     i,j,k=L[a][0],L[b][0],L[c][0]
     if len({i,j,k})==3 and (det(p,i,j,k)>0)!=(det(x,a,b,c)>0):ok=False;break
    if not ok:break
  if ok:return X,L,{a:i for i,a in enumerate(L)}
  K*=2;assert K<10**18

def model(P,Q,T,mode,sign,L,K):
 p=proj(P,T);q=[proj(v,T) for v in Q];I=sorted(range(len(P)),key=lambda i:p[i][0]);C=[sorted(range(len(Q[i])),key=lambda j:q[i][j][0]) for i in range(len(P))];M={};E={}
 @functools.cache
 def local(i,lo,hi,first,last,firstedge=None):
  # Direct complete subset path enumeration within a child, constrained by parent slope gates.
  best=None
  for J in ps(C[i]):
   if not J:continue
   if first is not None and J[0]!=first:continue
   if last is not None and J[-1]!=last:continue
   if firstedge is not None and (len(J)<2 or J[:2]!=firstedge):continue
   if any(not allowed(Q[i],u,v,mode) for u,v in zip(J,J[1:])):continue
   D=[slope(q[i],u,v) for u,v in zip(J,J[1:])]
   if any((lo is not None and d<=lo) or (hi is not None and d>=hi) for d in D) or any(sign*(v-u)<=0 for u,v in zip(D,D[1:])):continue
   best=max(best if best is not None else -1,len(J)-1)
  return best
 for J in ps(I):
  if not J:continue
  if any(not allowed(P,u,v,mode) for u,v in zip(J,J[1:])):continue
  D=[slope(p,u,v) for u,v in zip(J,J[1:])];k=len(J)-1
  if any(sign*(v-u)<=0 for u,v in zip(D,D[1:])):continue
  def g(t):
   a=D[t-1] if t>0 else None;b=D[t] if t<k else None
   return (a,b) if sign==1 else (b,a)
  for u in C[J[0]]:
   for v in C[J[-1]]:
    a=K[J[0],u];b=K[J[-1],v];S=[local(i,*g(t),u if t==0 else None,v if t==k else None) for t,i in enumerate(J)]
    if None not in S:M[a,b]=max(M.get((a,b),0),k+sum(S))
    # Exact fixed first actual edge; either internal in first child or external to first successor.
    for w in C[J[0]]:
     if w==u:continue
     z=K[J[0],w];S1=S.copy();S1[0]=local(J[0],*g(0),u,v if k==0 else None,(u,w))
     if None not in S1:E[a,z,b]=max(E.get((a,z,b),0),k+sum(S1))
    if k:
     for w in C[J[1]]:
      z=K[J[1],w];S1=S.copy();S1[0]=0;S1[1]=local(J[1],*g(1),w,v if k==1 else None)
      if None not in S1:E[a,z,b]=max(E.get((a,z,b),0),k+sum(S1))
 return M,E

nchecks=0;firstchecks=0;banks=[];directions=0
for trial in range(120):
 n=2+R.randrange(5);P=randomstock(n);Q=[]
 for i in range(n):
  while True:
   V=randomstock(1+R.randrange(4))
   if all(det2(delta(V,u,v),delta(P,i,j)) for u,v in itertools.combinations(range(len(V)),2) for j in range(n) if j!=i):break
  Q.append(V)
 X,L,K=embed(P,Q)
 for T in dirs:
  for mode in ('all','B','C'):
   for sign in [-1,1]:
    M,E=direct(X,T,mode,sign);A,B=model(P,Q,T,mode,sign,L,K);assert A==M,(trial,T,mode,sign,[(k,v,M.get(k)) for k,v in A.items() if v!=M.get(k)][:5],[(k,v,A.get(k)) for k,v in M.items() if v!=A.get(k)][:5]);assert B==E,(trial,T,mode,sign,'first',len(B),len(E));nchecks+=len(A);firstchecks+=len(B);directions+=1
 banks.append(dict(parent=P,children=Q,physical=X))
raw=json.dumps(banks,separators=(',',':')).encode();Path('angular-gated-cluster-physical.json').write_bytes(raw);print(json.dumps(dict(stocks=len(banks),labels=sum(len(q['physical']) for q in banks),endpoint_values=nchecks,firstedge_endpoint_values=firstchecks,directional_modes=directions,sha256=hashlib.sha256(raw).hexdigest())))
