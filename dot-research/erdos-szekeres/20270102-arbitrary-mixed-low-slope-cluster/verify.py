#!/usr/bin/env python3
"""Exact coordinate controls for arbitrary true mixed-sign low-slope cluster composition."""
import random,itertools,json,hashlib
from pathlib import Path
R=random.Random(202701020421)
def det(P,i,j,k):
 a,b,c=P[i],P[j],P[k];return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def gp(P):return len({x for x,y in P})==len(P)==len({y for x,y in P}) and all(det(P,*q) for q in itertools.combinations(range(len(P)),3))
def rank(P,mode='X'):
 # Independent direct first/last path dynamic programs in the specified actual coordinate order.
 n=len(P);Q=[(-y,x) for x,y in P] if mode=='Y' else P;L=sorted(range(n),key=lambda i:Q[i][0]);ix={i:k for k,i in enumerate(L)}
 E={(i,j) for i in L for j in L if ix[i]<ix[j] and (mode not in ('B','C') or (P[i][1]<P[j][1])==(mode=='B'))}
 F={};G={};D={};J={}
 for j in L[::-1]:
  for i in L[:ix[j]]:
   if (i,j) not in E:continue
   for sig,H,B in [(1,F,D),(-1,G,J)]:
    H[i,j, j]=1
    for k in L[ix[j]+1:]:
     w=[1+H[j,t,k] for t in L[ix[j]+1:ix[k]+1] if (j,t,k) in H and sig*det(Q,i,j,t)>0]
     if w:H[i,j,k]=max(w)
    B[i,j]=max(v for (a,b,c),v in H.items() if a==i and b==j)
 U={(i,i):0 for i in L};C=U.copy()
 for (i,j,k),v in F.items():U[i,k]=max(U.get((i,k),0),v)
 for (i,j,k),v in G.items():C[i,k]=max(C.get((i,k),0),v)
 return U,C,D,J,G

def maxin(M,j):return max(v for (i,k),v in M.items() if k==j)
def maxout(M,i):return max(v for (k,j),v in M.items() if k==i)
def make_parent(n):
 while True:
  P=list(zip(sorted(R.sample(range(200),n)),sorted(R.sample(range(200),n))))
  if gp(P):return P
def make_child(n):
 while True:
  P=list(zip(sorted(R.sample(range(31),n)),R.sample(range(-31,32),n)))
  if gp(P):return P

def embed(P,Q):
 # Exact finite strict inequalities decide a sufficiently small physical embedding.
 L=1000*(P[-1][0]-P[0][0]+1);K=10**7;lab=[(i,j) for i in range(len(P)) for j in range(len(Q[i]))];old={p:i for i,p in enumerate(lab)}
 while True:
  X=[(K*P[i][0]+L*Q[i][j][0],K*P[i][1]+Q[i][j][1]) for i,j in lab]
  good=all(X[a][0]<X[b][0] and X[a][1]-X[b][1]<0 for a,b in itertools.combinations(range(len(X)),2) if lab[a][0]<lab[b][0]);good=good and gp(X)
  if good:
   for a,b,c in itertools.combinations(range(len(X)),3):
    i,j,k=lab[a][0],lab[b][0],lab[c][0]
    if i<j<k and (det(P,i,j,k)>0)!=(det(X,a,b,c)>0):good=False;break
  if good:
   pos=[(X[b][1]-X[a][1],X[b][0]-X[a][0]) for a,b in itertools.combinations(range(len(X)),2) if lab[a][0]<lab[b][0]];lo=[(abs(X[b][1]-X[a][1]),X[b][0]-X[a][0]) for a,b in itertools.combinations(range(len(X)),2) if lab[a][0]==lab[b][0]]
   if all(a*d>b*c for a,b in pos for c,d in lo):return X,lab,old
  K*=2;assert K<10**18

checks=[0]*7;stock=[];profiles={}
for z in range(180):
 n=2+R.randrange(5);P=make_parent(n);Q=[make_child(1+R.randrange(5)) for i in range(n)];X,L,K=embed(P,Q);xp=rank(P);a=[rank(q) for q in Q];b=[rank(q,'B') for q in Q];c=[rank(q,'C') for q in Q];y=[rank(q,'Y') for q in Q];A=rank(X);B=rank(X,'B');Y=rank(X,'Y');C=rank(X,'C');
 for i in range(n):
  for u,v in itertools.permutations(range(len(Q[i])),2):
   p,q=K[i,u],K[i,v]
   for r,s in [(0,0),(1,1)]:assert A[r].get((p,q))==a[i][s].get((u,v));assert Y[r].get((p,q))==y[i][s].get((u,v));checks[0]+=2
 for i,j in itertools.combinations(range(n),2):
  for u in range(len(Q[i])):
   for v in range(len(Q[j])):
    p,q=K[i,u],K[j,v]
    assert A[0][p,q]==xp[0][i,j]+maxout(a[i][0],u);assert A[1][p,q]==xp[1][i,j]+maxin(a[j][1],v);checks[1]+=2
    assert Y[0][q,p]==xp[1][i,j]+maxin(b[j][1],v)+maxin(c[i][0],u);assert Y[1][q,p]==xp[0][i,j]+maxout(c[j][1],v)+maxout(b[i][0],u);checks[2]+=2
    cand=[1+maxout(b[j][1],v)]+[r+max(b[k][1].values()) for (a0,b0,k),r in xp[4].items() if (a0,b0)==(i,j) and k>j]
    assert B[2][p,q]==xp[2][i,j] and B[3][p,q]==max(cand);checks[3]+=2
 for i in range(n):
  for u,v in b[i][2]:
   p,q=K[i,u],K[i,v];assert B[2][p,q]==b[i][2][u,v]+maxout(xp[0],i);assert B[3][p,q]==b[i][3][u,v];checks[4]+=2
 assert max(C[0].values())==max(max(q[0].values()) for q in c);assert max(C[1].values())==max(max(q[1].values()) for q in c);checks[5]+=2
 # All possible convex polygons for small actual X: direct hull cardinality check against cup+cap formula.
 if len(X)<=11:
  def convex(J):
   if len(J)<=2:return True
   Z=sorted(J,key=lambda i:X[i]);F=[];G=[]
   for i in Z:
    while len(F)>1 and det(X,F[-2],F[-1],i)<0:F.pop()
    F.append(i)
    while len(G)>1 and det(X,G[-2],G[-1],i)>0:G.pop()
    G.append(i)
   return len(F)+len(G)-2==len(J)
  h=max(len(J) for r in range(1,len(X)+1) for J in itertools.combinations(range(len(X)),r) if convex(J));assert h==max([1]+[A[0][i,j]+A[1][i,j] for i,j in A[0] if i!=j]);checks[6]+=1<<len(X)
 key=(n,len(X),max(C[0].values()),max(C[1].values()));profiles[key]=profiles.get(key,0)+1;stock.append(dict(parent=P,clusters=Q,physical=X))
raw=json.dumps(stock,separators=(',',':')).encode();Path('mixed-low-slope-cluster-physical.json').write_bytes(raw);print(json.dumps(dict(stocks=len(stock),labels=sum(len(q['physical']) for q in stock),checks=checks,profile_count=len(profiles),sha256=hashlib.sha256(raw).hexdigest())))
