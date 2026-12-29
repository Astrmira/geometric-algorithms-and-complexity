"""Exact mass controls for good and unbalanced endpoint models."""
from fractions import Fraction as F
def power2(i):return F(1<<i) if i>=0 else F(1,1<<(-i))
def parameters(n):
 u=4**n
 return power2(-u),power2(-(u//4)),power2(-(3*u//2))
def area_line(a,b,va,vb):return (b-a)*(va+vb)/2
def moment_line(a,b,va,vb):
 l=b-a
 return a*l*(va+vb)/2+l*l*(va+2*vb)/6
for n in range(1,7):
 t,a,d=parameters(n);tp,ap,_=parameters(n+1)
 assert tp==t**4 and ap==t and a**4==t and d*d==t**3
 assert t+d<1 and tp<t
 # Before this ramp the model density is bounded by t+ap.
 before_upper=t*t/2+ap*t
 ramp=area_line(t,t+d,t+ap,t+d+a)
 moment=moment_line(t,t+d,t+ap,t+d+a)
 assert ramp>=a*d/2
 L=t+d
 bary_lower=moment/(L*(before_upper+ramp))
 assert 0<bary_lower<1 and before_upper/ramp<=3*a
 assert 1-bary_lower <= 3*a+d/t
 print("n",n,"t=2^(-%d)"%(4**n),"mass-before/ramp<=3*2^(-%d)"%(4**(n-1)),"barycenter-gap<=3*2^(-%d)+2^(-%d)"%(4**(n-1),4**n//2))
# Exact squared dyadic controls for good h=t+sqrt(t): scale-4 doubling <=4.
for m in range(1,17):
 t=power2(-2*m);r=power2(-m)
 assert 4*t+2*r<=4*(t+r)
print("verified good model at 16 squared dyadic pairs; bad model at 6 nested scales")
