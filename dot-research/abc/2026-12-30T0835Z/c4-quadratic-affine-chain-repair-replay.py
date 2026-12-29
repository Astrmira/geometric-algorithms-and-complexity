#!/usr/bin/env python3
from sympy import Rational as R,sqrt,symbols,simplify,diff,Matrix
from fractions import Fraction as F
u,lam=symbols('u lam',positive=True)
f=lam-1+2*u*u
# u=|cos theta| locally: f''=(1-u²)d²f/du² -u df/du
assert simplify(f+(1-u*u)*diff(f,u,2)-u*diff(f,u)-(lam+3-6*u*u))==0
for L in (R(2),R(5,2),R(11,4),R(23,8),R(47,16),R(191,64)):
 U=sqrt((L-1)/2);c=4*U;alpha=1-c/(L+1)
 assert simplify(f.subs({lam:L,u:U})-c*U)==0
 assert simplify((L+3-6*U*U)-2*(3-L))==0
 assert simplify(alpha-(3-L)**2/((L+1)*(sqrt(2)+sqrt(L-1))**2))==0
 for j in range(21):
  x=R(j,20);F0=L-1+2*x*x
  G=F0 if (x*x<=U*U)==True else c*x
  assert simplify(F0-G).is_nonnegative and simplify(G-(1-alpha)*F0).is_nonnegative
 print('lambda',L,'exact alpha',alpha,'21 rational angular cosine checks')
r=2*sqrt(2)/3;d=sqrt(2)/3
def H(q,n):
 X=q**3*abs(n[0]);Y=q*abs(n[1])
 if X<=Y:return sqrt(X*X+Y*Y)
 return r*X+d*Y*sqrt(Y/X)
def h(q,n):return sqrt((q**3*n[0])**2+(q*n[1])**2)
Q=[R(1,4),R(1,2),R(1),R(2),R(4)]
checks=0
for i in range(-15,16):
 t=R(i,7);n=((1-t*t)/(1+t*t),2*t/(1+t*t))
 vals=[]
 for q in Q:
  v=H(q,n);w=h(q,n)
  assert simplify(v-r*w).is_nonnegative and simplify(w-v).is_nonnegative
  vals.append(v);checks+=1
 assert all(simplify(b-a).is_nonnegative for a,b in zip(vals,vals[1:]))
print('lambda 2 actual scales support sandwich/increase checks',checks)
# Direct actual body membership in its normalized coordinates from the cubic cap.
def norm_inside(x,y):return x*x+y*y<1
def cap_inside(x,y):
 x=abs(x);y=abs(y)
 if y>=1:return False
 if y*y<=F(1,2):
  # x+(2/3)y^3 < (2 sqrt2)/3; both sides positive, square exactly.
  return (x+F(2,3)*y**3)**2<F(8,9)
 return x*x+y*y<1
# Join value and curvature branch consistency.
Y=sqrt(R(1,2));assert simplify(r-R(2,3)*Y**3-Y)==0
print('lambda 2 join equality verified')
# Actual translated stock with widely separated groups; q rational, a=q³,b=q.
stock=[];queries=[]
for i,q in enumerate((F(1,2),F(1),F(2),F(4))):
 cx=F(1000*i);cy=F(0)
 group=[(cx,cy),(cx+q**3*F(9,10),cy),(cx-q**3*F(3,5),cy+q*F(1,2))]
 I=list(range(len(stock),len(stock)+len(group)));stock.extend(group);queries.append((q,(cx,cy),I))
stock.extend([(F(-1000),F(0)),(F(5000),F(0))])
for q,c,I in queries:
 T=[];U=[]
 for j,(x,y) in enumerate(stock):
  x=(x-c[0])/q**3;y=(y-c[1])/q
  if norm_inside(x,y):
   assert x*x+y*y<=F(15,16)**2
   T.append(j)
  if cap_inside(x,y):U.append(j)
 assert T==U==I
 print('q',q,'actual strict ellipse and explicit cubic-cap trace',T,'inside clearance >= 1/16')
assert simplify(R(1,16)-(1-r)).is_positive
