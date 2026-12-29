#!/usr/bin/env python3
"""Independent exact source-family coefficient/nondegeneracy audit."""
import sympy as s
r,t,q,c=s.symbols('r t q c')
A=r*(q+t)-1;p=r/A;d=1+t*t;U=2*t-r*d;V=1-t*t+r*t*d
B=-t+c*U/2;C=t*t+c*V
Q=lambda x,y:x*x+2*B*x*y+C*y*y
X=q/(1+q*q);Y=1/(1+q*q);Zx=t/d;Zy=1/d
rows=s.Matrix([[p,0,Q(p,0),1],[X,Y,Q(X,Y),1],[Zx,Zy,Q(Zx,Zy),1],[V,-U,2*(Zx+B*Zy)*V-2*(B*Zx+C*Zy)*U,0]])
det=s.factor(rows.det(method='domain-ge'))
w=r*t-1;k=r*r+w*w;M=r*(q+r*d-t);Z=1+k+2*w
assert s.cancel(M-(A+k))==0
assert s.cancel(q-t-(M-Z)/r)==0
expected=-(q-t)*(M/r)*(M-1)/((q*q+1)**2*A)
assert s.cancel(s.diff(det,c)-expected)==0
kap=(M*M-A*(Z-M))/(A*M*(1-M))
assert s.cancel(det.subs(c,kap))==0
print("coefficient = -(q-t)*(M/r)*(M-1)/((q^2+1)^2*A) ; nonzero on admissible domain")
print("source kappa formula is unique, exact determinant zero verified")
