
from fractions import Fraction as F
from functools import lru_cache
import math
@lru_cache(None)
def a_small(x):
    assert 0<=x<=F(1,2)
    lo=sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(24))
    return lo,lo+x**49/49
_sp_a,_sp_b=a_small(F(1,5));_sp_c,_sp_d=a_small(F(1,239));_SP_D=10**28
P0=F(((16*_sp_a-4*_sp_d)*_SP_D).__floor__(),_SP_D);P1=F(((16*_sp_b-4*_sp_c)*_SP_D).__ceil__(),_SP_D)
@lru_cache(None)
def atan(x):
    if x>1:
        a,b=atan(1/x);return P0/2-b,P1/2-a
    if x>F(1,2):
        a,b=atan((1-x)/(1+x));return P0/4-b,P1/4-a
    return a_small(x)
def angle(m):
    if m<0:a,b=angle(-m);return 1-b,1-a
    a,b=atan(m);return F(1,2)+a/P1,F(1,2)+b/P0



def add(*A):return sum(a for a,b in A),sum(b for a,b in A)
def mul(A,k):return (A[0]*k,A[1]*k) if k>=0 else (A[1]*k,A[0]*k)
def dot(u,v):return u[0]*v[0]+u[1]*v[1]
def det(u,v):return u[0]*v[1]-u[1]*v[0]
def neg(u):return -u[0],-u[1]
def scale(u,r):return u[0],u[1]*r
def atan_pi(t):
 if t<0:return mul(atan_pi(-t),-1)
 a,b=atan(t);return a/P1,b/P0
def gap(u,v):
 # Counterclockwise angle in [0,pi] of actual oriented rational vectors.
 a,b=det(u,v),dot(u,v);assert a>=0 and (a or b)
 if not a:return (F(0),F(0)) if b>0 else (F(1),F(1))
 if not b:return F(1,2),F(1,2)
 if b>0:return atan_pi(a/b)
 lo,hi=atan_pi(-a/b);return 1-hi,1-lo
def projective(u,v):
 a,b=det(u,v),dot(u,v)
 if a<0 or (not a and b<0):v=neg(v)
 return v
def raw(u,r):
 v=scale(u,r);assert dot(u,v)>0
 return atan_pi(det(u,v)/dot(u,v))
def triplet(u,v,r):
 v=projective(u,v)
 return gap(u,v),gap(scale(u,r),scale(v,r)),gap(scale(u,1/r),scale(v,1/r))

