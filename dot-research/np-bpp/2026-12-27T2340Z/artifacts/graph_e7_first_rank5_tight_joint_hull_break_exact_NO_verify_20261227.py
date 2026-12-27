#!/usr/bin/env python3
"""Exact first failing E7 proper-flat and tight rank5 joint frame verifier."""
import json,sys,itertools,math
from pathlib import Path
from fractions import Fraction
from sympy import Matrix, Rational as R, diag,zeros,eye
from sympy.matrices.normalforms import hermite_normal_form
base=json.loads(Path(sys.argv[1]).read_text())
LB=Matrix(base['lattice_basis_columns_double']).T
Q=LB.inv()*Matrix(base['base']['vertices_double']).T
P=LB.inv()*Matrix(base['p1'])
assert P[6]==1 and all(x.q==1 for x in Q)
M=Matrix([[int(Q[j,i]-P[j]*Q[6,i]) for j in range(6)] for i in range(27)])
a=Matrix([Q[6,i] for i in range(27)])
I=[0,1,3,5,11]
C=[0,1,2,3,4,5,6,11,12,17,18,21,22,23,24]
B=M[I,:];H=hermite_normal_form(B)
assert H==eye(5)
assert [j for j in range(27) if B.col_join(M[j,:]).rank()==5]==C
cols=B.rref()[1]
E=M[C,cols]*B[:,cols].inv()
o=a[C,:]-E*a[I,:]
A=[]
for p in itertools.product([0,1],repeat=5):
 z=E*Matrix(p)+o
 if all(x in (0,1) for x in z):A.append(p)
assert A==[(0,0,0,1,0),(0,0,1,0,0),(0,1,0,0,0),(0,1,1,1,1),(1,0,0,0,0),(1,0,0,0,1)]
F=hermite_normal_form(Matrix.hstack(*[Matrix(p)-Matrix(A[0]) for p in A[1:]]))
assert F==Matrix([[2,1,1,1,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]])
assert all(sum(p[:4])%2==1 for p in A)
assert abs(F.det())==2
G=diag(1,1,1,1,1,1,2)
anchor=Matrix(base['p1'])/2
ps=[Matrix(p)/2-anchor/3 for p in base['base']['vertices_double']]
K=Matrix.hstack(*[ps[i] for i in I])
proj=K*(K.T*G*K).inv()*K.T*G
Fframe=sum((ps[i]*ps[i].T*G for i in C),zeros(7))
assert Fframe==4*proj
assert sum((ps[i] for i in C),zeros(7,1))==zeros(7,1)
assert sum((p*p.T*G for p in ps),zeros(7))==6*eye(7)-anchor*anchor.T*G
ell=Matrix([R(-1,2),R(1,2),R(1,2),R(1,2),R(-1,2),R(1,2),0])
assert (ell.T*G*anchor)[0]==1
assert all(x.q==1 for x in ell.T*G*(LB/2))
evals=ell.T*G*(Matrix(base['base']['vertices_double']).T/2)
assert all(x.q==1 for x in evals)
assert [evals[i] for i in I]==[0]*5
# Kfold physical constants, evaluate K=1 (homogeneously scale)
assert R(15*4,20*6)==R(1,2)
assert 15*15*R(2,9)==50
assert R(1,2)*120*R(5,6)==50
print('PASS full first flat, 6 Boolean menu words, index2 parity hull, frame4P, sum0, explicit Eval excluded.')
print('basis',I,'closure',C,'menu',A,'HNF',F.tolist())
print('dependent readouts rows [offset,coefficients]:')
for j,i in enumerate(C):print(i,[str(o[j])]+[str(x) for x in E.row(j)])
# New scalar after actual rank5 joint minimizer integer-hull restriction.
h=Matrix([0,0,0,0,1,1,0])
assert (h.T*G*anchor)[0]==0 and (h.T*G*h)[0]==2
assert proj*h==zeros(7,1) and proj+ h*h.T*G/2==eye(7)-anchor*anchor.T*G/6
qnew=(sum((Matrix(base['base']['vertices_double'][i])/2 for i in I[:4]),zeros(7,1))-anchor)/2
assert qnew==Matrix([R(-1,2),R(-1,2),R(-1,2),R(-1,2),0,0,0])
qp=anchor/2-h/2
diff=(LB/2).inv()*(qp-qnew)
assert all(x.q==1 for x in diff)
assert (qp.T*G*anchor)[0]==3 and (qp.T*G*qp)[0]==2
# ell* nearest actual evaluation satisfying revised hull.
ellstar=Matrix([0,0,0,0,1,0,R(-1,2)])
assert (ellstar.T*G*anchor)[0]==1
assert all(x.q==1 for x in ellstar.T*G*(LB/2))
xs=list(ellstar.T*G*(Matrix(base['base']['vertices_double']).T/2))
assert all(x.q==1 for x in xs)
assert tuple(xs[i] for i in I)==(1,0,0,0,0)
assert (ellstar.T*G*qp)[0]==0
theta=ellstar-anchor/6
assert (theta.T*G*theta)[0]==R(4,3)
assert 120*(theta.T*G*proj*theta)[0]==100
assert 120*(theta.T*G*h*h.T*G*theta)[0]/2==60
norm=sum(15*x*x + 10*(math.floor((1-x)/2)**2+math.ceil((1-x)/2)**2) for x in xs)
assert norm==345 and norm-315==30
print('PASS qprime coset integer, revised scalar complement 60K, rank5 F100K; actual ellstar gives E30K.',{str(x):xs.count(x) for x in set(xs)})
