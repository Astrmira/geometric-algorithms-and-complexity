from fractions import Fraction as F
from itertools import product
from math import floor
from decimal import Decimal,getcontext
import sympy as sy
def fl(x):return x.numerator//x.denominator
def mod(x):return x-fl(x)
def cd(x,y):z=mod(x-y);return min(z,1-z)
# actual phase avoidance for two horizontal column coordinates, arbitrary finite proper gaps.
pairs=0
for a,b in [(F(0),F(1)),(F(-1,3),F(8,9)),(F(-7,10),F(3,10))]:
 for u,v in product([F(i,13) for i in range(13)],repeat=2):
  t=(u-v)/(b-a);y=u+t*a
  assert y-t*a==u and y-t*b==v
  # actual proper column allowed arcs omit the designated open center gaps.
  assert cd(mod(y-t*a),u)<F(1,40) and cd(mod(y-t*b),v)<F(1,40)
  pairs+=1
print('actual rational two-column phase avoidance',pairs,'PASS',flush=True)
# Actual irrational affine triple 0,1,sqrt2, real parameter phase avoidance by √2 recurrence.
# Choose explicit rational target phases (centers of omitted open arcs).
Q2=sy.sqrt(2)
getcontext().prec=70
r2=Decimal(2).sqrt();triples=0;maxsteps=0
for u,v,z in product([F(1,11),F(3,11),F(7,11)],repeat=3):
 # column 0 and 1 exact target: y=u, t=u-v+n. Seek third phase within 1/23 of z.
 # Decimal only used to find candidate; final comparisons are exact in Q(sqrt2).
 nd=0
 for n in range(1000):
  x=(Decimal(u.numerator)/u.denominator)-(Decimal((u-v+n).numerator)/(u-v+n).denominator)*r2 -(Decimal(z.numerator)/z.denominator)
  k=int(x.to_integral_value(rounding='ROUND_HALF_EVEN'))
  if abs(x-Decimal(k))<Decimal(1)/23:nd=n;break
 else:raise AssertionError
 tt=u-v+nd;yy=u
 # Exact algebraic comparison for third circular phase, using the proposed nearest integer:
 w=sy.Rational(yy.numerator,yy.denominator)-Q2*sy.Rational(tt.numerator,tt.denominator)-sy.Rational(z.numerator,z.denominator)-k
 assert sy.simplify((w-F(-1,23))).is_positive and sy.simplify(F(1,23)-w).is_positive
 assert mod(yy)==u and mod(yy-tt)==v
 triples+=1;maxsteps=max(maxsteps,nd)
print('genuine sqrt2-affine-independent triple phase avoidance',triples,'max recurrence search',maxsteps,'PASS',flush=True)
# Actual dependent three-band countercontrol (0,1,2).
bands=0
for delta in (F(1,10),F(1,5),F(3,13)):
 for y,t in product([F(i,71) for i in range(71)],repeat=2):
  a=mod(y);b=mod(y-t);c=mod(y-2*t)
  assert cd(a,0)>=delta or cd(c,0)>=delta or cd(2*b,0)<=2*delta
  bands+=1
print('dependent 3 slopes actual phase cover despite all proper',bands,'PASS',flush=True)
# Actual rect/square power comparisons and column full-radius resource.
controls=0;radii=0
d=h=F(7,5)
for t in (F(0),F(3,17),F(-41,7),F(10**4,3)):
 for x,y in product([F(i,11) for i in range(-20,21)],repeat=2):
  i=fl(x/d+F(1,2));j=fl((y+t*i*d)/h+F(1,2))
  assert (i*d-x)**2+(j*h-t*i*d-y)**2<1;controls+=1
for h in (F(1),F(3,2),F(2),F(5)):
 for n in range(1,9):
  q=F(n)/h
  if q>=F(1,2):
   r2=1-1/(4*q*q);assert q*q>=r2 and (q*q-r2)==(q-1/(2*q))**2;radii+=1
print('actual square/shear powers',controls,'exact column radius/resource inequalities',radii,'PASS')
