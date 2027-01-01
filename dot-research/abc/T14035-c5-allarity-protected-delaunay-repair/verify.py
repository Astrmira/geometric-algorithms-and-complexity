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

def audit(P,contacts):
 d=len(P[0]);n=len(P);U=(1<<n)-1;A=[[1]+p for p in P]
 def f(T):
  if T.bit_count()<=d+1:return set(subs(T))
  return {a for C,I in contacts.items() if C&T==C and not I&T for a in subs(C)}
 F=f(U);Fv=[f(U^(1<<v)) for v in range(n)]
 simplices={a for a in F if a.bit_count()==d+1};ft=len(simplices)
 protected={};rows=[];counts=[Counter() for k in range(d+2)];strict=0
 inc={t:[] for t in simplices};core_checks=0;minimal_count=0;repair_count=0
 for k in range(2,d+2):
  for J in combinations(range(n),k):
   S=mask(J)
   if S in F or any(S^(1<<s) not in F for s in J):continue
   minimal_count+=1
   R=mask(r for r in range(n) if not S>>r&1 and S in Fv[r])
   q=d+2-k;assert R.bit_count()<=q
   counts[k][R.bit_count()]+=1;repair_count+=R.bit_count()
   if R.bit_count()!=q:continue
   C=S|R;assert C.bit_count()==d+2
   for v in labels(C):
    t=C^(1<<v);I=contacts[t];assert not I&(U^C)
    if S>>v&1:
     assert I==0 and t in F;inc[t].append((S,C,R))
    else:assert I==1<<v
    strict+=n-(d+1)
   L=labels(C);lam=[(-1)**i*det([A[j] for j in L if j!=v]) for i,v in enumerate(L)]
   assert all(lam)
   pos=mask(v for i,v in enumerate(L) if lam[i]>0);assert pos in (S,R)
   # Full closed link of the repair face exactly boundary of missing simplex.
   link={t^R for t in F if t&R==R}
   assert link==set(subs(S))-{S};core_checks+=len(link)
   protected[S]=C;rows.append(dict(missing=labels(S),repair=labels(R),C=labels(C)))
 # Converse enumeration, independent of missing-face/deletion checks.
 found={}
 for J in combinations(range(n),d+2):
  C=mask(J)
  if any(contacts[C^(1<<v)]&(U^C) for v in J):continue
  K=f(C)
  mins=[s for s in subs(C) if s.bit_count()>=2 and s.bit_count()<=d+1 and s not in K and all(s^(1<<v) in K for v in labels(s))]
  assert len(mins)==1
  S=mins[0];assert S in protected and protected[S]==C and S not in found
  found[S]=C
 assert found==protected
 adj={s:set() for s in protected};matched={}
 for t,W in inc.items():
  assert len(W)<=2
  if len(W)==2:
   (S,C,R),(S2,C2,R2)=W
   assert S!=S2 and C!=C2 and C&C2==t
   assert S.bit_count()+S2.bit_count()==d+3
   assert R==(S2&t) and R2==(S&t)
   assert S2 not in adj[S]
   adj[S].add(S2);adj[S2].add(S);matched[t]=(S,S2)
 comps=[];rem=set(protected)
 while rem:
  x=min(rem);K={x};todo=[x]
  while todo:
   y=todo.pop()
   for z in adj[y]-K:K.add(z);todo.append(z)
  rem-=K
  cells={t for t,W in inc.items() if any(S in K for S,C,R in W)}
  rid=Counter(t^(1<<v) for t in cells for v in labels(t))
  assert all(c in (1,2) for c in rid.values())
  bd={a for a,c in rid.items() if c==1};assert len(bd)>=d+1
  single=[t for t in cells if len(inc[t])==1]
  assert len(single)>=2
  assert sum(d+2-inc[t][0][0].bit_count() for t in single)>=len(bd)
  for t in cells:
   if len(inc[t])==2:assert not any((t^(1<<v)) in bd for v in labels(t))
  comps.append(dict(S=[labels(s) for s in sorted(K)],simplices=len(cells),single=len(single),boundary_facets=len(bd)))
 assert sum(k*counts[k][d+2-k] for k in range(2,d+2))<=2*ft-2*len(comps)
 return dict(d=d,n=n,P=P,contact_spheres=len(contacts),actual_d_simplices=ft,minimal_missing=minimal_count,repair_incidence=repair_count,maximum=len(protected),max_rows=rows,link_checks=core_checks,strict_power_cases=strict,shared_actual_simplexes=len(matched),components=comps,repair_hist={str(k):[counts[k][r] for r in range(d+3-k)] for k in range(2,d+2)})
def construct(d,k,rng):
 # T scaled standard simplex, integer x,y with complementary barycentric signs
 q=d+2-k;a=k-1;Q=100000;M=8
 X=[-q*M if j<a else a*M for j in range(d+1)]
 X[a]+=1
 Y=[-x for x in X];Y[0]+=2
 assert sum(X)==sum(Y)==1 and all(x*y<0 for x,y in zip(X,Y))
 T=[[0]*d]+[[Q*int(i==j) for j in range(d)] for i in range(d)]
 for _ in range(200):
  P=T+[[Q*X[j+1]+rng.randrange(-30,31) for j in range(d)],[Q*Y[j+1]+rng.randrange(-30,31) for j in range(d)]]
  C=contact_bank(P)
  if C is not None:break
 else:raise AssertionError('failed control')
 out=audit(P,C)
 s1=sorted([d+1]+list(range(a))); s2=sorted([d+2]+list(range(a,d+1)))
 assert {tuple(r['missing']) for r in out['max_rows']} >= {tuple(s1),tuple(s2)}
 assert out['shared_actual_simplexes']>=1
 return out
def run():
 rng=random.Random(1180946);out=[]
 for d in range(2,6):
  for k in range(2,d+2):out.append(construct(d,k,rng))
 for d in range(2,6):
  for n in (d+2,d+4,d+6):
   for t in range(5):
    while True:
     P=[[rng.randrange(-20,21) for j in range(d)] for i in range(n)];C=contact_bank(P)
     if C is not None:break
    out.append(audit(P,C))
 print(json.dumps(dict(records=out,totals={q:sum(r[q] for r in out) for q in ('contact_spheres','actual_d_simplices','minimal_missing','repair_incidence','maximum','link_checks','strict_power_cases','shared_actual_simplexes')}),sort_keys=True,separators=(',',':')))
 print('PASS',len(out))
if __name__=='__main__':run()

