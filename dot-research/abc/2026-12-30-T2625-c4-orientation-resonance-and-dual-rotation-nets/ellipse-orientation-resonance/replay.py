from fractions import Fraction as F
from itertools import product
from math import isqrt
import sympy as sy
def norm(z):x,y=z;return x*x+x*y+y*y
def add(a,b):return a[0]+b[0],a[1]+b[1]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def neg(a):return -a[0],-a[1]
def mul(a,b):x,y=a;u,v=b;return x*u-y*v,x*v+y*u+y*v
def residue(z):x,y=z;return (x-y)%3
def div_d(z):
 # d=2omega-1, multiplication by (-1,2) takes (x,y) to (-x-2y,2x+y).
 a,b=z;assert residue(z)==0
 xx=(a+2*b)//3;yy=(-2*a-b)//3;assert mul((xx,yy),(-1,2))==z
 return xx,yy
def trace_id(K):
 p,q,r,s=K;k=norm((p,r));l=norm((q,s));m=norm((p-q,r-s));return F(2*(k+l+m),3)
def gram(K):
 p,q,r,s=K;a=F(2*p+r,2);b=F(4*q+2*s-2*p-r,6);c=F(r,2);d=F(2*s-r,2)
 return a*a+3*c*c,3*b*b+d*d,a*b+c*d # last entry coefficient of sqrt3
NMAX=80;TMAX=F(2)+F(4*NMAX,3);bound=isqrt(int(3*TMAX))+1
norms={}
for x,y in product(range(-16,17),repeat=2):
 n=norm((x,y))
 if n<=NMAX+3:norms[n]=(x,y)
want={n for n in range(NMAX+1) if n in norms and n+3 in norms}
seen=set();count=0;G1=set();gramchecks=0
for p,q,r,s in product(range(-bound,bound+1),repeat=4):
 if p*s-q*r!=1:continue
 K=(p,q,r,s);T=trace_id(K)
 if T>TMAX:continue
 N=(T-2)*F(3,4);assert N.denominator==1;seen.add(int(N));count+=1
 x,y,z=gram(K);assert x+y==T and x*y-3*z*z==1;gramchecks+=1
 if N==1:G1.add((x,y,z))
assert seen==want
for N in want:
 W,V=norms[N+3],norms[N]
 if residue(add(W,V))!=0:W=neg(W)
 A=div_d(add(W,V));B=sub(mul(A,(0,1)),V);K=(A[0],B[0],A[1],B[1]);assert K[0]*K[3]-K[1]*K[2]==1 and trace_id(K)==2+F(4*N,3)
assert G1=={(F(1),F(7,3),F(-2,3)),(F(1),F(7,3),F(2,3)),(F(3),F(1,3),F(0))}
print('bounded automorphism window N<=',NMAX,'matrix entries <=',bound,'actual det1 matrices',count,'Gram exact checks',gramchecks,'resonant integer N',sorted(want),'norm reconstructed',len(want),'N1 Gram directions',G1,flush=True)
# Actual first/second physical metric configurations using exact algebraic matrices.
S=sy.sqrt
def simp(z):return sy.simplify(sy.expand(z))
def mat(X):return sy.Matrix(X).applyfunc(simp)
def eq(A,B):return all(simp(x-y)==0 for x,y in zip(A,B))
I=sy.eye(2)
def rot(c,s):return sy.Matrix([[c,-s],[s,c]])
# Circumradius check in actual normalized physical lattices; transformed reduced bases.
def gram_radius(E):
 G=mat(E.T*E);x,y,z=G[0,0],G[1,1],G[0,1];D=simp(x*y-z*z);assert simp(D-sy.Rational(27,4))==0
 r=simp(x*y*(x+y-2*z)/(4*D));assert simp(x-3)==0 and simp(y-3)==0 and simp(z-sy.Rational(3,2))==0 and simp(r-1)==0; x,y,z=sy.Integer(3),sy.Integer(3),sy.Rational(3,2);G=sy.Matrix([[x,z],[z,y]])
 o=mat(E*G.inv()*sy.Matrix([x/2,y/2]));assert simp((o.T*o)[0]-1)==0
 tests=0
 # Independent exact actual lattice metric distance, also derived from nonnegative integer factorization.
 for i,j in product(range(-3,4),repeat=2):
  d=mat(E*sy.Matrix([i,j])-o);v=simp((d.T*d)[0]);assert simp(v-1-sy.Rational(3,2)*(i*(i-1)+j*(j-1)+(i+j)*(i+j-1)))==0 and v>=1;tests+=1
 return tests
base=sy.Matrix([[S(3),S(3)/2],[0,sy.Rational(3,2)]])
# Each pair in the triple has same N=1. The actual a,b below give kappa, b=1.
kap=(2+S(13))/3;A=sy.diag(kap,1);C=sy.Rational(1,2);J=S(3)/2
R0=I;Rp=rot(C,J);Rm=rot(C,-J)
phys=0;pairs=0;projectionchecks=0
for first,second in [(R0,Rp),(R0,Rm),(Rp,Rm)]:
 M=mat(A.inv()*second.T*first*A);G=mat(M.T*M);assert simp(sy.trace(G)-sy.Rational(10,3))==0 and simp(G.det()-1)==0
 P=mat((G-I/3)*sy.Rational(3,8));assert eq(P*P,P) and simp(sy.trace(P)-1)==0
 n=sy.Matrix([S(P[0,0]),P[1,0]/S(P[0,0])]);O=mat(sy.Matrix([[n[0],-n[1]],[n[1],n[0]]]))
 assert eq(O.T*O,I) and eq(O.T*G*O,sy.diag(3,sy.Rational(1,3)));projectionchecks+=1
 Lphys=mat(first*A*O*base)
 L1=mat(A.inv()*first.T*Lphys);L2=mat(A.inv()*second.T*Lphys)
 # In second normalization, change to basis f, e-f for the true equilateral triangular tiling.
 Z=sy.Matrix([[0,1],[1,-1]])
 assert abs(Z.det())==1 and simp(abs(Lphys.det())-3*S(3)*kap/2)==0
 # Exact Gram/circumcenter physical tests (simplification of expanded radical coordinates is expensive
 # but all values collapse to rationals; using actual Gram from coordinates independently verifies).
 assert eq(L1.T*L1,base.T*base) and eq((L2*Z).T*(L2*Z),base.T*base)
 phys+=gram_radius(L1)+gram_radius(mat(L2*Z));pairs+=1
 print('triple pair true physical basis',str(Lphys),'metric circumradii both 1 PASS',flush=True)
Gp=mat((A.inv()*Rp.T*A).T*(A.inv()*Rp.T*A));Gm=mat((A.inv()*Rm.T*A).T*(A.inv()*Rm.T*A))
assert simp(Gp[0,0]-Gp[1,1]-2*S(13)/3)==0 and simp(Gp[0,1]+S(3)/3)==0 and simp(Gm[0,1]-S(3)/3)==0
Pp=mat((Gp-I/3)*sy.Rational(3,8));Pm=mat((Gm-I/3)*sy.Rational(3,8))
# Trace(Pp Pm) is squared cosine of actual eigenaxis difference.
# Any two shortest triangular axes have squared cosine 1 or 1/4; neither equals this.
prodcos=simp(sy.trace(Pp*Pm));assert prodcos==sy.Rational(13,16) and prodcos not in (1,sy.Rational(1,4))
print('actual triple pairwise covers',pairs,'Gram projector controls',projectionchecks,'physical translated lattice distance comparisons',phys,'incompatible high-axis squared cosine',prodcos,'PASS')
