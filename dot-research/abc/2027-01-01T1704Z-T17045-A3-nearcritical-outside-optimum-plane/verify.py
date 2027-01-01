#!/usr/bin/env python3
"""Exact near-critical ellipse inadmissible witness/price replacement controls."""
from fractions import Fraction as Q
from itertools import combinations
from random import Random
from functools import cmp_to_key
from math import isqrt
import json
R=Random(7717)
def cs(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def rot(a,b):return a[0]*b[0]-a[1]*b[1],a[1]*b[0]+a[0]*b[1]
def order(P):
 def half(p):return 0 if p[1]>0 or (not p[1] and p[0]>=0)else 1
 def cmp(a,b):
  if half(a)!=half(b):return half(a)-half(b)
  d=a[0]*b[1]-a[1]*b[0]
  return (d<0)-(d>0)
 return sorted(set(P),key=cmp_to_key(cmp))
def ds(a,b,K):return K*(a[0]-b[0])**2+(a[1]-b[1])**2

def check(P,delta):
 n=len(P);K=2+delta;D=[[ds(a,b,K)for b in P]for a in P]
 E=list(combinations(range(n),2));outside={i for i,p in enumerate(P)if abs(p[1])<=1-8*delta}
 def edge(i,j):return min(i,j),max(i,j)
 def cross(e,f):
  i,j=e;k,l=f
  return len({i,j,k,l})==4 and ((i<k<j)!=(i<l<j))
 F=set()
 for i in range(n):
  m=min(D[i][j]for j in range(n)if j!=i)
  F.update(edge(i,j)for j in range(n)if i!=j and D[i][j]==m)
 for e in F:
  if (e[1]-e[0])%n not in [1,n-1]:assert not(outside&set(e))
 records=dict(outside=len(outside),inside=n-len(outside),rows=0,quasiTriples=0,active=0,helpers=0,pairs=0)
 for t in outside:
  O=[(t+i)%n for i in range(1,n)]
  for i,j,k in combinations(O,3):
   assert D[j][t]>min(D[i][t],D[k][t]);records["quasiTriples"]+=1
 A={};accept={}
 for i in outside:
  orderI=[(i+k)%n for k in range(1,n)]
  for t in range(n):
   if t==i:continue
   G=[k for k,j in enumerate(orderI)if D[j][t]<D[i][t]]
   assert G and G==list(range(G[0],G[-1]+1))
   assert 0 in G or n-2 in G
   records["rows"]+=1
  Ns=[j for j in range(n)if j!=i and edge(i,j)in F]
  assert Ns and all((j-i)%n in [1,n-1]for j in Ns)
  bad=[t for t in orderI if not any(D[j][t]<D[i][t]for j in Ns)]
  if not bad:continue
  assert len(Ns)==1; m=(i-1)%n if Ns[0]==(i+1)%n else (i+1)%n
  assert m in bad
  S={j for j in orderI if D[j][m]<D[i][m]}
  assert S=={j for j in orderI if all(D[j][t]<D[i][t]for t in bad)}
  A[i]=m;accept[i]=S;records["active"]+=1;records["helpers"]+=len(S)
 def helps(e,i):return i in accept and i in e and (e[0]if e[1]==i else e[1])in accept[i]
 opts=[e for e in E if any(helps(e,i)for i in e)]
 M=10**40
 W={}
 for i,j in E:
  d=D[i][j];a=isqrt(d.numerator*M*M//d.denominator)
  W[(i,j)]=(a,a+int(a*a*d.denominator!=d.numerator*M*M))
 def assignments(e):
  S=[i for i in e if helps(e,i)]
  return [t for k in range(1,len(S)+1)for t in combinations(S,k)]
 for e,f in combinations(opts,2):
  if not cross(e,f):continue
  a,b,c,d=sorted(e+f)
  sides=[edge(a,b),edge(b,c),edge(c,d),edge(d,a),e,f]
  price=W[e][0]+W[f][0]
  cand=[]
  for r in range(1,4):
   for H in combinations(sides,r):
    if any(cross(u,v)for u,v in combinations(H,2)):continue
    if sum(W[u][1]for u in H)<price:cand.append(H)
  for X in assignments(e):
   for Y in assignments(f):
    assert any(all(any(helps(h,i)for h in H)for i in X+Y)for H in cand)
    records["pairs"]+=1
 return records
def macro_stock(delta):
 K=2+delta;a=(3-K)/(K-1);b=1/(K-1);lo,hi=Q(0),Q(1)
 while True:
  t=(lo+hi)/2;q,c=cs(t)
  if a<c<b:break
  if c<(a+b)/2:lo=t
  else:hi=t
 k=1
 while Q(1,2**k)>delta*delta/100:k+=1
 e=Q(1,2**k);R0=cs(e);R2=rot(R0,R0);r=(q,c);l=(-q,c)
 return order([rot(r,R0),rot(r,R2),rot((Q(0),Q(1)),(R0[0],-R0[1])),(Q(0),Q(1)),l,rot(l,R0),(Q(0),Q(-1))])

def run():
 out=[]
 for delta in map(Q,["1/64","1/100","1/1000","1/1000000"]):
  k=isqrt(delta.denominator//delta.numerator)+1
  bank=[macro_stock(delta)]
  for j in range(70):
   sg=1 if j%2 else -1
   top=(Q(0),Q(sg));bot=(Q(0),Q(-sg))
   P=[rot(top,cs(Q(R.randrange(-12,13),16*k)))for _ in range(4)]
   P +=[rot(bot,cs(Q(R.randrange(-7,8),16*k**3)))for _ in range(3)]
   P +=[cs(Q(R.randrange(-50,51),R.randrange(1,51)))for _ in range(12)]
   bank.append(order(P))
  rec=[check(P,delta)for P in bank]
  out.append(dict(delta=str(delta),banks=len(bank),**{x:sum(r[x]for r in rec)for x in rec[0]}))
 return out
print(json.dumps(dict(records=run()),sort_keys=True,indent=2))
