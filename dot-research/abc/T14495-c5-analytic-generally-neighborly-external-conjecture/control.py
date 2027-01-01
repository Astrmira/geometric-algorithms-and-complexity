#!/usr/bin/env python3
"""Exact general-r affine and ordinary-ball constructions."""
from fractions import Fraction as F
from itertools import combinations
import random,math,json
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def norm(x):return dot(x,x)
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def pmul(A,B):
 C=[F(0)]*(len(A)+len(B)-1)
 for i,a in enumerate(A):
  for j,b in enumerate(B):C[i+j]+=a*b
 return C
def poly(A,x):
 z=F(0)
 for a in A[::-1]:z=z*x+a
 return z
def divmonic(A,B):
 R=list(map(F,A));Q=[F(0)]*(len(R)-len(B)+1)
 assert B[-1]==1
 for k in range(len(Q)-1,-1,-1):
  z=R[k+len(B)-1];Q[k]=z
  for i,b in enumerate(B):R[k+i]-=z*b
 assert not any(R[len(B)-1:])
 return Q,R[:len(B)-1]
def rankmod(rows,p):
 A=[]
 for row in rows:
  D=math.lcm(*(F(x).denominator for x in row))
  A.append([int(F(x)*D)%p for x in row])
 r=0
 for j in range(len(A[0])):
  k=next((k for k in range(r,len(A)) if A[k][j]),None)
  if k is None:continue
  A[r],A[k]=A[k],A[r];A[r]=[x*pow(A[r][j],-1,p)%p for x in A[r]]
  for k in range(r+1,len(A)):
   if A[k][j]:
    v=A[k][j];A[k]=[(x-v*y)%p for x,y in zip(A[k],A[r])]
  r+=1
  if r==len(A):break
 return r
def sphere(v):
 D=1+norm(v);return tuple(2*x/D for x in v)+((1-norm(v))/D,)
def prodsq(ts):
 P=[F(1)]
 for t in ts:P=pmul(pmul(P,[-t,1]),[-t,1])
 return P
def affine_bank(r,k,seed):
 R=random.Random(seed);Pdim=k+2*r-1;n=r+5
 ts=[F(x,100) for x in R.sample(range(-90,91),n)]
 X=[tuple(t**i for i in range(1,2*r+1))+tuple(F(R.randint(-8,8),7) for _ in range(k-1)) for t in ts]
 assert all(len(x)==Pdim for x in X)
 rows=[[1,*x] for x in X]
 rk=min(len(rows),len(rows[0]));assert all(rankmod(rows,p)==rk for p in (1000000007,1000000009))
 checks=0;cnt=0
 for T in combinations(range(n),r):
  P=prodsq([ts[i] for i in T]);L=P[1:]+[F(0)]*(k-1)
  v=[P[0]+dot(L,x) for x in X]
  assert v==[poly(P,t) for t in ts]
  assert all(s==0 if i in T else s>0 for i,s in enumerate(v))
  margin=min(s for i,s in enumerate(v) if i not in T)/2
  assert all(s-margin<0 if i in T else s-margin>0 for i,s in enumerate(v))
  checks+=n;cnt+=1
 return {'kind':'affine','r':r,'k':k,'ambient':Pdim,'n':n,'traces':cnt,'powers':checks,'rank':rk}
def ordinary_bank(r,m,b,seed):
 R=random.Random(seed);d=m+(b+1 if b else 0);k=b+1;n=r+5
 ts=[F(x,100) for x in R.sample(range(-90,91),n)]
 Z=[sphere(tuple(F(R.randint(-8,8),7) for _ in range(b))) if b else () for _ in ts]
 X=[tuple(t**i for i in range(1,m+1))+z for t,z in zip(ts,Z)]
 rows=[[1,*x,norm(x)] for x in X]
 rk=min(len(rows),len(rows[0]));assert all(rankmod(rows,p)==rk for p in (1000000007,1000000009))
 g=[F(0)]*(2*m+1)
 for i in range(1,m+1):g[2*i]=F(1)
 maxR=F(0);cnt=checks=0
 rough=m*(1+4**r)**(2*m-2*r+1)
 for T in combinations(range(n),r):
  P=prodsq([ts[i] for i in T]);Q,H=divmonic(g,P)
  assert len(H)==2*r and sum(abs(x) for x in H)<=rough
  C=tuple(H[i]/2 if i<len(H) else F(0) for i in range(1,m+1))+(F(0),)*(b+1 if b else 0)
  R2=norm(C)+H[0]+(1 if b else 0)
  assert R2>0
  vals=[norm(sub(x,C))-R2 for x in X]
  assert vals==[poly(P,t)*poly(Q,t) for t in ts]
  assert all(v==0 if i in T else v>0 for i,v in enumerate(vals))
  margin=min(F(1),min(v for i,v in enumerate(vals) if i not in T)/2)
  assert all(v-margin<0 if i in T else v-margin>0 for i,v in enumerate(vals))
  assert R2+margin<=rough**2+rough+2
  maxR=max(maxR,R2+margin);cnt+=1;checks+=n
 return {'kind':'ordinary','r':r,'m':m,'b':b,'k':k,'ambient':d,'n':n,'traces':cnt,'powers':checks,'rank':rk,'max_squared_radius':str(maxR)}
if __name__=='__main__':
 for r in range(2,7):
  for k in (1,2,4):
   print('CHECK '+json.dumps(affine_bank(r,k,719203+17*r+k),separators=(',',':')))
  for m,b in [(2*r-1,0),(2*r,0),(2*r-1,1),(2*r-1,4)]:
   print('CHECK '+json.dumps(ordinary_bank(r,m,b,731047+31*r+5*m+b),separators=(',',':')))
 print('PASS')
