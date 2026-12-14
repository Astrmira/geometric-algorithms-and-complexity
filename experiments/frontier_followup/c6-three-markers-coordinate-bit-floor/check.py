import sympy as s
a,b,x,X,y,Y,t=s.symbols('a b x X y Y t')
P=s.Poly((t-x)*(t-X)*(t+y)*(t+Y),t)
_,d1,e2,d3,e4=P.all_coeffs()
e1,e3=-d1,-d3
Q=t*t+e1*t+1+e1**2-e2
g=s.Poly(P.as_expr()*Q,t)
assert g.nth(6)==1 and g.nth(5)==0 and g.nth(4)==1
F=s.expand((1+e1**2-e2)*e2-e1*e3+(2+e1**2-e2)*e4)
assert s.expand(F-g.nth(2)-g.nth(0))==0
f=s.expand(F.subs({x:a,X:a,y:b,Y:b}))
assert f==3*a**4*b**2-4*a**3*b**3+3*a**2*b**4+3*a**4-12*a**3*b+16*a**2*b**2-12*a*b**3+3*b**4+a*a-4*a*b+b*b
assert s.expand(f.xreplace({a:b,b:a})-f)==0
T=s.resultant(f,f.diff(a),a)
R=s.expand(48*(b*b+1)*(3*b*b+1)*(3*b**8-2*b**6-14*b*b-3)*(45*b**10-213*b**8+14*b**6+594*b**4+357*b*b+3))
assert T==s.expand(R*b*b)
assert s.gcd(s.Poly(R,b),s.Poly(R.diff(b),b)).degree()==0
print('quartic residual, symmetric diagonal, resultant verified; reduced resultant squarefree')
