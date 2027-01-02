#!/usr/bin/env python3
"""Construct exact GP physical stocks requiring the sharp induced rank-witness size."""
from fractions import Fraction as F
import itertools,math,collections,json,pathlib,hashlib

def det(P,i,j,k):a,b,c=P[i],P[j],P[k];return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def geom(corners):
 k=len(corners);P=[(F(0),F(0))]
 for i,(u,c) in enumerate(corners):
  x=F(10*(i+1));y=F(10*(k-i));h=y/x;L=2*h+1;n=u+c+2;l=min(h/4,L/(8*n));beta=l/(4*n);offset=[]
  for t in range(1,u):offset.append((F(t),L*t+F(t*t,n)))
  for t in range(1,c):
   X=F(u+t);offset.append((X,l*X-beta*X*X))
  e=F(1,2)/(1+max([F(0)]+[a for p in offset for a in p]));P.append((x,y));P.extend((x+e*X,y+e*Y) for X,Y in offset)
 P=sorted(P);N=len(P);assert len({x for x,y in P})==N and len({y for x,y in P})==N
 olds=[(i,j,k,det(P,i,j,k)) for i,j,k in itertools.combinations(range(N),3)];ys=[(i,j,P[j][1]-P[i][1]) for i,j in itertools.combinations(range(N),2)]
 # Fixed p, rational y-only perturbation. Every collinear triple polynomial is nonzero because all x are distinct and powers distinct.
 e=F(1,2)
 while True:
  X=[(x,y+(e**(i+1) if i else 0)) for i,(x,y) in enumerate(P)]
  if all((X[j][1]-X[i][1])*s>0 for i,j,s in ys) and all((d:=det(X,i,j,k)) and (not s or d*s>0) for i,j,k,s in olds):break
  e/=2
 D=math.lcm(*(a.denominator for p in X for a in p));Z=[(int(x*D),int(y*D)) for x,y in X];assert Z[0]==(0,0)
 return Z

def ranks(P,S):
 S=sorted(S);U={};C={};T={i:set() for i in S}
 for j in reversed(S):
  for i in S:
   if i>=j or P[i][1]>=P[j][1]:continue
   u=U[i,j]=max([1]+[1+U[j,k] for k in S if k>j and (j,k) in U and det(P,i,j,k)>0]);c=C[i,j]=max([1]+[1+C[j,k] for k in S if k>j and (j,k) in C and det(P,i,j,k)<0]);T[i].update(itertools.product(range(1,u+1),range(1,c+1)))
 return T,U,C

def verify(a,b,Q,save):
 P=geom(Q);N=len(P);assert N==1+sum(u+c-1 for u,c in Q);assert len({x for x,y in P})==len({y for x,y in P})==N and all(det(P,*s) for s in itertools.combinations(range(N),3));T,U,C=ranks(P,range(N));want=set().union(*(set(itertools.product(range(1,u+1),range(1,c+1))) for u,c in Q)) if Q else set();assert T[0]==want and max([0]+list(U.values()))<=a and max([0]+list(C.values()))<=b
 for u,c in Q:assert sum((U.get((0,j)),C.get((0,j)))==(u,c) for j in range(1,N))==1
 for j in range(1,N):assert ranks(P,[i for i in range(N) if i!=j])[0][0]<want
 save.append(dict(a=a,b=b,corners=Q,P=[[str(x),str(y)] for x,y in P]));return N
S=[];counts={};total_points=0;total_drop=0
for a in range(1,5):
 for b in range(1,5):
  mx=0;num=0
  for k in range(min(a,b)+1):
   for us in itertools.combinations(range(1,a+1),k):
    for cs in itertools.combinations(range(1,b+1),k):
     n=verify(a,b,list(zip(us,cs[::-1])),S);num+=1;mx=max(mx,n);total_points+=n;total_drop+=n-1
  assert num==math.comb(a+b,a) and mx==a*b+1;counts[f'{a},{b}']=[num,mx]
for a,b in ((5,3),(3,5),(6,1),(1,6),(5,5)):
 k=min(a,b);n=verify(a,b,list(zip(range(a-k+1,a+1),range(b,b-k,-1))),S);assert n==a*b+1;total_points+=n;total_drop+=n-1
raw=json.dumps(S,separators=(',',':')).encode();pathlib.Path('sharp-rank-witness-stocks.json').write_bytes(raw);print(json.dumps(dict(stocks=len(S),total_points=total_points,deletion_controls=total_drop,counts=counts,stock_sha=hashlib.sha256(raw).hexdigest()),sort_keys=True))
