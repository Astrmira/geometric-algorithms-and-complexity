#!/usr/bin/env python3
"""Exact integer audit of marked ball-spectrum / sampled Delaunay identity."""
from itertools import combinations
from math import comb, prod
import random, json, hashlib
from collections import Counter
def det(A):
 A=[list(r) for r in A]; n=len(A); sign=1; den=1
 if not n:return 1
 for k in range(n-1):
  i=next((i for i in range(k,n) if A[i][k]),None)
  if i is None:return 0
  if i!=k:A[i],A[k]=A[k],A[i];sign=-sign
  p=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    t=A[i][j]*p-A[i][k]*A[k][j]; assert t%den==0; A[i][j]=t//den
   A[i][k]=0
  den=p
 return sign*A[-1][-1]
def mask(I):return sum(1<<i for i in I)
def subs(S):
 a=S
 while True:
  yield a
  if a==0:break
  a=(a-1)&S
def labels(S):return [i for i in range(S.bit_length()) if S>>i&1]

def contact_bank(P):
 d=len(P[0]);n=len(P);A=[[1]+p for p in P];B=[a+[sum(x*x for x in p)] for a,p in zip(A,P)]
 contacts={}
 for C in combinations(range(n),d+1):
  c=mask(C);rows=[A[i] for i in C];v=det(rows)
  if not v:return None
  rows=[B[i] for i in C];inside=0
  for j in range(n):
   if c>>j&1:continue
   q=det(rows+[B[j]])*v
   if not q:return None
   if q<0:inside|=1<<j
  contacts[c]=inside
 return contacts

from fractions import Fraction as Fr
from math import lcm
def traces(co):return {I|a for C,I in co.items() for a in subs(C)}
def invQ(P,x):
 R=[]
 for p in P:
  v=[a-b for a,b in zip(p,x)];s=sum(a*a for a in v)
  R.append([Fr(a,s) for a in v])
 return R
def halfspace_traces(Q):
 # exact strict sign patterns z_i·u>1, origin excluded;
 # use vertex equations on any triple, all normals independent in GP.
 n=len(Q);D=lcm(*(x.denominator for p in Q for x in p));A=[[int(x*D) for x in p] for p in Q]
 T=set();nv=0
 for J in combinations(range(n),3):
  M=[A[j] for j in J];v=det(M);assert v
  # solve M u = D, Cramer's rule
  N=[det([[D if k==i else R[k] for k in range(3)] for R in M]) for i in range(3)]
  I=mask(j for j in range(n) if (sum(a*b for a,b in zip(A[j],N))-D*v)*v>0)
  assert all((sum(a*b for a,b in zip(A[j],N))-D*v) for j in range(n) if j not in J)
  C=mask(J);assert not I&C
  T.update(I|a for a in subs(C));nv+=1
 return T,nv,A,D
def run_one(P,x):
 n=len(P);co=contact_bank(P);C=contact_bank(P+[x]);assert co and C
 T=traces(co);U=traces(C);vbit=1<<n
 split={a for a in T if a in U and (a|vbit) in U}
 forced={a for a in T if a not in U and (a|vbit) in U}
 assert all(a in U or (a|vbit) in U for a in T)
 assert {a&~vbit for a in U}==T
 Q=invQ(P,x);S,nv,A,D=halfspace_traces(Q);assert S==split
 Qfull=A+[[0,0,0]]
 L=contact_bank(Qfull);assert L
 whole=(1<<(n+1))-1
 # upper sphere exact simplex contacts: all other stock inside.
 F={a for C,I in L.items() if C|I==whole for a in subs(C)}
 up_e={a for a in F if a.bit_count()==2};up_t={a for a in F if a.bit_count()==3}
 h=sum(1<<i in F for i in range(n+1));e=len(up_e);f2=len(up_t)
 assert f2==2*e-3*h+4
 UU=[sum(a.bit_count()==k for a in forced) for k in range(5)]
 VV=[sum(a.bit_count()==k for a in split) for k in range(5)]
 for a in forced:
  if a.bit_count()==2:assert a in up_e
 for a in up_t:
  if a&vbit:continue
  assert a in U or (a|vbit) in U
  assert (a|vbit) in U
 link=sum(bool(a&vbit) for a in up_t);assert link<=3*n
 assert UU[3]+VV[3]>=f2-link
 old=[sum(a.bit_count()==k for a in T) for k in range(n+1)]
 new=[sum(a.bit_count()==k for a in U) for k in range(n+2)]
 for k in range(1,5):assert new[k]-old[k]==UU[k-1]-UU[k]+VV[k-1]
 assert new[3]-old[3]<=-UU[2]+6*n-1+VV[2]+VV[3]
 return dict(P=P,x=x,n=n,old=old,new=new,forced_shallow=UU,split_shallow=VV,split_all=len(split),inversion_denominator=str(D),halfspace_contact_vertices=nv,upper_hull=h,upper_edges=e,upper_triangles=f2,upper_triangles_at_origin=link)
def run():
 rng=random.Random(3131237);out=[]
 for n in (5,7,9,11,13):
  for i in range(6):
   while True:
    P=[[rng.randrange(-15,16) for j in range(3)] for k in range(n)]
    x=[rng.randrange(-15,16) for j in range(3)]
    if contact_bank(P+[x]) is not None:break
   out.append(run_one(P,x))
 for n in (6,9,12):
  P=[[t,t*t,t*t*t] for t in range(1,n+1)]
  for i in range(3):
   while True:
    x=[rng.randrange(-30,31) for j in range(3)]
    if contact_bank(P+[x]) is not None:break
   out.append(run_one(P,x))
 print(json.dumps(dict(records=out,totals={k:sum(r[k] for r in out) for k in ('split_all','halfspace_contact_vertices','upper_edges','upper_triangles','upper_triangles_at_origin')},forced_shallow=[sum(r['forced_shallow'][i] for r in out) for i in range(5)],split_shallow=[sum(r['split_shallow'][i] for r in out) for i in range(5)]),sort_keys=True,separators=(',',':')))
 print('PASS',len(out))
if __name__=='__main__':run()

