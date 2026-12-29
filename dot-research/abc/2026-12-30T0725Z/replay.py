#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
def control(lam,k):
 assert -1<lam<3
 def shape(h):
  q=F(32)**h
  return q**(lam+1),q**(lam-1)
 bs=[shape(2*i) for i in range(1,k+1)]
 gs=[shape(2*i+1) for i in range(k+1)]
 P=[(F(0),F(0))]
 for a,b in bs:P.extend((x*a/4,y*b/4) for x,y in product((-1,1),repeat=2))
 assert len(set(P))==4*k+1
 for j,(a,b) in enumerate(bs):
  pts=P[4*j+1:4*j+5]
  assert set((x/a,y/b) for x,y in pts)==set(product((F(-1,4),F(1,4)),repeat=2))
  assert max(F(1,8),1+F(1,8)-F(1,2))==F(5,8)
 nchecks=0;minmargin=None
 for j,(a,b) in enumerate(gs):
  small=[(A/(4*a),B/(4*b)) for A,B in bs[:j]]
  large=[(A/(4*a),B/(4*b)) for A,B in bs[j:]]
  assert all(Y*Y>4*X for X,Y in small)
  assert all(X>4 for X,Y in large)
  delta=min([F(1,32)]+[Y*Y/32 for X,Y in small])
  C=1-delta
  assert C*C<1
  diffs=[(x/a-C)**2+(y/b)**2-1 for x,y in P[1:]]
  assert min(diffs)>0;nchecks+=len(diffs)
  margin=min([1-C*C]+diffs);minmargin=margin if minmargin is None else min(minmargin,margin)
 print('lambda',lam,'bad shapes',k,'sites',len(P),'good shapes',k+1,'strict outsider sign checks',nchecks,'common-center strict min margin numerator/denominator bits',minmargin.numerator.bit_length(),minmargin.denominator.bit_length(),'components >=',k+1)
for lam in (0,1,2):
 for k in (1,4,12):control(lam,k)

