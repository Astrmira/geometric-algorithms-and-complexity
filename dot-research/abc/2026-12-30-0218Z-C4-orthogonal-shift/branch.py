
"""Exact orthogonal-shift two-child branch; existing C4 88-coordinate rows."""
from fractions import Fraction as F
def orthogonal_children(i,j,k,known_less,unit,diff,times,one,form):
 assert type(i)==type(j)==int and 0<=i<28 and 0<=j<28 and i!=j
 assert k in (0,1) and (known_less(i,j) if k==0 else known_less(j,i))
 U=form(diff(j,i),times(one,F(k)-F(1,2)))
 V=form(diff(28+j,56+i),times(one,F(k)-F(1,2)),times(unit(84)),unit(85))
 return [[U,V],[tuple(-a for a in U),tuple(-a for a in V)]]

