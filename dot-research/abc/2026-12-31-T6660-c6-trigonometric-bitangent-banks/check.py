#!/usr/bin/env python3
"""Exact same-template reciprocal bank on a rational trigonometric sphere."""
from fractions import Fraction as Q
from itertools import combinations,product
from math import gcd,lcm
from random import Random
import json
rng=Random(9963)
def det(A):
 n=len(A);M=[list(a) for a in A];den=1;sg=1
 for k in range(n-1):
  i=next((i for i in range(k,n) if M[i][k]),None)
  if i is None:return 0
  if i!=k:M[i],M[k]=M[k],M[i];sg=-sg
  p=M[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    v=M[i][j]*p-M[i][k]*M[k][j];assert v%den==0
    M[i][j]=v//den
   M[i][k]=0
  den=p
 return sg*M[-1][-1]
def ints(r):
 r=list(map(Q,r));D=lcm(*(x.denominator for x in r));a=[int(D*x) for x in r];g=gcd(*a)
 return [x//g for x in a]
def cof(A):
 n=len(A)+1;return tuple((-1)**j*det([a[:j]+a[j+1:] for a in A]) for j in range(n))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(a,c):return tuple(c*x for x in a)
def r(u):return((1-u*u)/(1+u*u),2*u/(1+u*u))
def frame(u):
 c,s=r(u);C=c*c-s*s;S=2*c*s
 def R(v):
  x,y,z,w=v;return(c*x-s*y,s*x+c*y,C*z-S*w,S*z+C*w)
 return R
EC=(1,0,-1,0);ES=(0,2,0,-1);VP=(0,1,0,2);P0=(1,0,1,0)
def phys(u,x,y,z,e):
 R=frame(u);p=R(P0);w=R(add(mul(VP,e*x),mul(add(mul(EC,Q(3,4)*x*x+y),mul(ES,z)),e*e)))
 assert dot(p,w)==0
 d=dot(w,w)/8
 return mul(add(mul(p,1-d),w),1/(1+d))
def H(x,y,z,t):return x*x+(1-5*t*t)*y/2-5*t*z
def hullpairs(X,h):
 G=set();tests=0
 for a,b in combinations(range(len(X)),2):
  ds=[(h[j]-h[a])*(X[b]-X[a])-(h[b]-h[a])*(X[j]-X[a]) for j in range(len(X)) if j not in (a,b)]
  tests+=len(ds)
  if not all(ds):return None,tests
  if min(ds)>0:G.add((a,b))
 return G,tests
def actual_hull_edges(V):
 A=[ints([1,*v]) for v in V];G=set();F=0
 for I in combinations(range(len(V)),3):
  n=cof([A[i] for i in I]);assert any(n)
  S=[dot(n,a) for a in A];assert all(S[i]==0 for i in I)
  assert all(S[i]!=0 for i in range(len(A)) if i not in I)
  if min(S)==0 or max(S)==0:G.update(combinations(I,2));F+=1
 return G,F
def facets(P):
 A=[ints([1,*p]) for p in P];F=set();outs=0
 for I in combinations(range(len(P)),4):
  n=cof([A[i] for i in I]);assert any(n)
  S=[dot(n,a) for a in A];assert all(S[i]==0 for i in I)
  if not all(S[i]!=0 for i in range(len(A)) if i not in I):return None,outs
  outs+=len(A)-4
  if min(S)==0 or max(S)==0:F.add(I)
 return F,outs
for bank,(U,k) in enumerate([([Q(-1,2),Q(1,3),Q(1)],6),([Q(-3,4),Q(-1,5),Q(1,4),Q(3,4)],5),([Q(-2),Q(-1),Q(1,3),Q(3,2)],6),([Q(-1,4),Q(0),Q(1,5),Q(2,3),Q(2)],5)]):
 X=list(map(Q,range(1,k+1)))
 ts={(i,j):(1+u*v)/(v-u) for (i,u),(j,v) in combinations(enumerate(U),2)}
 for attempt in range(1,101):
  Y=[Q(rng.randint(-20,20),17) for _ in X];Z=[Q(rng.randint(-30,30),11) for _ in X]
  V=list(zip(X,[x*x for x in X],Y))
  if not all(det([ints([1,*V[i]]) for i in I]) for I in combinations(range(k),4)):continue
  EG,preced=actual_hull_edges(V);pred=set();same=set();ct=0;ok=True;avg=0
  for (i,j),t in ts.items():
   h1=[H(x,y,z,t) for x,y,z in zip(X,Y,Z)];h2=[H(x,y,z,-t) for x,y,z in zip(X,Y,Z)]
   g1,c1=hullpairs(X,h1);g2,c2=hullpairs(X,h2);ct+=c1+c2
   if g1 is None or g2 is None:ok=False;break
   for p,q in product(g1,g2):
    tetra=tuple(sorted([i*k+b for b in p]+[j*k+b for b in q]));pred.add(tetra)
    if p==q:
     assert p in EG;same.add(tetra)
     a,b=p
     E=[(u+v)/2 for u,v in zip(h1,h2)]
     for l in range(k):
      if l in p:continue
      assert (E[l]-E[a])*(X[b]-X[a])>(E[b]-E[a])*(X[l]-X[a]);avg+=1
  if ok:break
 else:raise RuntimeError("generic heights failed")
 for ex in (14,20,26,32,38):
  P=[phys(u,x,y,z,Q(1,2**ex)) for u in U for x,y,z in zip(X,Y,Z)]
  assert len(set(P))==len(P) and all(dot(p,p)==2 for p in P)
  F,outs=facets(P)
  if F is None:continue
  actual={T for T in F if len({i//k for i in T})==2 and all(sum(i//k==j for i in T)==2 for j in {i//k for i in T})}
  if actual!=pred:continue
  AS=set()
  for T in actual:
   i,j=sorted({b//k for b in T});a=tuple(sorted(l%k for l in T if l//k==i));b=tuple(sorted(l%k for l in T if l//k==j))
   if a==b:AS.add(T);assert a in EG
  assert AS==same
  print(json.dumps(dict(bank=bank,macro_count=len(U),k=k,vertices=len(P),eps_exp=ex,coeff_attempt=attempt,even_hull_edges=len(EG),even_hull_faces=preced,local_residual_tests=ct,
    predicted_22=len(pred),actual_22=len(actual),same_index=len(AS),different_pairs=len(actual)-len(AS),average_strict_residuals=avg,actual_facets=len(F),outsider_signs=outs),sort_keys=True),flush=True)
  break
 else:raise RuntimeError("failed physical catalogue equality")
