#!/usr/bin/env python3
"""Independent symbolic checks of the key analytic residual descent identities."""
import sympy as s
C,U,D,W,p,x,f,A,L,z,c3,c4,V,P=s.symbols('C U D W p x f A L z c3 c4 V P')
Ab=1+A
q0H=p*p+2*W*p+D;q0L=p*p+2*U*p+C;q6H=x*x-2*W*x+D;q6L=x*x-2*U*x+C
Frel=(C+D-2*U*W)**2/((C-U*U)*(D-W*W))
den=C+D-2*U*W;detH=D-W*W;SW=2*U*D-W*(C+D)
assert s.cancel(s.diff(Frel,W)/Frel*den*detH+2*SW)==0
wd=s.symbols('wd')
Dsign=C-D+2*W*W-2*U*W+2*wd*SW
assert s.cancel((s.diff(Frel,D)+s.diff(Frel,W)*wd)/Frel*den*detH+Dsign)==0
Wsol=(f*(x*x+D)-Ab*(p+D/p)-c3)/(2*(f*x+Ab))
for k,want in [(p,Ab*(D/p**2-1)),(f,q6H),(A,-q0H/p),(c3,-1),(D,f-Ab/p)]:
 assert s.cancel(2*(f*x+Ab)*s.diff(Wsol,k)-s.sympify(want).subs(W,Wsol))==0
As=C-D+(C*W-D*U)/p+(U-W)*p
assert s.cancel((C/p**2-1)*q0H-(D/p**2-1)*q0L-2*As)==0
P0=z-2*U+C/z;ell=(p+x)/(z-x)
expr=(V+L*P0)/(z-x)
Sz=V+L*(x-2*U+2*C/z-C*x/z**2)
assert s.cancel(s.diff(expr,z)*(z-x)**2+Sz)==0
c2=1+C-z-C/z-(L-1)*P0
assert s.cancel(s.diff(c2,z)+L*(1-C/z**2))==0
g=Ab*q0L/p-V-c4-ell*(V+L*P0)
gp=Ab*(C/p**2-1)+(V+L*P0)/(z-x)
assert s.cancel(s.diff(g,p)+gp)==0
assert s.cancel(s.diff(g,V)+(1+ell))==0
assert s.cancel(s.diff(g,c4)+1)==0
assert s.cancel(s.diff(g,A)-q0L/p)==0
assert s.cancel(s.diff(g,L)+ell*P0)==0
# Zero-input p equation and exact source boundary formula.
E=x*(C-1)-2*C+2*U;Z=(C-1)*(x-1)
poly=s.expand((C-x)*(p*p+(2*C-x*(C-1))*p+C)-p*(p+x)*Z)
assert s.expand(poly+(C+p)*(C*p*x-2*C*p-C+p+x))==0
# Joint two-disk squared-distance identity.
wx,wy,bx,by,jx,lam,R0,RA=s.symbols('wx wy bx by jx lam R0 RA')
cx=lam*bx+(1-lam)*jx;cy=lam*by
lhs=lam*((wx-bx)**2+(wy-by)**2)+(1-lam)*((wx-jx)**2+wy**2)
rhs=(wx-cx)**2+(wy-cy)**2+lam*(1-lam)*((bx-jx)**2+by**2)
assert s.expand(lhs-rhs)==0
print("all symbolic descent, boundary and weighted-disk identities passed")
