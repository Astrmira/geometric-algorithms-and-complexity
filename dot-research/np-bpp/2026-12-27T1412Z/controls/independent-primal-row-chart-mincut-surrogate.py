#!/usr/bin/env python3
"""Independent exact finite actual primal row-chart surrogate and legal trim replay.
No claim that uniform or arbitrary LP mass gives small global defect.
"""
from itertools import product
from random import Random
from fractions import Fraction
from collections import Counter
rng=Random(20261227)

def stock(n):
 m=n//3
 while True:
  buckets=[rng.sample(range(n),n) for _ in range(3)];rows=[tuple(c*m+buckets[c][i]//3 for c in range(3)) for i in range(n)]
  if len(set(rows))==n:return rows

def defect(rows,w):return sum(abs(sum(w[i] for i in r)-1) for r in rows)

def check(n):
 rows=stock(n);m=n//3;p0=[Fraction(rng.randrange(1,10)) for _ in range(3)];s=sum(p0);p=[p0[i//m]/s for i in range(n)];assert all(sum(p[v] for v in r)==1 for r in rows)
 x=tuple(rng.randrange(2) for _ in range(n));charts=[];L=0
 for r in rows:
  sel=[v for v in r if x[v]];unsel=[v for v in r if not x[v]]
  if len(sel)==1:
   a=sel[0];b,c=sorted(unsel,key=lambda v:(-p[v],v));charts.append(('swap',a,b,c));L+=2*p[c]
  else:
   ts=sel or list(r); t=max(ts,key=lambda v:(p[v],-v));charts.append(('one',r,t));L+=2*(1-p[t])
 def score(w):
  z=tuple(a^b for a,b in zip(x,w));S=0
  for c in charts:
   if c[0]=='swap':_,a,b,d=c;S+=abs(z[a]-z[b])+z[d]
   else:_,r,t=c;S+=sum(w[v]!=(v==t) for v in r)
  return S
 found=None;best=10*n;count=0
 for w in product((0,1),repeat=n):
  F=defect(rows,w);S=score(w);assert F<=S;count+=1
  if F==0:assert S%2==0
  if S<best:best=S;found=w
 assert score(x)==defect(rows,x) and best<=min(score(x),L)
 # exact actual common-threshold expectation over flip marginal q.
 q=[1-p[v] if x[v] else p[v] for v in range(n)];levels=sorted(set([Fraction(0),Fraction(1)]+q));E=0
 for lo,hi in zip(levels,levels[1:]):
  z=[int(q[v]>(lo+hi)/2) for v in range(n)];w=tuple(a^b for a,b in zip(x,z));E+=(hi-lo)*score(w)
 assert E<=L and best<=E
 w=list(found);F0=defect(rows,w);removed=0;inc=[[] for _ in range(n)]
 for i,r in enumerate(rows):
  for v in r:inc[v].append(i)
 while sum(w)>m:
  r=next(r for r in rows if sum(w[v] for v in r)>1);v=next(v for v in r if w[v]);prev=defect(rows,w);w[v]=0;removed+=1;assert defect(rows,w)<=prev+1
 assert removed*3<=F0 and 3*defect(rows,w)<=4*F0 and sum(w)<=m
 return count,best,F0,defect(rows,w),removed
allcounts=0;total=[0]*4
for n in (9,12):
 for _ in range(20):
  c,*a=check(n);allcounts+=c;total=[x+y for x,y in zip(total,a)]
print('actual stocks',40,'enumerated material words',allcounts,'sum min surrogate / pretrim F / posttrim F / removals',total)
