from itertools import combinations
from fractions import Fraction as F
import sympy as sy
# Gauge: x_2=0,x_1=1,y_0=0,y_7=1 (translation and independent positive axis scaling).
E=list(combinations(range(8),2));T=sorted(combinations(range(8),3),key=lambda t:(t[2],t[0]));Q=list(combinations(range(8),4));X=[0,3,4,5,6,7];Y=[1,2,3,4,5,6]
a=sy.symbols(' '.join('x'+str(i) for i in X)+' '+' '.join('y'+str(i) for i in Y)+' r s');r,s=a[-2:];m=sy.symbols('m0:8');z=a+m
P=[[None,None] for i in range(8)];P[2][0]=sy.Integer(0);P[1][0]=sy.Integer(1);P[0][1]=sy.Integer(0);P[7][1]=sy.Integer(1)
for j,i in enumerate(X):P[i][0]=a[j]
for j,i in enumerate(Y):P[i][1]=a[6+j]
P=list(map(tuple,P));sub=lambda a,b:(a[0]-b[0],a[1]-b[1]);cr=lambda a,b:a[0]*b[1]-a[1]*b[0]
def det(q,rho):
 i,j,k,l=q;A,B,C=(sub(P[u],P[l]) for u in (i,j,k));h=[P[u][0]**2+rho*P[u][1]**2-P[l][0]**2-rho*P[l][1]**2 for u in (i,j,k)];return sy.expand(cr(A,B)*h[2]+cr(B,C)*h[0]+cr(C,A)*h[1])
LO=[(2,4,6,7),(0,1,5,7),(0,3,4,6),(3,5,6,7)]
HI=[(2,4,5,6),(0,1,2,3),(1,3,4,5),(1,5,6,7)]
# Signs from the existing independently verified actual stock. Derive from crossing ownership and orientation, independently repeated in replay.
code=30328992650626643
parity=lambda q:(-1)**sum(i>j for i,j in combinations(q,2))
ori=lambda q:(1 if code>>T.index(tuple(sorted(q)))&1 else -1)*parity(q)
# Explicit matching pairs as audited in flip-schedule theorem.
old=[((4,7),(2,6)),((0,7),(1,5)),((0,6),(3,4)),((3,7),(5,6))]
new=[((4,6),(2,5)),((0,3),(1,2)),((3,5),(1,4)),((5,7),(1,6))]
def signs(pair,low):
 e,f=pair;w=e+f;s0=ori(e+(f[0],));return (-s0 if low else s0)*parity(w)
SIG=[signs(p,True) for p in old]+[signs(p,False) for p in new]
assert all(tuple(sorted(e+f))==q for (e,f),q in zip(old+new,LO+HI))
F0=[sg*det(q,r if i<4 else s) for i,(q,sg) in enumerate(zip(LO+HI,SIG))];JF=sy.Matrix(F0).jacobian(a);objgrad=sy.Matrix([0]*12+[-s,r]);K=JF.T*sy.Matrix(m)-objgrad;system=F0+list(K);system=[sy.expand(v) for v in system]
