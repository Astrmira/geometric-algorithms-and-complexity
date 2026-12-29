#!/usr/bin/env python3
"""Exact free-radius extrema and independent actual one-law center arrangements."""
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def qv(p,r):return p[0]**2+r*p[1]**2
P=[(F(-71,130),F(17,110)),(F(-22,70),F(-24,130)),(F(9,110),F(24,70)),(F(16,130),F(-21,110)),(F(31,110),F(27,170)),(F(-15,170),F(13,110))]
n=len(P);assert all(det(sub(P[j],P[i]),sub(P[k],P[i])) for i,j,k in combinations(range(n),3))
def one_ineq(L):
 low=[];high=[]
 for a,b in L:
  if a>0:high.append(b/a)
  elif a<0:low.append(b/a)
  elif b<=0:return None
 l=max(low) if low else None;h=min(high) if high else None
 if l is not None and h is not None:return (l+h)/2 if l<h else None
 if l is not None:return l+1
 if h is not None:return h-1
 return F(0)
def strict_center(I,J,r):
 U=[];L=[];V=[]
 for i in I:
  for j in J:
   a,b=sub(P[j],P[i]);c=(qv(P[j],r)-qv(P[i],r))/2
   if b>0:U.append((a,b,c))
   elif b<0:L.append((a,b,c))
   else:V.append((a,c))
 for a,b,c in L:
  for A,B,C in U:
   # (c-a x)/b < (C-A x)/B
   V.append((A/B-a/b,C/B-c/b))
 x=one_ineq(V)
 if x is None:return None
 y=one_ineq([(b,c-a*x) for a,b,c in U+L])
 assert y is not None
 assert all(dot((x,y),sub(P[j],P[i]))<(qv(P[j],r)-qv(P[i],r))/2 for i in I for j in J)
 return (x,y/r)
def unbounded(I,J):
 V=[sub(P[j],P[i]) for i in I for j in J]
 if not V:return True
 for a,b in V:
  for s in (-1,1):
   d=(-s*b,s*a)
   if all(dot(d,v)<=0 for v in V):return True
 return False
def centers(r):
 C=[(p,'site') for p in P]
 for i,j in combinations(range(n),2):C.append(((F(P[i][0]+P[j][0],2),F(P[i][1]+P[j][1],2)),'pair'))
 for i,j,k in combinations(range(n),3):
  a,b=sub(P[j],P[i]);c,d=sub(P[k],P[i]);x=(qv(P[j],r)-qv(P[i],r))/2;y=(qv(P[k],r)-qv(P[i],r))/2
  D=a*d-b*c;z=((x*d-b*y)/D,(a*y-x*c)/D);p=(z[0],z[1]/r)
  assert qv(sub(P[i],p),r)==qv(sub(P[j],p),r)==qv(sub(P[k],p),r)
  C.append((p,'triple'))
 return [(p,typ,[qv(sub(q,p),r) for q in P]) for p,typ in C]
def extrema(I,J,r,Cs,unb):
 if strict_center(I,J,r) is None:return None
 low=[];hi=[]
 for p,typ,V in Cs:
  a=max(V[i] for i in I);b=min(V[j] for j in J) if J else None
  if b is None or a<=b:
   low.append((a,typ))
   if b is not None:hi.append((b,typ))
 assert low
 mn,typ=min(low)
 if unb:return mn,None,typ,'unbounded'
 assert hi
 mx,ty=max(hi)
 # A bounded maximal radius is achieved at a true triple-contact vertex.
 assert any(typ=='triple' and max(V[i] for i in I)<=mx==min(V[j] for j in J) and sum(v==mx for v in V)>=3 for p,typ,V in Cs)
 return mn,mx,typ,ty
def signrad(a,b,d):
 if not a:return (b>0)-(b<0)
 if not b:return (a>0)-(a<0)
 sa=(a>0)-(a<0);sb=(b>0)-(b<0)
 if sa==sb:return sa
 v=a*a-b*b*d
 if not v:return 0
 return sa if v>0 else sb
def actual(q,lam):
 a=q**(lam+1);b=q**(lam-1);X=[(x/a,y/b) for x,y in P]
 out={0}
 for i,p in enumerate(X):
  V=[dot(sub(x,p),sub(x,p))-1 for x in X];assert all(V)
  out.add(sum(1<<j for j,v in enumerate(V) if v<0))
  for s in (-1,1):
   c=(p[0]+s,p[1]);V=[dot(sub(x,c),sub(x,c))-1 for x in X]
   assert all(V[j] for j in range(n) if j!=i)
   k=sum(1<<j for j,v in enumerate(V) if j!=i and v<0);out.update((k,k|(1<<i)))
 for i,j in combinations(range(n),2):
  x,y=X[i],X[j];d=sub(y,x);D=dot(d,d);assert D and D!=4
  if D>4:continue
  mid=((x[0]+y[0])/2,(x[1]+y[1])/2);V=(-d[1],d[0]);H=(1-D/4)/D
  for s in (-1,1):
   k=0
   for l,p in enumerate(X):
    if l in (i,j):continue
    v=sub(p,mid);sig=signrad(dot(v,v)+D*H-1,-2*s*dot(v,V),H);assert sig
    if sig<0:k|=1<<l
   out.update((k,k|(1<<i),k|(1<<j),k|(1<<i)|(1<<j)))
 return out
Q=[F(1,3),F(2,5),F(1,2),F(2,3),F(4,5),F(1),F(5,4),F(3,2),F(2),F(5,2),F(3)]
masks={m:([i for i in range(n) if m>>i&1],[i for i in range(n) if not(m>>i&1)]) for m in range(1,1<<n)}
U={m:unbounded(*IJ) for m,IJ in masks.items()}
for lam in (-4,-3,3,4,6):
 S={m:[] for m in masks};A={m:[] for m in masks};checks=0;typ=Counter()
 for q in Q:
  r=q**4;K=q**(2*lam+2);C=centers(r);truth=actual(q,lam);got={0}
  for m,(I,J) in masks.items():
   X=extrema(I,J,r,C,U[m]);S[m].append(X)
   if X is None:A[m].append(None);continue
   mn,mx,ty,ty2=X;typ[ty,ty2]+=1
   a,b=mn/K,None if mx is None else mx/K
   A[m].append((a,b))
   if a<1 and (b is None or b>1):got.add(m)
   checks+=1
  assert got==truth,(lam,q,got^truth)
 seen=0
 for m in masks:
  I=[i for i,x in enumerate(A[m]) if x is not None]
  if not I:continue
  assert I==list(range(I[0],I[-1]+1))
  B=[A[m][i] for i in I]
  for (a,b),(c,d) in zip(B,B[1:]):
   if lam>=3:
    assert a>=c and (b is None or b>=d)
   else:
    assert a<=c and (d is None or b<=d)
  H=[i for i in I if A[m][i][0]<1 and (A[m][i][1] is None or A[m][i][1]>1)]
  if H:
   assert H==list(range(H[0],H[-1]+1));seen+=1
 print('lambda',lam,'exact free trace extrema checks',checks,'actual one-law traces',seen,'candidate types',dict(typ),'all found actual masks match, supports intervals')
