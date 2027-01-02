"""Exact rational fixed-coordinate two-point extension by direction sectors."""
from fractions import Fraction as F
from itertools import combinations,product
from functools import cmp_to_key
from math import gcd,lcm

def sgn(x):return (x>0)-(x<0)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def scale(a,t):return tuple(t*x for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def perp(a):return (-a[1],a[0])
def line(a,b):
 n=perp(sub(b,a));return (*n,-dot(n,a))
def ev(l,p):return dot(l[:2],p)+l[2]
def mean(X):return tuple(sum(x)/len(X)for x in zip(*X))
def hull(X):
 X=sorted(set(X));assert len(X)>=3
 def half(Y):
  H=[]
  for p in Y:
   while len(H)>1 and det(H[-2],H[-1],p)<=0:H.pop()
   H.append(p)
  return H
 L=half(X)[:-1]+half(X[::-1])[:-1]
 return L if len(L)>=3 else []
def clip(P,l):
 if not P:return []
 Q=[]
 for a,b in zip(P,P[1:]+P[:1]):
  va,vb=ev(l,a),ev(l,b)
  if va>=0:Q.append(a)
  if va*vb<0:Q.append(add(a,scale(sub(b,a),va/(va-vb))))
 Q=list(dict.fromkeys(Q))
 return hull(Q) if len(Q)>=3 else []
def cell(X,H,s):
 C=H[:]
 for (a,b),w in zip(combinations(X,2),s):
  C=clip(C,scale(line(a,b),w))
  if not C:return []
 p=mean(C);assert all(sgn(det(a,b,p))==w for (a,b),w in zip(combinations(X,2),s))
 return C

def ray(v):
 D=lcm(*(F(a).denominator for a in v));w=[int(a*D)for a in v];g=gcd(*w);assert g>0;return tuple(a//g for a in w)
def rayorder(R):
 def hemi(a):return 0 if a[1]>0 or(a[1]==0 and a[0]>0)else 1
 def cmp(a,b):return hemi(a)-hemi(b) if hemi(a)!=hemi(b)else -sgn(cross(a,b))
 return sorted(set(ray(r)for r in R),key=cmp_to_key(cmp))
AX=((1,0),(0,1),(-1,0),(0,-1))
def sectors(A,B):
 R=list(AX)
 for C in (A,B):
  for a,b in zip(C,C[1:]+C[:1]):
   r=perp(sub(b,a));R.extend((r,scale(r,-1)))
 R=rayorder(R)
 for r,s in zip(R,R[1:]+R[:1]):
  assert cross(r,s)>0;yield r,s

def strict_direction(K):
 """n·v>0 all v in K. Exact 2D LP using one positive normalization."""
 if not K:return (F(1),F(0))
 if any(v==(0,0)for v in K):return None
 w=K[0];n0=scale(w,F(1,dot(w,w)));q=perp(w);lo=hi=None
 for v in K:
  a,b=dot(q,v),dot(n0,v)
  if a>0:
   c=-b/a;lo=c if lo is None else max(lo,c)
  elif a<0:
   c=-b/a;hi=c if hi is None else min(hi,c)
  elif b<=0:return None
 if lo is not None and hi is not None and lo>=hi:return None
 t=(lo+hi)/2 if lo is not None and hi is not None else lo+1 if lo is not None else hi-1 if hi is not None else F(0)
 n=add(n0,scale(q,t));assert all(dot(n,v)>0 for v in K);return n

def section(C,n,t):
 W=[]
 for a,b in zip(C,C[1:]+C[:1]):
  u,v=dot(n,a)-t,dot(n,b)-t
  if u==0:W.append(a)
  if u*v<0:W.append(add(a,scale(sub(b,a),u/(u-v))))
 W=list(set(W));d=(n[1],-n[0]);A,B=min(W,key=lambda x:dot(d,x)),max(W,key=lambda x:dot(d,x));assert A!=B
 return A,B

def solve_cells(X,A,B,sx,sy,sp):
 """Returns actual witnesses, or None iff infeasible, for fixed open cells A,B in conv(X)."""
 if not A or not B:return None
 assert len(sp)==len(X)and set(sp)<=set((-1,1))
 L=[x for x,t in zip(X,sp)if t<0];U=[x for x,t in zip(X,sp)if t>0]
 ordvec=None
 if sx!=sy:
  # derivative of the old-pair separating line along d=(ny,-nx) equals -n·(b-a).
  i=next(i for i,(p,q)in enumerate(zip(sx,sy))if p!=q);a,b=list(combinations(X,2))[i];ordvec=scale(sub(a,b),sy[i])
 for r,s in sectors(A,B):
  mid=add(r,s);lo=L+[min(C,key=lambda p:dot(mid,p))for C in(A,B)];hi=U+[max(C,key=lambda p:dot(mid,p))for C in(A,B)]
  K=[perp(r),scale(perp(s),-1)]+[sub(b,a)for a in lo for b in hi]
  if ordvec is not None:K.append(ordvec)
  n=strict_direction(K)
  if n is None:continue
  t=(max(dot(n,a)for a in lo)+min(dot(n,b)for b in hi))/2
  a,b=section(A,n,t);c,d=section(B,n,t)
  if sx==sy:x=add(scale(a,F(2,3)),scale(b,F(1,3)));y=add(scale(a,F(1,3)),scale(b,F(2,3)))
  else:x=mean([a,b]);y=mean([c,d])
  assert x!=y and all(sgn(det(a,b,x))==p and sgn(det(a,b,y))==q for (a,b),p,q in zip(combinations(X,2),sx,sy)) and all(q==0 or sgn(det(p,x,y))==q for p,q in zip(X,sp))
  return x,y
 return None

def solve(X,sx,sy,sp):
 X=[tuple(map(F,p))for p in X];H=hull(X)
 return solve_cells(X,cell(X,H,sx),cell(X,H,sy),sx,sy,sp)

def all_cells(X):
 C=[((),hull(X))]
 for a,b in combinations(X,2):
  l=line(a,b);D=[]
  for s,H in C:
   for w in (-1,1):
    G=clip(H,scale(l,w))
    if G:D.append((s+(w,),G))
  C=D
 return C

def convex_vertices(X):
 X=sorted(set(X))
 if len(X)<=2:return X
 H=hull(X)
 return H if H else [X[0],X[-1]]
def angle_cmp(a,b):
 def hemi(a):return 0 if a[1]>0 or(a[1]==0 and a[0]>0)else 1
 return hemi(a)-hemi(b) if hemi(a)!=hemi(b)else -sgn(cross(a,b))
def support(C):
 """Edge-normal fan, generic-direction maximum query in O(log vertices)."""
 if len(C)<=2:return lambda n:max(C,key=lambda x:dot(n,x))
 R=[(ray(scale(perp(sub(b,a)),-1)),a)for a,b in zip(C,C[1:]+C[:1])];R.sort(key=cmp_to_key(lambda a,b:angle_cmp(a[0],b[0])))
 def maxpt(n):
  l,r=0,len(R)
  while l<r:
   m=(l+r)//2
   if angle_cmp(R[m][0],n)<=0:l=m+1
   else:r=m
  return R[l%len(R)][1]
 return maxpt

def fast_cells(X,A,B,sx,sy,sp):
 if not A or not B:return None
 L=convex_vertices([x for x,t in zip(X,sp)if t<0]);U=convex_vertices([x for x,t in zip(X,sp)if t>0]);C=[A,B,L,U];Sup=[support(T)if T else None for T in C];R=list(AX)
 for T in C:
  if len(T)<=1:continue
  for a,b in zip(T,T[1:]+T[:1]):
   r=perp(sub(b,a));R.extend((r,scale(r,-1)))
 R=rayorder(R);ordvec=None
 if sx!=sy:
  i=next(i for i,(p,q)in enumerate(zip(sx,sy))if p!=q);a,b=list(combinations(X,2))[i];ordvec=scale(sub(a,b),sy[i])
 for r,s in zip(R,R[1:]+R[:1]):
  assert cross(r,s)>0;mid=add(r,s);m=scale(mid,-1);lo=[Sup[i](m)for i in (0,1)];hi=[Sup[i](mid)for i in (0,1)]
  if L:lo.append(Sup[2](mid))
  if U:hi.append(Sup[3](m))
  K=[perp(r),scale(perp(s),-1)]+[sub(b,a)for a in lo for b in hi]
  if ordvec is not None:K.append(ordvec)
  n=strict_direction(K)
  if n is None:continue
  t=(max(dot(n,a)for a in lo)+min(dot(n,b)for b in hi))/2
  a,b=section(A,n,t);c,d=section(B,n,t)
  if sx==sy:x=add(scale(a,F(2,3)),scale(b,F(1,3)));y=add(scale(a,F(1,3)),scale(b,F(2,3)))
  else:x=mean([a,b]);y=mean([c,d])
  assert x!=y and all(sgn(det(a,b,x))==p and sgn(det(a,b,y))==q for (a,b),p,q in zip(combinations(X,2),sx,sy)) and all(q==0 or sgn(det(p,x,y))==q for p,q in zip(X,sp))
  return x,y
 return None
