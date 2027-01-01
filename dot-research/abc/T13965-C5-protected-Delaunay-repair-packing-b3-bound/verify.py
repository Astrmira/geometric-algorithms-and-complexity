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
 ft=sum(a.bit_count()==d+1 for a in F)
 edges={a for a in F if a.bit_count()==2}
 missing=set(mask(I) for I in combinations(range(n),2))-edges
 R={e:mask(v for v in range(n) if not e>>v&1 and e in Fv[v]) for e in missing}
 assert all(r.bit_count()<=d for r in R.values())
 protected={}
 used=set();power_cases=0
 for e,r in R.items():
  if r.bit_count()!=d:continue
  C=e|r;assert C.bit_count()==d+2
  # All d+2 contact spheres, two empty actual, exactly d singleton opposite repair.
  for v in labels(C):
   s=C^(1<<v);I=contacts[s];assert not I&(U^C)
   if e>>v&1:
    assert I==0 and s in F and s not in used;used.add(s)
   else:assert I==1<<v
   power_cases+=n-(d+1)
  # Unique affine circuit has two endpoint signs and d opposing signs.
  J=labels(C);lam=[(-1)**i*det([A[j] for j in J if j!=v]) for i,v in enumerate(J)]
  assert all(lam)
  pos=mask(v for i,v in enumerate(J) if lam[i]>0);assert pos in (e,r)
  protected[e]=C
 assert len(used)==2*len(protected) and 2*len(protected)<=ft
 # Independent converse: every completely protected (d+2)-set with
 # a missing pair in its induced Delaunay triangulation is exactly a maximum.
 seen={}
 for J in combinations(range(n),d+2):
  C=mask(J)
  if any(contacts[C^(1<<v)]&(U^C) for v in J):continue
  F_C=f(C)
  for u,v in combinations(J,2):
   e=(1<<u)|(1<<v)
   if e not in F_C:
    assert e in R and R[e]==C^e
    assert e not in seen
    seen[e]=C
 assert seen==protected
 b3=None
 if d==3:
  trace={I|a for C,I in contacts.items() for a in subs(C)}
  b3=sum(a.bit_count()==3 for a in trace)
  h=0;hu=0
  for J in combinations(range(n),3):
   c=mask(J);rows=[A[i] for i in J]
   ss={det(rows+[A[i]])>0 for i in labels(U^c)}
   if len(ss)==1:hu|=c
  h=hu.bit_count()
  ef=len(edges);delta=len(missing);f2=sum(a.bit_count()==3 for a in F)
  rr=sum(r.bit_count() for r in R.values())
  assert b3==f2+rr
  assert f2==2*ef-2*n-h+4 and ft==ef-n-h+3
  assert rr<=2*delta+min(delta,ft//2)
  bound=2*comb(n,2)-2*n-h+4+(comb(n,2)-n-h+3)//3
  assert b3<=bound
 else:h=None;bound=None;rr=sum(r.bit_count() for r in R.values())
 return dict(d=d,n=n,P=P,contacts=len(contacts),edges=len(edges),missing=len(missing),repair_count=rr,repair_histogram=[sum(r.bit_count()==i for r in R.values()) for i in range(d+1)],max_pairs=[dict(e=labels(e),C=labels(C)) for e,C in sorted(protected.items())],actual_max_circuit_tetra=sorted(used),actual_d_simplices=ft,strict_power_cases=power_cases,b3=b3,b3_bound=bound,h=h)
def base(d):
 R=[[int(i==j) for j in range(d-1)]+[0] for i in range(d-1)]+[[-1]*(d-1)+[0]]
 return [[0]*(d-1)+[-d],[0]*(d-1)+[d]]+R
def run():
 rng=random.Random(958271)
 out=[]
 for d in range(2,6):
  P=base(d);co=contact_bank(P);assert co
  r=audit(P,co);assert r['repair_histogram'][d]==1 and r['actual_d_simplices']==2
  out.append(r)
  # two widely separated copies, rational perturbations represented by integer scaling.
  for t in range(200):
   P=[]
   for k in range(2):
    for p in base(d):
     P.append([10**5*x+(10**8*k if j==0 else 0)+rng.randrange(-30,31) for j,x in enumerate(p)])
   co=contact_bank(P)
   if co is None:continue
   # check protected circuit both copies directly.
   ok=True
   for k in range(2):
    C=mask(range(k*(d+2),(k+1)*(d+2)))
    if any(co[C^(1<<v)]&(((1<<len(P))-1)^C) for v in labels(C)):ok=False
   if ok:break
  else:raise AssertionError('no pair bank')
  r=audit(P,co);assert r['repair_histogram'][d]>=2
  assert {tuple(x['e']) for x in r['max_pairs']} >= {(0,1),(d+2,d+3)}
  out.append(r)
 for d in range(2,6):
  for n in [d+3,d+5]:
   for t in range(5):
    while True:
     P=[[rng.randrange(-20,21) for _ in range(d)] for j in range(n)]
     co=contact_bank(P)
     if co is not None:break
    out.append(audit(P,co))
 print(json.dumps(dict(records=out,totals={'stocks':len(out),'contacts':sum(x['contacts'] for x in out),'missing':sum(x['missing'] for x in out),'maxrepair':sum(x['repair_histogram'][-1] for x in out),'repair_incidence':sum(x['repair_count'] for x in out),'actual_d_simplices':sum(x['actual_d_simplices'] for x in out),'strict_power_cases':sum(x['strict_power_cases'] for x in out)}),sort_keys=True,separators=(',',':')))
 print('PASS',len(out))
if __name__=='__main__':run()

