#!/usr/bin/env python3
import sympy as S
x,y,z,A,B,C,D,E,H,J,k=S.symbols('x y z A B C D E H J k')
F=A*x*x+B*x*y+C*y*y+D*x**3+E*x*x*y+H*x*y*y+J*y**3
# A=0 is forced by a tangent-normalized O(x²) graph.
assert S.expand(F.subs(y,k*x*x)/x**2).subs(x,0)==A
G=S.expand(F.subs({A:0,y:x*z})/x**2)
assert S.simplify(G-(B*z+C*z*z+x*(D+E*z+H*z*z+J*z**3)))==0
assert S.diff(G,z).subs({x:0,z:0})==B
# If Q2 is double tangent, then pure x³ term forced 0.
F2=F.subs({A:0,B:0})
assert S.expand(F2.subs(y,k*x*x)/x**3).subs(x,0)==D
assert S.factor(F2.subs(D,0))==y*(C*y+E*x**2+H*x*y+J*y**2)
# Nodal branch.
node=y*y-x*x-x**3
node_shear=S.expand(node.subs(y,y+x))
assert node_shear==2*x*y+y*y-x**3
branch=x*S.sqrt(1+x)
assert S.simplify(node.subs(y,branch))==0
assert S.diff(branch,x).subs(x,0)==1
assert S.diff(branch,x,2).subs(x,0)==1
assert S.diff(branch,x,3).subs(x,0)==-S.Rational(3,4)
# Cusp excluded by Lipschitz slope (y/x² diverges), and conic tangent switch.
cusp=x**S.Rational(3,2)
assert S.limit(cusp/x**2,x,0,dir='+')==S.oo
assert S.diff(cusp,x,2)==3/(4*S.sqrt(x))
switch=y*(y-x*x)
assert switch.subs(y,0)==0 and switch.subs(y,x*x)==0
assert S.diff(x*x,x).subs(x,0)==0 and S.diff(x*x,x,2)==2
# Irreducible conic with tangent y=0 cannot have zero contact quadratic.
Q=B*y+C*x*x+D*x*y+E*y*y
assert S.expand(Q.subs(y,k*x*x)/x**2).subs(x,0)==B*k+C
assert S.factor(Q.subs(C,0))==y*(B+D*x+E*y)
print("all symbolic division, simple/double tangent, node, cusp, line-conic switch controls passed")
