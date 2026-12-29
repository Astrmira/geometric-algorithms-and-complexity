#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import permutations
from math import isqrt
import json
class I:
 def __init__(self,a,b=None):self.a=F(a);self.b=self.a if b is None else F(b);assert self.a<=self.b
 @staticmethod
 def co(x):return x if isinstance(x,I) else I(x)
 def __add__(x,y):y=I.co(y);return I(x.a+y.a,x.b+y.b)
 __radd__=__add__
 def __neg__(x):return I(-x.b,-x.a)
 def __sub__(x,y):return x+-I.co(y)
 def __rsub__(x,y):return I.co(y)+-x
 def __mul__(x,y):
  y=I.co(y);v=[a*b for a in [x.a,x.b] for b in [y.a,y.b]];return I(min(v),max(v))
 __rmul__=__mul__
 def __truediv__(x,y):
  y=I.co(y);assert y.a*y.b>0
  return x*I(1/y.b,1/y.a)
 def __rtruediv__(x,y):return I.co(y)/x
 def abs_hi(x):return max(abs(x.a),abs(x.b))
 def out(x,T=10**8):return [str(F((x.a*T)//1,T)),str(F(-((-x.b*T)//1),T))]
def rootI(v):
 T=10**13;assert v.a>0
 return I(F(isqrt((v.a*T*T)//1),T),F(isqrt((v.b*T*T)//1)+1,T))
def sq(v):
 return I(0 if v.a<=0<=v.b else min(v.a*v.a,v.b*v.b),max(v.a*v.a,v.b*v.b))
def explicit(free,opens):
 C,U,x=free;c1,c2,c3,c4,c5,A,Lc=opens;Ab=1+A;L=1+Lc;D=1-c1
 Bz=C-1+2*Lc*(C-U)+c2;Az=C*(c2+Lc*(C+1-2*U));dsc=sq(Bz)-4*L*Az
 dz=2*Az/(Bz+rootI(dsc));z=C-dz;P=z-2*U+C/z
 E=x*(C-1)-2*C+2*U;q6=sq(x)-2*U*x+C;V=E-c5;f=V/q6
 T=x*(C-1)-2*C+z+C/z-c5+Lc*P;R=T/(z-x)
 ap=Ab-R;bp=2*U*A+2*C-x*(C-1)+c5-c4-x*R;cp=Ab*C
 assert ap.b<0
 p=2*cp/(-bp+rootI(sq(bp)-4*ap*cp))
 W=(f*(sq(x)+D)-Ab*(p+D/p)-c3)/(2*(f*x+Ab))
 # All positive conditions, exact derivatives by analytic factorizations.
 Dpos=D-sq(W);Lpos=C-sq(U);Wsign=2*U*D-W*(C+D)
 zsign=V+L*(x-2*U+2*C/z-C*x/sq(z))
 Asign=C-D+(C*W-D*U)/p+(U-W)*p
 WD=(f-Ab/p)/(2*(f*x+Ab))
 Dsign=C-D+2*sq(W)-2*U*W+2*WD*Wsign
 tests=[Dpos,Lpos,f,p,z-x,sq(z)-C,D-sq(p),C-sq(p),P,Wsign,zsign,Asign,Dsign]
 return dict(ok=all(v.a>0 for v in tests),mins=[v.out()for v in tests],p=p.out(),z=z.out(),W=W.out(),f=f.out())
C0=I("49981863/10000000","19992747/4000000");U0=I("39294659/50000000","15717867/20000000");x0=I("79816527/25000000","63853237/20000000")
import sys
R=F(sys.argv[1]);slim=F(sys.argv[2])
init=[I(v.a-R,v.b+R)for v in (C0,U0,x0)]
def source_check(bb):
 C,U,x=bb
 if x.a*x.a<=C.b:return False
 p=(C-x)/(C*x-2*C+1);f=(x*(C-1)-2*C+2*U)/(x*x-2*U*x+C)
 W=(f*(x*x+1)-p-1/p)/(2*(1+f*x))
 if not(p.a>0 and f.a>0 and (1-W*W).a>0 and (C-U*U).a>0):return False
 yc=rootI(1-U*U/C);sc=rootI(C);L0=(1-2*U+C)/yc;rs=(1-C)/(sc*L0);ts=(U-C)/(sc*yc)
 qs=(U*(1+f*x)-C*(1+f))/(sc*yc*(1+f*x));ws=rs*ts-1;ks=rs*rs+ws*ws;As=rs*(qs+ts)-1;Ms=As+ks;Zs=1+ks+2*ws;us=ks-ws*ws
 return rs.b<0 and ks.a>0 and ks.b<Ms.a and Ms.b<1 and us.a>0 and Zs.a>Ms.b
stats={'leaves':0,'split':0,'depth':0};mins=None
def rec(bb,d=0):
 global mins
 stats['depth']=max(stats['depth'],d)
 try:
  out=explicit(bb,[I(0,slim)for _ in range(7)])
  if out['ok'] and source_check(bb):
   stats['leaves']+=1;m=[F(v[0])for v in out['mins']]
   mins=m if mins is None else [min(a,b)for a,b in zip(mins,m)];return 'L'
 except AssertionError:pass
 assert d<18,(d,[(str(v.a),str(v.b))for v in bb],out if 'out' in locals() else 'domain')
 a=max(range(3),key=lambda i:(bb[i].b-bb[i].a)/(init[i].b-init[i].a))
 lo,hi=bb[a].a,bb[a].b;mid=(lo+hi)/2;l=bb[:];r=bb[:];l[a]=I(lo,mid);r[a]=I(mid,hi);stats['split']+=1
 if stats['split']%2000==0:print('PROGRESS',stats,file=sys.stderr,flush=True)
 return str(a)+rec(l,d+1)+rec(r,d+1)
tree=rec(init);print(json.dumps(dict(freeExpansion=str(R),slackUpper=str(slim),stats=stats,minima=[str(v)for v in mins],tree=tree),separators=(",",":")))
