"""Exact controls, not a finite replacement for the analytic theorem."""
import sympy as S
from math import factorial
from fractions import Fraction as Q
s,t,r=S.symbols('s t r',real=True)
q=S.sqrt(1+4*s*s)
p=S.Matrix([s,s*s,0])+r*(S.cos(t)*S.Matrix([-2*s,1,0])/q+S.sin(t)*S.Matrix([0,0,1]))
a=2*r*S.sin(t)/(q**3-2*r*S.cos(t))
assert S.simplify(p.diff(s).dot(p.diff(t)))==0
assert S.simplify(a.diff(s)+24*r*s*q*S.sin(t)/(q**3-2*r*S.cos(t))**2)==0
for f in [S.Integer(1),*p,p.dot(p)]:
    assert S.simplify(f.diff(s,t)-a*f.diff(s))==0
u=S.Symbol('u')
assert S.cancel(q.subs(s,u/(1-u**2))**2-((1+u*u)/(1-u*u))**2)==0
print("Parabolic tube: orthogonality, five PDE coordinates, gauge obstruction, rationalization passed")
e=Q(1,100)
assert 4*e+2*e*e<Q(1,16)
assert (2+e)/(1-e)<4 and 4*e<1
for d in range(1,17):
    W=S.Matrix([[S.Rational(i,d)**j for j in range(d+1)] for i in range(d+1)])
    inv=W.inv()
    assert inv*W==S.eye(d+1)
    assert max(sum(abs(x) for x in row) for row in inv.tolist())>=1
print("small rectangle constants and inverse interpolation d=1..16 passed")
# 6! H^6 2^(6D) ≤ 2^(42D+20), independent of queried parameters.
for D in range(1,128):
    H=3*2**(6*D)
    assert factorial(6)*H**6*2**(6*D)<=2**(42*D+20)
print("Cramer bound checked for D=1..127")
