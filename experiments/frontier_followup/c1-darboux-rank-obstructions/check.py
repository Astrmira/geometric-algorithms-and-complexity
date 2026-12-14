import sympy as S
x,y,z=S.symbols('x y z')
p=S.Matrix([x,y,z])
q=p.dot(p)
a=S.symbols('a')
v=S.Matrix(S.symbols('v:3'))
m=S.Matrix(3,3,S.symbols('m:9'))
def F(p):
    t=p.dot(p)
    return a*t**2+v.dot(p)*t+p.dot(m*p)
assert S.cancel(q**2*F(p/q)-(a+v.dot(p)+p.dot(m*p)))==0
L=S.diag(1,1,1,1,-1)
A=S.diag(1,2,3,4,-S.Rational(5,2))
w=S.Matrix([1,0,0,1,S.sqrt(2)])
assert w.dot(L*w)==w.dot(A*w)==0
assert len((L*A).eigenvals())==5
assert all(u.dot(L*u)!=0 for _,_,U in (L*A).eigenvects() for u in U)
b=S.Matrix([1,x,y,z,q])
P=[S.Poly(b[i]*b[j],x,y,z) for i in range(5) for j in range(i,5)]
mons=sorted({m for f in P for m in f.monoms()})
assert S.Matrix([[f.coeff_monomial(m) for m in mons] for f in P]).rank()==14
print("inversion, smooth Lorentz obstruction and 14-dimensional rank exact")
