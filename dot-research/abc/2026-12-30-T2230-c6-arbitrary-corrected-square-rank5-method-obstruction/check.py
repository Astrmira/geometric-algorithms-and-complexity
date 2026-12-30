#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter
from random import Random
import json
def rank(A):
 A=[list(map(F,r)) for r in A];z=0
 for c in range(len(A[0])):
  j=next((i for i in range(z,len(A)) if A[i][c]),None)
  if j is None:continue
  A[z],A[j]=A[j],A[z];v=A[z][c];A[z]=[x/v for x in A[z]]
  for i in range(z+1,len(A)):
   if A[i][c]:
    a=A[i][c];A[i]=[x-a*y for x,y in zip(A[i],A[z])]
  z+=1
  if z==len(A):break
 return z
def score(p,L):
 x,u,v=p;a,b=L;t=a*x+b
 return (t-u)*(t-v)
def site(p):
 x,u,v=p;y=(u+v)/2
 return (1,x,y,x*x,x*y,u*v)
def test(L):
 a,b=L;return (1,a,b,a*a,a*b,b*b)
def cover(P,dx,cx):
 H=set()
 for x in sorted(set(p[0]for p in P)):
  fs=[i for i,p in enumerate(P)if p[0]==x];d=dx(x);c=cx(x)
  if d>0:
   for sign in (-1,1):
    ids=[i for i in fs if sign*(P[i][1]+c)>0]
    if ids:
     k=min(ids,key=lambda i:P[i][1]);assert P[k][2]==max(P[i][2]for i in ids);H.add(k)
  elif d<0:H.update([min(fs,key=lambda i:P[i][1]),max(fs,key=lambda i:P[i][2])])
  else:
   if any(P[i][1]+c<0 for i in fs):H.add(min(fs,key=lambda i:P[i][1]))
   if any(P[i][2]+c>0 for i in fs):H.add(max(fs,key=lambda i:P[i][2]))
   if not H.intersection(fs):H.add(fs[0])
  assert len(H.intersection(fs))<=2
 return H
def main():
 rng=Random(9277);st=Counter()
 for rep in range(12):
  coeff=[(0,0,0),(0,1,0),(0,0,1),(-4,0,1),(1,0,-1),(4,0,0)][rep%6]
  dx=lambda x:sum(F(coeff[j])*x**j for j in range(3))
  c0,c1=F(rng.randint(-4,4)),F(rng.randint(-3,3),3);cx=lambda x:c0+c1*x
  P=[]
  for x in map(F,range(-3,4)):
   d=dx(x);c=cx(x);vls=[]
   if d:
    for z in rng.sample(range(1,15),3):
     for s in [-1,1]:
      u,v=sorted([F(s*z,3),d/F(s*z,3)]);vls.append((u-c,v-c))
   else:
    for z in range(-4,5):vls.append(tuple(sorted((-c,F(z)-c))))
   P+=sorted(set((x,u,v)for u,v in vls))
   st["positive_fibers" if d>0 else "negative_fibers" if d<0 else "zero_fibers"]+=1
  H=cover(P,dx,cx);assert len(H)<=14
  A=[site(p)for p in P];assert rank(A)<=5
  endpoints=sorted(set((x,z)for x,u,v in P for z in [u,v]));cand=set()
  for (x,y),(X,Y) in combinations(endpoints,2):
   if x!=X:
    a=(Y-y)/(X-x);cand.add((a,y-a*x))
  for x,y in endpoints:
   for a in map(F,[-2,-1,0,1,2]):cand.add((a,y-a*x))
  st["endpoint_defined_candidate_lines"]+=len(cand);Ls=[]
  for L in sorted(cand):
   row=[score(p,L)for p in P];st["physical_score_checks"]+=len(row)
   if min(row)<0:continue
   zero={i for i,z in enumerate(row)if z==0}
   if zero:
    assert H&zero
    for x in set(P[i][0]for i in zero):
     assert any(i in H and P[i][0]==x for i in zero)
    st["nonempty_contact_sets"]+=1;st["contact_incidences"]+=len(zero)
   Ls.append(L)
  Ls+=list(product(map(F,[-5,0,5]),map(F,[1000,1001,1002])))
  assert rank([test(L)for L in Ls])==6
  assert rank([[score(p,L)for L in Ls]for p in P])==rank(A)<=5
  st["site_banks"]+=1;st["site_labels"]+=len(P);st["fiber_transversal_labels"]+=len(H)
 for mode in [0,1]:
  if mode==0:Ls=sorted(set((F(a),F(a*a))for a in range(-7,8)));bases=[]
  else:
   Ls=sorted(set([(F(a),F(0))for a in range(-5,6)]+[(F(a,2),F(2)-F(6)*F(a,2))for a in range(-5,7)]));bases=[(F(0),F(0)),(F(6),F(2))]
  P=[]
  for x in map(F,range(-4,10)):
   ys=sorted(set(a*x+b for a,b in Ls));P += [(x,u,v)for u,v in zip(ys,ys[1:])]
  H=set()
  for x,z in bases:
   k=next((i for i,p in enumerate(P)if p[0]==x and z in p[1:]),None)
   if k is not None:H.add(k)
  assert len(H)<=2 and rank([test(L)for L in Ls])<6
  rows=[[score(p,L)for L in Ls]for p in P]
  assert min(min(r)for r in rows)>=0 and rank(rows)<=5
  left=set(range(len(Ls)))-{j for i in H for j,z in enumerate(rows[i])if z==0}
  assert max((sum(rows[i][j]==0 for j in left)for i in range(len(P))),default=0)<=4
  st["dual_banks"]+=1;st["dual_labels"]+=len(P);st["dual_test_lines"]+=len(Ls)
  st["dual_actual_score_checks"]+=len(P)*len(Ls)
  st["dual_surviving_incidences"]+=sum(rows[i][j]==0 for i in range(len(P))for j in left)
 print(json.dumps(dict(st),indent=2))
if __name__=="__main__":main()
