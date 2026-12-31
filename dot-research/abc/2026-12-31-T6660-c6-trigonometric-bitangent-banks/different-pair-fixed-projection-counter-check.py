#!/usr/bin/env python3
"""Eight local labels defeating fixed planar projection graph covers of different 2+2 pairs."""
from fractions import Fraction as Q
from itertools import combinations
from math import lcm,gcd
import json
X=[4,5,9,10,11,13,14,15]
Y0=[14,148,-21,-154,-122,97,-27,-1]
Z0=[-180,-703,-252,91,23,535,584,357]
Y=dict(zip(X,map(Q,Y0)));Z=dict(zip(X,map(Q,Z0)))
sel=(5,10,14);plus=(10,14);minus=(5,10);t0=Q(1,37)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(a,c):return tuple(c*x for x in a)
def det(A):
 n=len(A);M=[list(map(Q,a)) for a in A];sg=Q(1)
 for k in range(n):
  i=next((i for i in range(k,n) if M[i][k]),None)
  if i is None:return Q(0)
  if i!=k:M[i],M[k]=M[k],M[i];sg=-sg
  p=M[k][k];sg*=p
  for i in range(k+1,n):
   c=M[i][k]/p
   for j in range(k+1,n):M[i][j]-=c*M[k][j]
   M[i][k]=0
 return sg
def cof(A):
 n=len(A)+1;return tuple((-1)**j*det([a[:j]+a[j+1:] for a in A]) for j in range(n))
def interp(a,b,j,L):return ((b-j)*L[a]+(j-a)*L[b])/(b-a)
def vec(a,b,j,L):return ((j-a)*(j-b),L[j]-interp(a,b,j,L))
def cert(a,b,T,L):
 R=[vec(a,b,j,L) for j in T]
 D=[det([R[(k+1)%3],R[(k+2)%3]]) for k in range(3)]
 assert min(D)>0 or max(D)<0
 # cofactor identity yields positive dependence spanning R^2
 assert all(sum(D[i]*R[i][k] for i in range(3))==0 for k in range(2))
 return D
C={
 (5,10,'Y'):(4,9,11),(5,10,'Z'):(4,9,11),
 (5,14,'Y'):(4,13,15),(5,14,'Z'):(4,9,15),
 (10,14,'Y'):(4,11,15),(10,14,'Z'):(4,9,13),
}
for (a,b,name),T in C.items():
 D=cert(a,b,T,Y if name=='Y' else Z)
 print(json.dumps({'pair':[a,b],'projection':name,'witness':T,'positive_weights':[str(abs(d)) for d in D]},sort_keys=True))
def heights(Y,Z,t):return{x:Q(x*x)+(1-5*t*t)*Y[x]/2-5*t*Z[x] for x in X}
def strict_pair(H,p):
 a,b=p;R=[H[j]-interp(a,b,j,H) for j in X if j not in p]
 assert min(R)>0;return min(R)
def frame(u):
 c=(1-u*u)/(1+u*u);s=2*u/(1+u*u);C=c*c-s*s;S=2*c*s
 def R(v):
  x,y,z,w=v;return(c*x-s*y,s*x+c*y,C*z-S*w,S*z+C*w)
 return R
EC=(1,0,-1,0);ES=(0,2,0,-1);VP=(0,1,0,2);P0=(1,0,1,0)
def phys(u,x,y,z,e):
 R=frame(u);p=R(P0);w=R(add(mul(VP,e*x),mul(add(mul(EC,Q(3,4)*x*x+y),mul(ES,z)),e*e)))
 assert dot(p,w)==0
 d=dot(w,w)/8
 return mul(add(mul(p,1-d),w),1/(1+d))
# Two original banks and two angle-compressions. Fixed extra projection
# directions are tested only at the most compressed stock, as an exact
# illustration of the general arbitrary-finite-direction limit.
directions=[(1,0),(0,1),(1,1),(1,-1),(100,1),(-3,17),(1000,-1)]
H0=heights(Y,Z,t0);H1=heights(Y,Z,-t0)
for t in (t0,Q(1,1024),Q(1,1<<20)):
 a=(1-5*t0*t0)/(1-5*t*t);b=t0/t
 YY={x:a*Y[x] for x in X};ZZ={x:b*Z[x] for x in X}
 assert heights(YY,ZZ,t)==H0 and heights(YY,ZZ,-t)==H1
 m0=strict_pair(H0,plus);m1=strict_pair(H1,minus)
 checks=0
 for d in (directions if t==Q(1,1<<20) else directions[:2]):
  L={x:d[0]*YY[x]+d[1]*ZZ[x] for x in X}
  for a0,b0 in combinations(sel,2):
   name='Y' if d[1]==0 else 'Z'
   cert(a0,b0,C[a0,b0,name],L);checks+=1
 U=[Q(0),1/t,Q(1,2)];K=40 if t!=t0 else 20;e=Q(1,2**K)
 P=[phys(u,x,YY[x],ZZ[x],e) for u in U for x in X]
 assert len(set(P))==24 and all(dot(p,p)==2 for p in P)
 T=tuple(X.index(x) for x in plus)+tuple(len(X)+X.index(x) for x in minus)
 V=[[1,*P[i]] for i in T]
 n=cof(V);assert any(n)
 signs=[dot(n,[1,*p]) for p in P];assert all(signs[i]==0 for i in T)
 outs=[s for i,s in enumerate(signs) if i not in T]
 assert min(outs)>0 or max(outs)<0
 # full dimension follows from nonzero affine cofactor plus strict outsiders.
 print(json.dumps({'t':str(t),'sphere_eps_exp':K,'vertices':24,'physical_contacts':4,'strict_outsiders':20,
   'plus_margin':str(m0),'minus_margin':str(m1),'fixed_projection_count':len(directions if t==Q(1,1<<20) else directions[:2]),
   'exact_no_edge_certificates':checks,'both_local_height_banks_identical':True},sort_keys=True))
