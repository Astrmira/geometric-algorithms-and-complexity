"""Exact signed interpolation, characteristic recurrence and mixed PDE controls."""
import sympy as S
from math import comb
from fractions import Fraction as Q
l,r,a,w,t,D=S.symbols('l r a w t D',real=True)
f=S.sqrt(l-a)*S.sqrt(r-a)
assert S.simplify(2*(r-l)*f.diff(l,r)-f.diff(l)+f.diff(r))==0
G=S.sqrt(D*w-a)*S.sqrt(t*t-a)/t
A=D*w/(t*(t*t-D*w))
B=-D/(2*(t*t-D*w))
C=B/t
assert S.factor(G.diff(w,t)-A*G.diff(w)-B*G.diff(t)-C*G)==0
print("spectral and long-strip PDE verified")
for m,n in [(1,0),(0,-1)]:
    E=[m-2*i for i in range(1 if m==0 else 0,6 if m==0 else 5)]+[n+2*i for i in range(1 if n==0 else 0,6 if n==0 else 5)]
    assert len(set(E))==10 and 0 not in E
    mat=S.Matrix([[S.Rational(10+j,10)**e for e in [0]+E] for j in range(11)])
    assert mat.det()!=0
    print('Laurent menu',E,'plus constant: invertible')
z=S.Symbol('z')
for roots in ([1,2,3,4,5],[0,1,1,1,0],[-2*S.I,2*S.I,0,0,1]):
    poly=S.Poly(S.prod(z-i for i in roots),z)
    for k in range(1,21):
        moment=lambda j:sum((i+1)*v**j for i,v in enumerate(roots))
        assert S.expand(sum(poly.nth(j)*moment(k+j) for j in range(6)))==0
print("60 moments incl. repeated and complex roots verified")
for roots in ([-3,-2,2,S.I,-S.I],[-2,0,5,S.I,-S.I]):
    for u,v in [(roots[0],roots[1]),(roots[1],roots[1]),(roots[1],roots[2]),(S.Rational(roots[0]+roots[1],2),S.Rational(roots[1]+roots[2],2))]:
        M=[S.cancel((x-u)*(x-v)/S.prod(x-y for y in roots if y!=x)) for x in roots]
        assert all(x>=0 for x in M[:3])
        for k in range(3):
            assert S.simplify(sum(w*a**k for w,a in zip(M,roots)))==int(k==2)
print("eight spectral chambers incl. ties verified")
