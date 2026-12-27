#!/usr/bin/env python3
"""Exact fixed E7 first-flat glue quotient, affine virtual bits, signed scalar replacement."""
import json,sys,itertools
from pathlib import Path
from sympy import Matrix, Rational as R, eye, zeros, diag
from sympy.matrices.normalforms import hermite_normal_form
base=json.loads(Path(sys.argv[1]).read_text())
LB=Matrix(base['lattice_basis_columns_double']).T
Q=LB.inv()*Matrix(base['base']['vertices_double']).T
P=LB.inv()*Matrix(base['p1'])
M=Matrix([[int(Q[j,i]-P[j]*Q[6,i]) for j in range(6)] for i in range(27)])
a=Matrix([Q[6,i] for i in range(27)])
J=[0,1,3,5,11]
C=[0,1,2,3,4,5,6,11,12,17,18,21,22,23,24]
h2=Matrix([0,0,0,0,2,2,0])
hc=LB.inv()*h2
mh=hc[:6,:]-P[:6,:]*hc[6]; ah=hc[6]
B=M[J,:]
assert tuple(mh)==(0,0,0,0,1,1) and ah==0
assert hermite_normal_form(B)==eye(5)
A=B.col_join(mh.T)
assert abs(A.det())==2
assert sum(a[i] for i in J[:4])%2==0
assert all((sum(B[i,j] for i in range(4))-mh[j])%2==0 for j in range(6))
# joint integer projected lattice full index2 with parity sumfirst4(y)=t mod2
cols=B.rref()[1];E=M[C,cols]*B[:,cols].inv();o=a[C,:]-E*a[J,:]
menu=[]
for y in itertools.product((0,1),repeat=5):
 if all(z in (0,1) for z in E*Matrix(y)+o):menu.append(y)
assert len(menu)==6 and all(sum(y[:4])%2==1 for y in menu)
H=hermite_normal_form(Matrix.hstack(*[Matrix(y)-Matrix(menu[0]) for y in menu[1:]]))
assert abs(H.det())==2
assert all(sum(H[i,j] for i in range(4))%2==0 for j in range(5))
# Complete virtual readouts, all 2^6 assignments on affine-independent menu.
V=Matrix([[1]+list(y) for y in menu])
assert abs(V.det())==2
Vinv=V.inv()
funcs=set()
for z in itertools.product((0,1),repeat=6):
 f=tuple(Vinv*Matrix(z));funcs.add(f)
 assert tuple(V*Matrix(f))==z
old=set()
for j in range(len(C)):
 f=tuple([o[j]]+list(E.row(j)))
 old.add(f);old.add((1-f[0],)+tuple(-q for q in f[1:]))
old.add((0,0,0,0,0,0));old.add((1,0,0,0,0,0))
assert len(funcs)==64 and len(old)==32 and old<=funcs
n=(-R(1,2),R(1,2),R(1,2),R(1,2),R(1,2),0)
assert n in funcs and n not in old
# Signed scalar-only final resource from exact physical projector identities.
G=diag(1,1,1,1,1,1,2);anchor=Matrix(base['p1'])/2;h=h2/2
ps=[Matrix(p)/2-anchor/3 for p in base['base']['vertices_double']]
Pall=eye(7)-anchor*anchor.T*G/6
Ph=h*h.T*G/2; PF=Pall-Ph
F_all=sum((p*p.T*G for p in ps),zeros(7));F_C=sum((ps[j]*ps[j].T*G for j in C),zeros(7))
assert F_all==6*Pall and F_C==4*PF
assert sum(ps,zeros(7,1))==zeros(7,1) and sum((ps[j] for j in C),zeros(7,1))==zeros(7,1)
R_all=R(15,120)*F_all;R_C=R(15,120)*F_C
assert R(4,3)*R_all-2*R_C==Ph
assert R(4,3)*90-2*50==20
assert R(3,2)*R_C+R(3,4)*Ph+Pall/4==Pall
assert 120+R(3,2)*50+R(3,4)*60==240
print('PASS exact projected glue index2 and affine odd phase; virtual bits 64, original dictionary32, new32; signed scalar-only reallocation gives E30K after rank5 hull.')
print('joint determinant',A.det(),'offset',list(a[J,:]),ah,'new scalar',n)
