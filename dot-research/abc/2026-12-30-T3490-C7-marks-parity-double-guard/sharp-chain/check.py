#!/usr/bin/env python3
"""Exact rational sign controls for the cubic translate chain."""
from fractions import Fraction as F
import json,hashlib
def g(t):return t*(t-2)*(t-4)
def gprime(t):return 3*t*t-12*t+8
def multiply(a,b):
 c=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):c[i+j]+=x*y
 return c
def ev(p,t):return sum(c*t**i for i,c in enumerate(p))
def check(N):
 h=F(1,10*N);Delta=h/10
 x=[j*h for j in range(1,N)]
 P=[[F(0)]*4]
 for u in x:
  G=multiply(multiply([-u,F(1)],[-u-2,F(1)]),[-u-4,F(1)])
  P.append([a-b for a,b in zip(P[-1],G)])
 Q=[p[:] for p in P]
 for j,q in enumerate(Q):q[0]+=j*Delta
 assert all(ev(P[j],t)-ev(P[j-1],t)==-g(t-x[j-1]) for j in range(1,N) for t in [-3,0,1,2,3,4,8])
 # Both old/new root neighborhoods. A cubic derivative is quadratic
 # and its interior stationary point is exactly t=2.
 checks=0
 for r in [0,2,4]:
  lo=F(r)-F(7,20);hi=F(r)+F(1,4)
  test=[gprime(lo),gprime(hi)]+([gprime(F(2))] if lo<=2<=hi else [])
  if r==2:assert max(test)<-3
  else:assert min(test)>4
  checks+=len(test)
  if r==2:assert g(r-h/4)>Delta>g(r)
  else:assert g(r)<Delta<g(r+h/4)
  checks+=2
 # Marks: all odd j from 1 to N-2. For new bands use the exact
 # algebraic root bracket 0 < shift < h/4, so these rational midpoints
 # lie strictly inside both old and translated owner intervals.
 strict=ties=0
 for r in [0,4]:
  for j in range(N):
   t=r+((j+F(1,2))*h)
   for bank in [P,Q]:
    for k in range(N):
     if k!=j:assert ev(bank[j],t)<ev(bank[k],t),(N,r,j,k,t)
    strict+=N-1
  for j in range(1,N):
   t=r+j*h
   assert ev(P[j-1],t)==ev(P[j],t);ties+=1
   for k in range(N):
    if k not in (j-1,j):assert ev(P[j],t)<ev(P[k],t)
   strict+=N-2
   # At the exact algebraic new tie, other increments have argument
   # displacement (j-k)h; monotonicity proven above means sign fixed.
   for k in range(1,N):
    if k==j:continue
    a=r+(j-k)*h;b=a+h/4
    if k<j:assert g(a)>Delta
    else:assert g(b)<Delta
    checks+=1
 # middle and exterior rational checks: endpoints only; globally
 # follows sign transition pattern and p_last-p_0 derivative above.
 for bank in [P,Q]:
  for t,j in [(F(-1),0),(F(1),N-1),(F(3),0),(F(5),N-1)]:
   for k in range(N):
    if k!=j:assert ev(bank[j],t)<ev(bank[k],t)
   strict+=N-1
 # Between selected j labels is at least a full unselected h-run:
 # end = r+(j+1)h+rho < r+(j+1.25)h < next start.
 marks=2*len(range(1,N-1,2))
 assert marks==(N-1 if N%2 else N-2)
 return dict(N=N,marks=marks,strict_signs=strict,old_ties=ties,root_and_derivative_checks=checks,max_coeff_bits=max(max(abs(c.numerator).bit_length(),c.denominator.bit_length()) for p in P+Q for c in p))
if __name__=='__main__':
 H=hashlib.sha256();tot={}
 for N in [3,4,5,6,7,8,9,10,17,32,33,64,65,129]:
  d=check(N);s=json.dumps(d);print(s);H.update(s.encode())
  for k in ['marks','strict_signs','old_ties','root_and_derivative_checks']:tot[k]=tot.get(k,0)+d[k]
 print(json.dumps(dict(banks=14,**tot,sha256=H.hexdigest())))
