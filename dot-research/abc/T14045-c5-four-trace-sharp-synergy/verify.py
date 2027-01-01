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
from math import isqrt
def line_patterns(A):
 # rows (a,b,t): positive precisely a*x+b*y>t
 n=len(A);patterns={}
 for i,j in combinations(range(n),2):
  a,b,t=A[i];c,d,u=A[j];D=a*d-b*c;assert D
  x=Fr(t*d-b*u,D);y=Fr(a*u-t*c,D)
  val=[a1*x+b1*y-t1 for a1,b1,t1 in A]
  assert all(val[k] for k in range(n) if k not in (i,j))
  old=mask(k for k in range(n) if val[k]>0)
  for si in (-1,1):
   for sj in (-1,1):
    v=Fr(si*d-b*sj,D);w=Fr(a*sj-si*c,D)
    step=Fr(1)
    for k,(a1,b1,t1) in enumerate(A):
     if k in (i,j):continue
     q=a1*v+b1*w
     if q:step=min(step,abs(val[k])/(2*abs(q)))
    p=x+step*v;q=y+step*w
    T=mask(k for k,(a1,b1,t1) in enumerate(A) if a1*p+b1*q>t1)
    assert all(a1*p+b1*q!=t1 for a1,b1,t1 in A)
    assert T==old|((1<<i) if si>0 else 0)|((1<<j) if sj>0 else 0)
    patterns.setdefault(T,(p,q))
 return patterns
def counts(patterns,n):
 assert 0 not in patterns
 R=mask(i for i in range(n) if 1<<i in patterns)
 S=sorted(x for x in patterns if x.bit_count()==2 and not x&R)
 return R,S
def physical(A,r,s,rng):
 n=len(A);target=line_patterns(A);R,S=counts(target,n)
 assert R.bit_count()==r and len(S)==s
 D=10**12;K=10**6
 for zzz in range(200):
  P=[[0,0,-D],[0,0,D]]
  for a,b,t in A:
   x=K*a;y=K*b
   z=isqrt(D*D+2*D*K*t-x*x-y*y)+rng.randrange(-20,21)
   P.append([x,y,z])
  co=contact_bank(P)
  if co is None:continue
  L=[(2*x,2*y,x*x+y*y+z*z-D*D) for x,y,z in P[2:]]
  try:pats=line_patterns(L)
  except AssertionError:continue
  if set(pats)==set(target):break
 else:raise AssertionError('physical construction fails')
 r2,s2=counts(pats,n);assert (r2,s2)==(R,S)
 witnesses=[]
 for T in sorted([1<<i for i in labels(R)]+S):
  x,y=pats[T];rho=x*x+y*y+D*D
  pos=[]
  for i,(px,py,pz) in enumerate(P):
   power=(px-x)**2+(py-y)**2+pz*pz-rho
   if i<2:assert not power
   else:
    assert power and (power<0)==bool(T>>(i-2)&1)
    if power<0:pos.append(i)
  witnesses.append(dict(inside=pos,center=[str(x),str(y),'0'],radius_squared=str(rho)))
 # Physical pair missing and all repair labels derive from actual Delaunay tetra.
 U=(1<<len(P))-1
 def faces(T):
  return set(subs(T)) if T.bit_count()<=4 else {a for C,I in co.items() if C&T==C and not I&T for a in subs(C)}
 assert 3 not in faces(U)
 physR=mask(i for i in range(2,len(P)) if 3 in faces(U^(1<<i)))
 physS=[mask(J) for J in combinations(range(2,len(P)),2) if not mask(J)&physR and 3 in faces(U^mask(J))]
 assert physR==R<<2 and sorted(physS)==[x<<2 for x in S]
 return dict(P=P,line_rows=A,denominator=D,physical_equal_plane_rows=[list(map(str,row)) for row in L],patterns=sorted(target),repair=labels(physR),synergy=[labels(x) for x in sorted(physS)],witnesses=witnesses)
def audit(P,co):
 n=len(P);U=(1<<n)-1
 def f(T):
  if T.bit_count()<=4:return set(subs(T))
  return {a for C,I in co.items() if C&T==C and not I&T for a in subs(C)}
 F=f(U);fv=[f(U^(1<<v)) for v in range(n)];fvv={J:f(U^mask(J)) for J in combinations(range(n),2)}
 edges={a for a in F if a.bit_count()==2};tri={a for a in F if a.bit_count()==3};f3=sum(a.bit_count()==4 for a in F)
 Eall={mask(J) for J in combinations(range(n),2)};Tall={mask(J) for J in combinations(range(n),3)}
 R=0;R2=0;sy=0;rs=Counter();delta=len(Eall-edges)
 for e in Eall-edges:
  r=mask(v for v in range(n) if not e>>v&1 and e in fv[v]);sz=r.bit_count()
  ss=sum(not mask(J)&(e|r) and e in fvv[J] for J in fvv)
  assert sz<=3 and ss<=[6,3,1,0][sz]
  assert sum(not (mask(J)&e) and e in fvv[J] for J in fvv)==(n-3)*sz-comb(sz,2)+ss
  R+=sz;R2+=comb(sz,2);sy+=ss;rs[sz]+=1
 rt=sum(sum(not T>>v&1 and T in fv[v] for v in range(n)) for T in Tall-tri)
 trace={I|a for C,I in co.items() for a in subs(C)}
 b3=sum(a.bit_count()==3 for a in trace);b4=sum(a.bit_count()==4 for a in trace)
 assert b3==len(tri)+R and b4==f3+rt-R2+sy
 def hull(T):
  if T.bit_count()<=3:return T
  A=[[1]+p for p in P];h=0
  for J in combinations(labels(T),3):
   c=mask(J);rows=[A[i] for i in J]
   if len({det(rows+[A[i]])>0 for i in labels(T^c)})==1:h|=c
  return h
 h=hull(U).bit_count();G=sum((hull(U^(1<<v))&~hull(U)).bit_count() for v in range(n));e=len(edges);M=comb(n,2)
 assert rt==2*e+2*R-4*n-2*h-G+12
 assert b4<=6*M-3*e-R-5*n-3*h-G+15
 assert e+b3+b4<=6*M-7*n-4*h-G+19
 return dict(P=P,n=n,e=e,h=h,G=G,b3=b3,b4=b4,repair=R,repair_choose2=R2,synergy=sy,missing_tri_repair=rt,repair_hist=[rs[i] for i in range(4)],contacts=len(co),bound=6*M-3*e-R-5*n-3*h-G+15)
def run():
 rng=random.Random(996283)
 A0=[[666,746,-1972],[-924,384,-399],[-918,-397,-720],[905,-425,-95],[990,-143,748]]
 A1=[[-35,-999,719],[916,-402,381],[-928,-372,-2042],[424,906,-1248],[-1000,1,403]]
 A2=[[999,-43,118],[-679,-734,-1165],[459,888,396],[-999,-54,-633]]
 A3=[[100,0,-100],[0,100,-100],[-100,-100,-100]]
 sharp=[physical(A,r,s,rng) for A,r,s in [(A0,0,6),(A1,1,3),(A2,2,1),(A3,3,0)]]
 out=[]
 for a in sharp:
  P=a['P'];out.append(audit(P,contact_bank(P)))
 for n in range(6,13):
  for t in range(6):
   while True:
    P=[[rng.randrange(-30,31) for j in range(3)] for i in range(n)];co=contact_bank(P)
    if co is not None:break
   out.append(audit(P,co))
 print(json.dumps(dict(sharp=sharp,records=out,totals={k:sum(r[k] for r in out) for k in ('contacts','repair','repair_choose2','synergy','missing_tri_repair','b3','b4')}),sort_keys=True,separators=(',',':')))
 print('PASS',len(out))
if __name__=='__main__':run()

