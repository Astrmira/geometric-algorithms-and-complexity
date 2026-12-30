from fractions import Fraction as F
import math
from functools import lru_cache
# Standalone exact arctangent interval helper.
@lru_cache(None)
def a_small(x):
 assert 0<=x<=F(1,2)
 lo=sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(24))
 return lo,lo+x**49/49
_sa,_sb=a_small(F(1,5));_sc,_sd=a_small(F(1,239));_D=10**28
P0=F(math.floor((16*_sa-4*_sd)*_D),_D);P1=F(math.ceil((16*_sb-4*_sc)*_D),_D)
@lru_cache(None)
def atan(t):
 if t>1:
    a,b=atan(1/t);return P0/2-b,P1/2-a
 if t>F(1,2):
    a,b=atan((1-t)/(1+t));return P0/4-b,P1/4-a
 return a_small(t)
@lru_cache(None)
def angle(m):
 if m<0:a,b=angle(-m);return 1-b,1-a
 a,b=atan(m);return F(1,2)+a/P1,F(1,2)+b/P0
@lru_cache(None)
def angle_grid(m,T=10**6):
 a,b=angle(F(m));return F(math.floor(a*T),T),F(math.ceil(b*T),T)

def slope_rows(i,sg,m,p,q,RL,RH):
 # All rows <=0; prefix disjunction over the three.
 m,p,q,RL,RH=map(F,(m,p,q,RL,RH));assert 0<=i<28 and sg in (-1,1) and 1<=RL<RH
 A,B=RL+1/RL,RH+1/RH
 if sg==1:
    assert p+q<min(A*m,B*m)
 else:
    assert p+q>max(A*m,B*m)
 a0,a1=angle_grid(m);b0,b1=angle_grid(p);c0,c1=angle_grid(q)
 if sg==1:return [((i,1),(87,-a1)),((28+i,-1),(87,b0)),((56+i,-1),(87,c0))]
 return [((i,-1),(87,a0)),((28+i,1),(87,-b1)),((56+i,1),(87,-c1))]

def find_magnitude(x,e,RL,RH):
 # Floating values only choose candidate rational thresholds. slope_rows verifies them.
 T0=float(RL+1/RL);T1=float(RH+1/RH);best=None
 for i in range(28):
    if i==e:continue
    w=[float(x[i]),float(x[28+i]),float(x[56+i])]
    if min(w)<=1e-8 or max(w)>=1-1e-8:continue
    t=[math.tan(math.pi*(a-.5)) for a in w]
    for sg in (-1,1):
       def shifted(d):return [w[0]-sg*d,w[1]+sg*d,w[2]+sg*d]
       def cond(d):
          m,p,q=[math.tan(math.pi*(a-.5)) for a in shifted(d)]
          return p+q<min(T0*m,T1*m) if sg==1 else p+q>max(T0*m,T1*m)
       if not cond(0):continue
       lo=0.;hi=.95*min(w[0],1-w[1],1-w[2]) if sg==1 else .95*min(1-w[0],w[1],w[2])
       for j in range(25):
          d=(lo+hi)/2
          if cond(d):lo=d
          else:hi=d
       if lo<2e-6:continue
       for fac in (.90,.75,.5):
          v=[F(round(math.tan(math.pi*(a-.5))*10**6),10**6) for a in shifted(fac*lo)]
          try:R=slope_rows(i,sg,*v,RL,RH)
          except AssertionError:continue
          y=list(x)+[1.];z=min(sum(float(k)*y[j] for j,k in r) for r in R)
          if z>1e-8 and (best is None or z>best[0]):best=(z,[i,sg,*map(str,v)],R)
          break
 return best
