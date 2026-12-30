from fractions import Fraction as F
from math import sqrt
import sympy as sy
S=sy.sqrt
def simp(x):return sy.simplify(sy.expand(x))
def mat(A):return sy.Matrix(A).applyfunc(simp)
def eq(A,B):return all(simp(x-y)==0 for x,y in zip(A,B))
I=sy.eye(2)
def unit(t):t=sy.Rational(t);return (1-t*t)/(1+t*t),2*t/(1+t*t)
def rot(c,s):return sy.Matrix([[c,-s],[s,c]])
base=sy.Matrix([[1,sy.Rational(1,2)],[0,S(3)/2]])
def f2(A):return simp(sy.trace(A.T*A))
def pos(x):
 x=simp(x)
 if x==0:return False
 # Exact algebraic sign. Asking SymPy to decide a real radical comparison is exact here.
 q=x.is_positive
 if q is None:q=bool(x>0)
 return bool(q)
def nonneg(x):return x==0 or pos(x) or simp(x)==0
C0=2/(3*S(3));count=0;grams=0;cover=0;actualpts=0
for k,t in [(sy.Rational(1001,1000),None),(sy.Rational(11,10),None),(sy.Rational(6,5),sy.Rational(1,7)),(sy.Rational(2),sy.Rational(1,100)),(sy.Rational(20),sy.Rational(1,1000)),(sy.Rational(100),sy.Rational(1,10000))]:
 c,sn=(0,1) if t is None else unit(t);A=sy.diag(k,1);M=mat(A.inv()*rot(c,-sn)*A);G=mat(M.T*M);T=simp(sy.trace(G));tau=simp((k-1/k)*abs(sn));assert 0<tau<=sy.Rational(1,4)
 assert simp(T-2-tau*tau)==0 and simp(G.det()-1)==0
 assert simp(f2(G-I)-(2+tau*tau)*tau*tau)==0
 assert pos((sy.Rational(10,3)-T)**2/2-f2(G-I))
 rr=simp((tau+S(tau*tau+4))/2);assert pos(rr-1) and pos(2-rr) and simp(rr-1/rr-tau)==0
 # Actual positive root matrix and balanced second root, then physical lattice F.
 P=mat((G+I)/S(T+2));assert eq(P*P,G) and simp(P.det()-1)==0
 Z=mat(P.inv());tP=simp(sy.trace(P)+2)
 # B=(P^-1+I)/sqrt(tP) is the explicit real symmetric inverse fourth-root.
 # Its actual Gram identities can be checked without expanding nested radicals at every point.
 assert eq(mat((Z+I)*(Z+I)/tP),Z)
 assert eq(mat((Z+I)*G*(Z+I)/tP),P)
 B=(Z+I)/S(tP)
 # Triangular lattice at the actual critical spacing for aspect s in either of these metrics.
 # The analytic triangular theorem gives this bound; actual chosen metric triangle is independently evaluated.
 sp2=simp(48*rr/(rr*rr+3)**2);C=simp(2/(S(3)*sp2))
 assert simp(C-C0-(rr-1)**2*(rr*rr+2*rr+9)/(24*S(3)*rr))==0
 assert pos(tau*tau/2-(C-C0))
 # The actual physical lattice columns are A B base sqrt(sp2).
 # Work with their two true normalized Gram matrices from the explicit B.
 for P0 in (Z,P):
  GG=mat(sp2*base.T*P0*base);E,F0,Cg=GG[0,0],GG[1,1],GG[0,1];DD=simp(GG.det())
  assert pos(Cg) and pos(E-Cg) and pos(F0-Cg) and pos(DD)
  rad=simp(E*F0*(E+F0-2*Cg)/(4*DD))
  assert nonneg(1-rad);cover+=1
  # Exact real metric circumcenter, actual physical lattice coordinates in basis form:
  # its center coordinate satisfies 2G c=[E,F], power evaluates with this real Gram matrix.
  z=mat(GG.inv()*sy.Matrix([E/2,F0/2]));assert eq(2*GG*z,sy.Matrix([E,F0]))
  assert simp((E*z[0]+F0*z[1])/2-rad)==0
  for i,j in [(i,j) for i in range(-2,3) for j in range(-2,3)]:
   # Actual physical power difference using the independently solved actual circumcenter Gram equations.
   D=(i*i-i)*E+(j*j-j)*F0+2*i*j*Cg
   fac=(E-Cg)*i*(i-1)+(F0-Cg)*j*(j-1)+Cg*(i+j)*(i+j-1)
   assert simp(D-fac)==0
   assert i*(i-1)>=0 and j*(j-1)>=0 and (i+j)*(i+j-1)>=0
   actualpts+=1
  grams+=1
 print('actual kappa',k,'rational rotation tangent',t,'tau',tau,'relative singular s approx',float(rr),'balanced cover density premium approx',float(C-C0),'both physical metric circumradii <=1 PASS',flush=True)
 count+=1
print('NEAR PAIR real algebraic balanced stocks',count,'exact metric Gram/circumradius checks',grams,'closed-cover controls',cover,'actual point distance checks',actualpts,'PASS')
