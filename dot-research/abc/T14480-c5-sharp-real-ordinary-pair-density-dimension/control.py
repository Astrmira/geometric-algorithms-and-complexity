#!/usr/bin/env python3
"""Exact pair balls for quadratic graph and compact moment-curve x sphere stocks."""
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
def rankmod(rows,p):
 A=[]
 for row in rows:
  D=math.lcm(*(x.denominator if isinstance(x,F) else 1 for x in row))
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
def lifted(P):
 return [[F(1),*x,norm(x)] for x in P]
def check_full(P):
 L=lifted(P);N=len(L[0])
 assert len(P)==N
 assert all(rankmod(L,p)==N for p in (1000000007,1000000009))
 return N
def sphere(v):
 D=1+norm(v);return tuple(2*x/D for x in v)+((1-norm(v))/D,)
def moment_bank(b,seed):
 R=random.Random(seed)
 d=3 if not b else b+4;n=d+2
 # distinct rational t in (-1,1) and arbitrary rational unit sphere values
 ts=R.sample(range(-80,81),n);ts=[F(x,100) for x in ts]
 Z=[sphere(tuple(F(R.randint(-6,6),5) for _ in range(b))) if b else () for _ in ts]
 assert all(norm(z)==1 if b else norm(z)==0 for z in Z)
 P=[(t,t*t,t**3,*z) for t,z in zip(ts,Z)]
 check_full(P)
 maxR=F(0);max_norm=F(0);count=0
 for i,j in combinations(range(n),2):
  a,c=ts[i],ts[j];s=a+c;p=a*c
  Po=pmul(pmul([-a,1],[-a,1]),pmul([-c,1],[-c,1]))
  Qu=[1+3*s*s-2*p,2*s,1]
  H=[0,0,1,0,1,0,1]
  H=[F(x)-y for x,y in zip(H,pmul(Po,Qu))]
  assert H[4:]==[0,0,0]
  C=tuple(x/2 for x in H[1:4])+(F(0),)*len(Z[0])
  R2=norm(C)+H[0]+(1 if b else 0)
  assert R2>0
  pp=[]
  for t,x in zip(ts,P):
   v=norm(sub(x,C))-R2
   assert v==poly(Po,t)*poly(Qu,t);pp.append(v)
  assert all(v==0 if k in (i,j) else v>0 for k,v in enumerate(pp))
  mar=min(F(1),min(v for k,v in enumerate(pp) if k not in (i,j))/2)
  assert all(v-mar<0 if k in (i,j) else v-mar>0 for k,v in enumerate(pp))
  assert R2+mar<200**2
  maxR=max(maxR,R2+mar);max_norm=max(max_norm,norm(C));count+=n
 return {'kind':'moment_sphere' if b else 'moment','b':b,'d':d,'k':b+1,'n':n,'pairs':n*(n-1)//2,'powers':count,'maximum_squared_ball_radius':str(maxR),'maximum_squared_center':str(max_norm),'seed':seed}
def line(a,b):
 return (a[1]-b[1],b[0]-a[0],a[0]*b[1]-b[0]*a[1])
def leval(l,t):return l[0]*t[0]+l[1]*t[1]+l[2]
def graph_bank(b,seed):
 R=random.Random(seed)
 d=b+5;n=d+2;T=[]
 while len(T)<n:
  t=tuple(F(R.randint(-30,30),10) for _ in range(2))
  if t in T or any(leval(line(a,c),t)==0 for a,c in combinations(T,2)):continue
  T.append(t)
 P=[(t[0],t[1],*(F(R.randint(-20,20),10) for _ in range(b)),t[0]**2,t[0]*t[1],t[1]**2) for t in T]
 check_full(P);count=0;maxR=F(0)
 for i,j in combinations(range(n),2):
  a,c,h=line(T[i],T[j])
  L=(2*a*h,2*c*h,*([F(0)]*b),a*a,2*a*c,c*c)
  sig=[leval((a,c,h),t)**2 for t in T]
  assert sig==[dot(L,x)+h*h for x in P]
  assert all(v==0 if k in (i,j) else v>0 for k,v in enumerate(sig))
  M=1+max(norm(P[i]),norm(P[j]));delta=min(v for k,v in enumerate(sig) if k not in (i,j));eps=delta/(2*M)
  C=tuple(-l/(2*eps) for l in L);R2=norm(C)-h*h/eps+M
  assert R2>0
  pp=[norm(sub(x,C))-R2 for x in P]
  assert pp==[v/eps+norm(x)-M for v,x in zip(sig,P)]
  assert all(v<0 if k in (i,j) else v>0 for k,v in enumerate(pp))
  count+=n;maxR=max(maxR,R2)
 return {'kind':'quadratic_graph','b':b,'d':d,'k':b+2,'n':n,'pairs':n*(n-1)//2,'powers':count,'maximum_squared_ball_radius':str(maxR),'seed':seed}
if __name__=='__main__':
 for kind,b in [(0,0),(0,1),(0,2),(0,4),(0,8),(1,0),(1,3),(1,7)]:
  for trial in range(100):
   seed=80911+7919*trial+31*b+kind
   try:res=(graph_bank if kind else moment_bank)(b,seed)
   except AssertionError:continue
   print('CHECK '+json.dumps(res,separators=(',',':')));break
  else:raise RuntimeError((kind,b))
 print('PASS')
