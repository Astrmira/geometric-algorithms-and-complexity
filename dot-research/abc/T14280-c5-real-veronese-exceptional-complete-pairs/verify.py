#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from math import lcm
import random,json
def det(A):
 A=[list(a) for a in A];n=len(A);sign=1;den=1
 if n==0:return 1
 for k in range(n-1):
  j=next((j for j in range(k,n) if A[j][k]),None)
  if j is None:return 0
  if j!=k:A[k],A[j]=A[j],A[k];sign=-sign
  a=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    v=A[i][j]*a-A[i][k]*A[k][j];assert v%den==0;A[i][j]=v//den
   A[i][k]=0
  den=a
 return sign*A[-1][-1]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def homogeneous(u):
 x,y,z=u;D=x*x+y*y
 assert D
 return [D,x*x-y*y,2*x*y,2*x*z,2*y*z,D+4*z*z]
def phys(u):
 L=homogeneous(u)
 return tuple(F(x,L[0]) for x in L[1:5])
def audit(U,checkgp=True):
 n=len(U);P=[phys(u) for u in U];L=[homogeneous(u) for u in U]
 assert len(set(P))==n
 A=[a[:5] for a in L]
 affine=0;lift=0
 if checkgp:
  for J in combinations(range(n),5):assert det([A[j] for j in J]);affine+=1
  for J in combinations(range(n),6):assert det([L[j] for j in J]);lift+=1
 for j,p in enumerate(P):
  assert norm(p)==F(L[j][-1],L[j][0])
  assert p[0]*p[0]+p[1]*p[1]==1
  if j>0:assert U[j][0]*U[j-1][1]!=U[j][1]*U[j-1][0]
 rows=[];margin=None;powerchecks=0
 fr=lambda x:str(x)
 for i,j in combinations(range(n),2):
  a,b,c=cross(U[i],U[j]);assert c
  h1=F(a,c);h2=F(b,c);ss=h1*h1+h2*h2
  center=(-(h1*h1-h2*h2),-2*h1*h2,-2*h1,-2*h2)
  r=1+ss;assert r>0
  q=[]
  for k,p in enumerate(P):
   power=norm(tuple(x-y for x,y in zip(p,center)))-r*r
   sq_formula=F(4*(a*U[k][0]+b*U[k][1]+c*U[k][2])**2,c*c*(U[k][0]**2+U[k][1]**2))
   assert power==sq_formula
   if k in (i,j):assert power==0
   else:
    assert power>0
    margin=power if margin is None else min(margin,power)
    q.append(power)
   powerchecks+=1
  # Expansion of squared radius to get actual strict pair trace.
  delta=min(q)/2
  actual_r2=r*r+delta
  assert all((norm(tuple(x-y for x,y in zip(p,center)))<actual_r2)==(k in (i,j)) for k,p in enumerate(P))
  rows.append(dict(pair=[i,j],normal=[str(x) for x in (a,b,c)],center=list(map(fr,center)),radius=fr(r),strict_trace_radius_squared=fr(actual_r2),min_outside_power=fr(min(q))))
 return dict(n=n,U=U,P=[list(map(fr,p)) for p in P],sphere_rows=rows,affine_minors=affine,lift_minors=lift,powers=powerchecks,minimum_outside_power=fr(margin),pairs=len(rows))
def gen_grid(m,rng):
 U=[];D=10007
 for i in range(m):
  for j in range(m):
   for _ in range(10000):
    v=[D, (2*i-m+1)*D+rng.randrange(-300,301), (2*j-m+1)*D+rng.randrange(-300,301)]
    # no repeated projective angle, no-three-collinear, no affine/sphere GP failures
    if any(v[0]*u[1]==v[1]*u[0] for u in U):continue
    if any(det([a,b,v])==0 for a,b in combinations(U,2)):continue
    L=homogeneous(v);A=L[:5]
    if any(det([homogeneous(u)[:5] for u in J]+[A])==0 for J in combinations(U,4)):continue
    if any(det([homogeneous(u) for u in J]+[L])==0 for J in combinations(U,5)):continue
    U.append(v);break
   else:raise AssertionError
 return U
def run():
 rng=random.Random(31819)
 out=[]
 for m in (3,4):out.append(audit(gen_grid(m,rng)))
 # Generic rational projective vectors, not restricted to x=1 normalization.
 U=[]
 while len(U)<12:
  v=[rng.randrange(1,19),rng.randrange(-17,18),rng.randrange(-17,18)]
  if any(v[0]*u[1]==v[1]*u[0] for u in U):continue
  if any(det([a,b,v])==0 for a,b in combinations(U,2)):continue
  L=homogeneous(v)
  if any(det([homogeneous(u)[:5] for u in J]+[L[:5]])==0 for J in combinations(U,4)):continue
  if any(det([homogeneous(u) for u in J]+[L])==0 for J in combinations(U,5)):continue
  U.append(v)
 out.append(audit(U))
 print(json.dumps(dict(records=out,totals={k:sum(r[k] for r in out) for k in ('n','pairs','affine_minors','lift_minors','powers')}),sort_keys=True,separators=(',',':')))
 print('PASS',len(out))
if __name__=='__main__':run()

