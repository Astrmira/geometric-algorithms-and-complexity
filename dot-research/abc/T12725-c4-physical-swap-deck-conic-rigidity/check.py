import sympy as sy
from fractions import Fraction as F
from itertools import product
# Symbolic exact diagonal expansion in arclength basis T=(1,0),N=(0,1).
e,k,kp=sy.symbols("e k kp",real=True)
def det(x,y):return sy.expand(x[0]*y[1]-x[1]*y[0])
C=(e-e**3*k*k/6, e*e*k/2+e**3*kp/6)
U=(1,0);V=(1-e*e*k*k/2,e*k+e*e*kp/2)
a=det(C,V);b=det(C,U)
W=(sy.expand(a*U[0]+b*V[0]),sy.expand(a*U[1]+b*V[1]))
assert sy.expand(W[0]).coeff(e,3)==kp/6
assert sy.expand(W[1]).coeff(e,3)==-k*k/2
assert all(sy.expand(w).coeff(e,i)==0 for w in W for i in range(3))
# Midpoint/difference trace-zero determinant separation, exact rationals.
def D(x,y):return x[0]*y[1]-x[1]*y[0]
def add(x,y):return (x[0]+y[0],x[1]+y[1])
def sub(x,y):return (x[0]-y[0],x[1]-y[1])
def mul(x,t):return (x[0]*t,x[1]*t)
def mv(M,x):return (M[0][0]*x[0]+M[0][1]*x[1],M[1][0]*x[0]+M[1][1]*x[1])
P=[(F(1,3),F(2,5)),(F(-4,7),F(3,2)),(F(7,5),F(-1,2)),(F(-2,3),F(-4,9))]
Mtests=0
for a,b,c in product(range(-3,4),repeat=3):
    M=((F(a),F(b)),(F(c),F(-a)));v=(F(2,7),F(-3,11))
    def Pol(x):return D(x,mv(M,x))+2*D(x,v)
    for x,y in product(P,repeat=2):
      Vx=add(mv(M,x),v);Vy=add(mv(M,y),v)
      assert D(sub(y,x),add(Vy,Vx))==Pol(y)-Pol(x)
      assert D(x,mv(M,y))==D(y,mv(M,x))
      Yx=add(x,Vx);Zx=sub(x,Vx);Yy=add(y,Vy);Zy=sub(y,Vy)
      assert D(sub(Yy,Zx),sub(Yx,Zy))==2*(Pol(y)-Pol(x))
      Mtests+=1
# Pinney support identity for exact ellipse squared support y=A+B cos2+C sin2,
# h^3(h+h'')=y²+y y''/2-(y')²/4 = A²-B²-C².
ellipses=0
for A,B,C in product(range(1,8),range(-4,5),range(-4,5)):
    if A*A<=B*B+C*C:continue
    for x,y in P:
      # normalize arbitrary rational vector without square roots for cos2/sin2
      d=x*x+y*y;c2=(x*x-y*y)/d;s2=2*x*y/d
      h2=A+B*c2+C*s2;hp=-2*B*s2+2*C*c2;hpp=-4*(h2-A)
      assert h2>0 and h2*h2+h2*hpp/2-hp*hp/4==A*A-B*B-C*C
      ellipses+=1
print("MATCH",2,Mtests,ellipses)
