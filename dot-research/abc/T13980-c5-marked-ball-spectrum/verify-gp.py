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
def exact(P):
 d=len(P[0]);n=len(P);U=(1<<n)-1;A=[[1]+p for p in P];B=[a+[sum(x*x for x in p)] for a,p in zip(A,P)]
 contacts=[]
 for C in combinations(range(n),d+1):
  c=mask(C);rows=[A[i] for i in C];v=det(rows);assert v;rows=[B[i] for i in C]
  inside=0
  for j in range(n):
   if c>>j&1:continue
   q=det(rows+[B[j]])*v; assert q
   if q<0:inside|=1<<j
  contacts.append((c,inside))
 trace={I|a for C,I in contacts for a in subs(C)}
 # Every chamber closure is pointed and has a vertex. If n=d+1 all masks obtained at sole vertex.
 delsets=[]
 for T in range(1<<n):
  if T.bit_count()<=d+1:fs=set(subs(T))
  else:fs={a for C,I in contacts if C&T==C and not I&T for a in subs(C)}
  assert {0}|{1<<i for i in labels(T)}<=fs
  delsets.append(fs)
 b=Counter(S.bit_count() for S in trace);assert b[0]==b[n]==1
 D=[0]*(n+1);H=[0]*(n+1)
 if d==3:
  for T,F in enumerate(delsets):
   m=T.bit_count()
   e=sum(x.bit_count()==2 for x in F)
   if m<=3:h=m
   else:
    hu=0
    for C in combinations(labels(T),3):
     c=mask(C);rows=[A[i] for i in C]
     sg={det(rows+[A[i]])>0 for i in labels(T^c)}
     if len(sg)==1:hu|=c
    h=hu.bit_count()
   D[m]+=comb(m,2)-e;H[m]+=m-h
   if m>=2:
    assert sum(x.bit_count()==3 for x in F)==2*e-2*m-h+4
    assert sum(x.bit_count()==4 for x in F)==e-m-h+3
 # Coefficient by coefficient. LHS counts full stock strict trace excluding S.
 Cleft=Counter()
 for I in trace:
  for S in subs(U^I):Cleft[S]+=1
 Cright=Counter()
 for T,F in enumerate(delsets):
  for I in F:Cright[T^I]+=1
 assert Cleft==Cright
 # Direct weighted Bernoulli identity, common denominator product of b_i.
 ai=[1+i%3 for i in range(n)]; bi=[5+i%4 for i in range(n)];qi=[b-a for a,b in zip(ai,bi)]
 pn=lambda S,ar:prod(ar[i] for i in labels(S))
 lhs=sum(pn(I,qi)*pn(U^I,bi) for I in trace)
 rhs=sum(pn(T^I,ai)*pn(U^(T^I),qi) for T,F in enumerate(delsets) for I in F)
 assert lhs==rhs
 # Exact 3D defect factorization: cyclic reference count from universal simple f vector.
 if d==3:
  # ∑_k b_k x^(n-k), cyclic baseline via z=x−1.
  def shiftpoly(Z):
   out=[0]*(n+1)
   for k,v in enumerate(Z):
    for j in range(k+1):out[j]+=v*comb(k,j)*(-1)**(k-j)
   return out
  zbase=[0]*(n+1)
  for m in range(n+1):
   E=comb(m,2);h=m
   fs=[1,m,E,2*E-2*m-h+4 if m>=2 else 0,E-m-h+3 if m>=2 else 0]
   for i,v in enumerate(fs):
    if v:zbase[m-i]+=comb(n,m)*v
  ref=shiftpoly(zbase)
  assert ref[n]==ref[0]==1
  if n>=4:assert ref[n-1]==n and ref[n-2]==comb(n,2) and ref[n-3]==(n-2)**2
  if D==[0]*(n+1) and H==[0]*(n+1):assert list(reversed([b[k] for k in range(n+1)]))==ref
  dx=[0]*(n+1)
  # x Σ_m (x−1)^(m−4) [H_m−xD_m].
  for m in range(4,n+1):
   for j in range(m-3):
    v=comb(m-4,j)*(-1)**(m-4-j)
    dx[j+1]+=v*H[m];dx[j+2]-=v*D[m]
  assert [b[n-j]-ref[j] for j in range(n+1)]==dx
 else:ref=None
 return dict(d=d,n=n,coordinates=P,vertices=len(contacts),traces=len(trace),spectrum=[b[k] for k in range(n+1)],subsets=1<<n,face_entries=sum(map(len,delsets)),marked_coefficients=len(Cleft),bern_numerator=str(lhs),D_m=D,H_m=H,cyclic_spectrum=list(reversed(ref)) if ref else None)
def gp(P):
 d=len(P[0]);A=[[1]+p for p in P];B=[a+[sum(x*x for x in p)] for a,p in zip(A,P)]
 return all(det([A[i] for i in C]) for C in combinations(range(len(P)),d+1)) and all(det([B[i] for i in C]) for C in combinations(range(len(P)),d+2))
def run():
 rng=random.Random(622731)
 records=[]
 for d in range(1,6):
  for n in (d+1,d+2,d+4):
   for tag in range(2):
    while True:
     P=[[rng.randrange(-12,13) for _ in range(d)] for _ in range(n)]
     if gp(P):break
    records.append(exact(P))
 for n in (5,7,9,11):
  P=[[t,t*t,t*t*t] for t in range(-(n//2),n-n//2)]
  assert len(P)==n and gp(P)
  records.append(exact(P))
 replay=dict(records=records,totals={k:sum(r[k] for r in records) for k in ('vertices','traces','subsets','face_entries','marked_coefficients')})
 print(json.dumps(replay,separators=(',',':'),sort_keys=True))
 print('PASS',len(records),replay['totals'])
if __name__=='__main__':run()
