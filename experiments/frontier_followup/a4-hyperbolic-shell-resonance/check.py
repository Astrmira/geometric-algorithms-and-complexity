from fractions import Fraction as F
from math import sqrt
class Q:
 def __init__(self,a=0,b=0):
  self.a,self.b=(a.a,a.b) if isinstance(a,Q)else(F(a),F(b))
 def __add__(self,o):
  o=Q(o);return Q(self.a+o.a,self.b+o.b)
 __radd__=__add__
 def __neg__(self):return Q(-self.a,-self.b)
 def __sub__(self,o):return self+-Q(o)
 def __rsub__(self,o):return Q(o)+-self
 def __mul__(self,o):
  o=Q(o);return Q(self.a*o.a+F(3,7)*self.b*o.b,self.a*o.b+self.b*o.a)
 __rmul__=__mul__
 def __truediv__(self,o):
  o=Q(o);d=o.a*o.a-F(3,7)*o.b*o.b
  return (self*Q(o.a/d,-o.b/d))
 def __rtruediv__(self,o):return Q(o)/self
 def __bool__(self):return bool(self.a or self.b)
 def __float__(self):return float(self.a)+float(self.b)*sqrt(3/7)
 def iv(self):
  return sorted(self.a+self.b*t for t in (F(6546536707079770,10**16),F(6546536707079773,10**16)))
s=Q(0,1);g=1-s;c0=g/2;W0=1/c0
p=[Q(1),s]
for l in range(1,61):p.append(((2*l+1)*s*p[l]-l*p[l-1])/(l+1))
bad=[l for l in range(1,61)if not (p[l-1]-p[l+1])]
assert bad==[4] and not (p[4]+F(3,7))
dct={0:F(3,8),2:F(-30,8),4:F(35,8)}
a4=9*sum(x*y*z/F(i+j+k+1)for i,x in dct.items()for j,y in dct.items()for k,z in dct.items())
assert a4==F(162,1001)
a=(g-s*p[4])/2;b=(g*p[4]-s)/2;d=(g-s)*p[4]*a4/2
for direction,q,h in [(1,F(-99,100),F(1)),(-1,F(23,10),F(-1))]:
 if direction==1:
  m1,m2=F(61,63),F(61,65)
 else:
  A,B=F(19,2),F(13)
  m1,m2=A/(A+B),A*(A+1)/((A+B)*(A+B+1))
 rho=(35*m2-30*m1+3)/8
 if direction<0:assert rho==F(-18,47)
 A=direction*W0*(a+q*d)
 assert (A/rho).iv()[0]>0
 mass=(A/(9*rho)-direction*q*W0*b/9)/c0
 assert mass.iv()[1]<-F(3,20)
 print(direction,'rho',rho,'first-order primal mass',float(mass),'certified < -3/20')
print('only cap null multiplier among degrees 1..60: 4')
print('baseline LP at resonant horizon',float(W0))
# Euclidean limit of generic formula at fixed s=1/2: external exact control.
for p,d,c,target in [(F(1,2),1,F(3,16),F(-4,3)),(F(-1,8),F(3,2),F(3,32),F(-12))]:
 a=(1-p)/4;b=(p-1)/4;m=F(d,8)-F(1,4)+p/4
 assert 16*(a*b/c-m)==target
print('generic coefficient recovers exact Euclidean dipole and quadrupole')
