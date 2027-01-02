from two import *
from pathlib import Path
import json
P=Path(__file__).resolve().parent
z=json.loads((P/'obstruction.json').read_text());X=[tuple(map(F,p))for p in z['old_points']];Y=[tuple(map(F,p))for p in z['alternate_integer_realization']];sx,sy,sp=map(tuple,[z['sx'],z['sy'],z['sp']]);n=len(X);assert n==6 and hull(X)==X and all(det(*T)!=0 for T in combinations(X,3));A=cell(X,X,sx);B=cell(X,X,sy)
# Individual insertions explicitly verified with exact rational samples.
x=tuple(map(F,z['cell_x_sample']));y=tuple(map(F,z['cell_y_sample']));assert tuple(sgn(det(a,b,x))for a,b in combinations(X,2))==sx and tuple(sgn(det(a,b,y))for a,b in combinations(X,2))==sy
assert A==[(F(-3),F(-7)),(F(6,35),F(-171,35)),(F(-139,71),F(-312,71))];assert B==[(F(-5,7),F(-9,7)),(F(2,21),F(-23,21)),(F(-3,7),F(-4,7))]
Q=[det(X[5],a,b)for a in A for b in B];assert min(Q)==F(3298,245)>0 and sp[5]==-1
assert solve_cells(X,A,B,sx,sy,sp) is None and fast_cells(X,A,B,sx,sy,sp) is None
# Even each cell is crossed by some directed line with the desired all-six old-side pattern.
assert fast_cells(X,A,A,sx,sx,sp) is not None and fast_cells(X,B,B,sy,sy,sp) is not None
# The full requested table is independently GENUINE on alternate old coordinates.
assert len(Y)==8 and len(set(Y))==8;R=[sgn(det(*T))for T in combinations(Y,3)];assert 0 not in R and R==z['signs'];assert [sgn(det(*T))for T in combinations(X,3)]==[sgn(det(*T))for T in combinations(Y[:6],3)]
assert sx==tuple(sgn(det(a,b,Y[6]))for a,b in combinations(Y[:6],2)) and sy==tuple(sgn(det(a,b,Y[7]))for a,b in combinations(Y[:6],2)) and sp==tuple(sgn(det(a,Y[6],Y[7]))for a in Y[:6]);assert all(det(Y[a],Y[(a+1)%6],p)>0 for a in range(6)for i,p in enumerate(Y)if i not in(a,(a+1)%6));assert det(Y[0],Y[6],Y[7])*det(Y[3],Y[6],Y[7])<0
C=[sum(len(hull(T))==len(T)for T in combinations(Y,k)) if k>=3 else len(list(combinations(Y,k)))for k in range(8)];assert C[7]==0
print('MATCH actual fixed-coordinate obstruction; min forbidden determinant',min(Q),'all nine vertex pairs positive; convex subset counts',C,flush=True)
print('MATCH distinct actual alternate realization with same old abstract signs, all 56 strict triples and no7, gate/hull exact',flush=True)
