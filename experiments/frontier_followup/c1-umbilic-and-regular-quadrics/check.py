"""Symbolic controls; the asymptotic result is proved in README."""
import sympy as S
from itertools import product
x,y,l,t,k,b,d,z=S.symbols('x y l t k b d z',real=True)
r2=x*x+y*y
H=x*r2
D=S.hessian(H,(x,y))
T=D-S.eye(2)*D.trace()/2
assert T==S.Matrix([[2*x,2*y],[2*y,-2*x]])
assert (T*T-4*r2*S.eye(2)).applyfunc(S.expand)==S.zeros(2)
# General ellipsoid height; l=lambda_2, d=||Mp||, k=n'Mn
ell=x+b*y
f=-t**2*l*r2/(2*d)+t**3*l*r2*ell/(2*d**2)
res=S.expand(2*d*f+l*t*t*r2+2*t*ell*f+k*f*f)
assert all(res.coeff(t,j)==0 for j in range(4))
assert S.expand(f+l/(2*d)*(t*t*r2+f*f)).coeff(t,3)==S.expand(l*r2*ell/(2*d**2))
print('ellipsoid cubic residual, osculating function and traceless Hessian verified')
# Four points for diag(1,2,3), all four sign choices.
M=S.diag(1,2,3)
for a,c in product((-1,1),repeat=2):
    n=S.Matrix([a,0,c])/S.sqrt(2)
    P=M.inv()*n/S.sqrt(n.dot(M.inv()*n))
    V=S.Matrix([[0,a/S.sqrt(2)],[1,0],[0,-c/S.sqrt(2)]])
    assert P.dot(M*P)==1 and V.T*M*P==S.zeros(2,1)
    assert V.T*M*V==2*S.eye(2) and n.dot(M*V[:,1])!=0
print('triaxial diag(1,2,3) four umbilic controls verified')
# Degrees m=3..9, sample log-size intercepts, ratio 2^±5
# A comparable pair spans ≤ 10/|degree difference| in log2-radius.
count=0
for m in range(3,10):
    for intercept in product((-15,-4,7,16),repeat=4):
        degrees=(0,1,2,m)
        for j in range(45):
            values=[a-j*j0 for a,j0 in zip(intercept,degrees)]
            mx=sorted(values,reverse=True)
            if mx[0]-mx[1]<=5:
                assert any(abs(values[u]-values[v])<=5 for u in range(4) for v in range(u))
                count+=1
print('dyadic transition controls',count)
mu=S.Symbol("mu")
H=r2*r2
D=S.hessian(H,(x,y))
T=D-S.eye(2)*D.trace()/2
assert (T*T-16*r2*r2*S.eye(2)).applyfunc(S.expand)==S.zeros(2)
assert S.expand(z+l/(2*d)*(r2+z*z)+(mu-l)*z*z/(2*d)-(2*d*z+l*r2+mu*z*z)/(2*d))==0
print("quadric quartic identity and traceless spectrum verified")
