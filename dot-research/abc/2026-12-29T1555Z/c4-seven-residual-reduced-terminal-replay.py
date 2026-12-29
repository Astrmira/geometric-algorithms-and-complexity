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
G=F(2365500838439,1000000000000);target=(G+1/G)**2
def test(free,opens):
 C,U,x=free;c1,c5,A=opens;D=1-c1;Ab=1+A
 if D.b<=0:return 'N'
 if D.a>0 and (C-sq(U)).a>0:
  Fmin=4+sq(C-D)/(D*(C-sq(U)))
  if Fmin.a>target:return 'N'
 E=x*(C-1)-2*C+2*U;V=E-c5
 if V.b<=0:return 'N'
 if D.a<=0 or V.a<=0:return None
 q6=sq(x)-2*U*x+C;f=V/q6;P=C+1-2*U;R=(V+P)/(C-x)
 ap=Ab-R;bp=2*U*A+2*C-x*(C-1)+c5-x*R;cp=Ab*C
 if ap.b>=0:return None
 p=2*cp/(-bp+rootI(sq(bp)-4*ap*cp))
 W=(f*(sq(x)+D)-Ab*(p+D/p))/(2*(f*x+Ab))
 pos=[D-sq(W),C-sq(U),f,p,C-x,x-2*U,D-sq(p),C-sq(p),P,2*U*D-W*(C+D)]
 if not all(v.a>0 for v in pos):return None
 F0=sq(C+D-2*U*W)/((C-sq(U))*(D-sq(W)))
 if F0.a>target:return 'N'
 SW=pos[-1];SA=C-D+(C*W-D*U)/p+(U-W)*p;WD=(f-Ab/p)/(2*(f*x+Ab));SD=C-D+2*sq(W)-2*U*W+2*WD*SW
 if SA.a>0 and SD.a>0:return 'R'
 return None
free=[I("4851677182497/1000000000000","4860227953005/1000000000000"),I("876040515114/1000000000000","889790786223/1000000000000"),I("3006730594283/1000000000000","3018938880552/1000000000000")]
init=[I(0,F(".03")),I(0,F(".06")),I(0,F(".10"))];types={};nodes=0
def rec(b,d=0):
 global nodes
 nodes+=1
 try:tag=test(free,b)
 except AssertionError:tag=None
 if tag:types[tag]=types.get(tag,0)+1;return tag
 assert d<12,(d,[(str(v.a),str(v.b))for v in b])
 a=max(range(3),key=lambda i:(b[i].b-b[i].a)/(init[i].b-init[i].a));mid=(b[a].a+b[a].b)/2;l=b[:];r=b[:];l[a]=I(b[a].a,mid);r[a]=I(mid,b[a].b)
 return str(a)+rec(l,d+1)+rec(r,d+1)
tree=rec(init);print(nodes,types,tree[:200])
