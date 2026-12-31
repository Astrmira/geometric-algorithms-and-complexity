from fractions import Fraction as F
from itertools import product
import math
T=list(map(F,['1/1000','1/64','1/8','1/4','1/2','3/4','1','5/4','2','3','4','8','64','1000']))
R=list(map(F,['1001/1000','7/5','2','3','32404/10000','4','7','100']))
n=0
for t,r in product(T,R):
 p=(r-1)*t/(r+t*t);q=(r-1)*t/(1+r*t*t)
 assert p>0 and q>0 and p*q<1
 assert p*q*(t*t-1)+(q-p)*t==0
 assert t-1/t==1/q-1/p
 assert p<t<1/q
 rr=(t+q)/(t*(1-t*q));ss=t*(1+t*p)/(t-p)
 assert rr==ss==r
 assert (t-p)/(1+t*p)==t/r
 assert (t+q)/(1-t*q)==t*r
 n+=1
print('INVERSE actual rational metrics',n)
# Quadratic field arithmetic in basis 1,t, t²=1+d*t.
def test(p,q):
 d=1/q-1/p
 def C(x):return F(x),F(0)
 t=(F(0),F(1))
 def add(a,b):return a[0]+b[0],a[1]+b[1]
 def sub(a,b):return a[0]-b[0],a[1]-b[1]
 def mul(a,b):return a[0]*b[0]+a[1]*b[1],a[0]*b[1]+a[1]*b[0]+d*a[1]*b[1]
 def inv(a):
  X,Y=a;det=X*(X+d*Y)-Y*Y
  # If t happens rational this representation is quotient algebra; the
  # inverses used below still exist unless the negative conjugate kills
  # the denominator. In that exceptional case use the rational root.
  assert det;return (X+d*Y)/det,-Y/det
 def div(a,b):return mul(a,inv(b))
 def sign(a):
  X,Y=a
  if not Y:return (X>0)-(X<0)
  # t>0 and t²-dt-1=0; threshold h positive iff P(h)
  h=-X/Y
  if h<=0:return (Y>0)-(Y<0)
  z=h*h-d*h-1
  return ((z<0)-(z>0))*((Y>0)-(Y<0))
 assert sign(sub(t,C(p)))>0 and sign(sub(C(1/q),t))>0
 r_num=add(t,C(q));r_den=mul(t,sub(C(1),mul(t,C(q))))
 rs_num=mul(t,add(C(1),mul(t,C(p))));rs_den=sub(t,C(p))
 assert mul(r_num,rs_den)==mul(rs_num,r_den)
 assert sign(sub(r_num,r_den))>0 and sign(r_den)>0
 # Verify exact formulas for forward motion without any division in field.
 # p(r+t²)=(r−1)t, q(1+r*t²)=(r−1)t.
 lhs=mul(C(p),add(r_num,mul(r_den,mul(t,t))))
 rhs=mul(sub(r_num,r_den),t);assert lhs==rhs
 assert mul(C(q),add(r_den,mul(r_num,mul(t,t))))==rhs
 return d*d+4
N=0;square=0
for p,q in product(list(map(F,['1/100','1/10','1/6','1/5','1/4','1/3','1/2','2/3','3/4','1','5/4','3/2','2','3','4','5','8','16','32'])),repeat=2):
 if p*q>=1:continue
 D=test(p,q);N+=1
 square+=math.isqrt(D.numerator)**2==D.numerator and math.isqrt(D.denominator)**2==D.denominator
print('INVERSE arbitrary rational motions',N,'rational discriminants',square,'quadratic controls',N-square)
