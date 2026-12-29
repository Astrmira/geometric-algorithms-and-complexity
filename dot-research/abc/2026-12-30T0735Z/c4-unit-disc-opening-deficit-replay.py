#!/usr/bin/env python3
from sympy import Rational as R,sqrt,simplify,diff,symbols
from fractions import Fraction as F
A,B,u,z=symbols('A B u z',positive=True)
C=B*B-A*A
H=sqrt(A*A+C*u*u)
# Independent symbolic direct top maximum and rationalized identities.
Y=sqrt(C*(A*A-1))/A
assert simplify((B-1)**2-Y*Y-(B-A*A)**2/A**2)==0
# h(theta)+h'' using u=sin(theta).
assert simplify(H+(1-u*u)*diff(H,u,2)-u*diff(H,u)-A*A*B*B/H**3)==0
def pos(x):
 x=simplify(x)
 assert x.is_nonnegative is True, x
def test(A,B):
 A=R(A);B=R(B);C=B*B-A*A
 if B<=A*A:
  print('A',A,'B',B,'summand, zero gap');return
 if A==1:
  print('A',A,'B',B,'degenerate D={0}, gap',B-1);return
 U=A*sqrt(A*A-1)/sqrt(C);Y=sqrt(C*(A*A-1))/A;gap=B-1-Y
 pos(1-U);pos(gap)
 assert simplify((B-1)**2-Y*Y-(B-A*A)**2/A**2)==0
 assert simplify(H.subs({globals()['A']:A,globals()['B']:B,u:U})-A*A)==0
 assert simplify(A*A-1-Y*U)==0
 # Direct concave circle power polynomial in vertical coordinate v.
 v0=Y*A*A/C;assert simplify(v0-U)==0
 assert simplify((1-v0*v0)/A**2+(v0+Y)**2/B**2-1)==0
 cnt=[0,0]
 for i in range(-12,13):
  t=R(i,7);nx=(1-t*t)/(1+t*t);ny=2*t/(1+t*t);uu=abs(ny)
  h=sqrt(A*A*nx*nx+B*B*ny*ny)
  if (uu*uu<=U*U)==True:
   hd=h-1;cnt[0]+=1;pos(A*A*B*B/h**3-1)
  else:
   hd=Y*uu;cnt[1]+=1;d=sqrt(1-U*U)
   # positive normal-cone combination
   alpha=(uu/U+nx/d)/2;beta=(uu/U-nx/d)/2
   pos(alpha);pos(beta)
   assert simplify(alpha+beta-uu/U)==0
  err=simplify(h-1-hd);pos(err);pos(gap-err)
 # Near-tip depth check whenever half-gap below the minimum curvature radius.
 eta=gap/2
 if (eta<=A*A/B)==True:
  pos(B-eta-C/B);pos((B-eta)-(Y+1))
 print('A',A,'B',B,'top y0',Y,'gap',gap,'normal checks side/tip',cnt)
for a,b in [(R(5,4),R(13,4)),(2,R(401,100)),(2,R(40001,10000)),(R(101,100),R(10201,10000)+R(1,10000)),(R(10001,10000),R(10001,10000)**2+R(1,100)),(1,R(101,100)),(2,4),(2,3)]:
 test(a,b)
