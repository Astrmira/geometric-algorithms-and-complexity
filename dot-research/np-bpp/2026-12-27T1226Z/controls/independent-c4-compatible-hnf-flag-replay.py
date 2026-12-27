"""Fixed abstract rational lattice controls for one-shot compatible HNF flag.
No actual native-rank assumption. Requires SymPy.
"""
from random import Random
from math import lcm
import sympy as S
from sympy.matrices.normalforms import hermite_normal_form
rng=Random(20261227);total=0
for test in range(100):
    d=2+test%6;r=1+test%(d-1)
    cols=[]
    while len(cols)<r:
        c=S.Matrix([rng.randrange(-3,4) for _ in range(d)])
        if S.Matrix.hstack(*cols,c).rank()>len(cols):cols.append(c)
    for j in range(d):
        c=S.eye(d)[:,j]
        if S.Matrix.hstack(*cols,c).rank()>len(cols):cols.append(c)
        if len(cols)==d:break
    C=S.Matrix.hstack(*cols);CI=C.inv();D=lcm(*(int(x.q) for x in CI));W=D*CI;assert all(x.q==1 for x in W);W=W.applyfunc(int)
    H=hermite_normal_form(W);U=W.inv()*H
    assert all(x.q==1 for x in U) and abs(U.det())==1
    assert all(H[i,j]==0 for i in range(d) for j in range(i))
    # Fixed full-rank rational embedding B; arbitrary Euclidean coordinates.
    B=S.eye(d).col_join(S.Matrix(3,d,[S.Rational(rng.randrange(-4,5),2+rng.randrange(3)) for _ in range(3*d)]))
    A=B*U;stars=[]
    for j in range(d):
        z=A[:,j]
        for u in stars:z=z-z.dot(u)/u.dot(u)*u
        stars.append(z)
        if j<r:
            t=U.inv()*C[:,j]
            assert all(t[k]==0 for k in range(j+1,d)) and t[j]!=0 and all(x.q==1 for x in t)
            w=B*C[:,j]
            assert z.dot(z)<=w.dot(w)
            total+=1
print(f"PASS: 100 fixed rational lattice controls, {total} primitive-prefix/Gram–Schmidt inequalities.")
