#!/usr/bin/env python3
from fractions import Fraction as F
from math import comb,lcm,gcd
from itertools import combinations
from sympy import Matrix,ZZ
from sympy.polys.matrices import DomainMatrix
from functools import reduce
import random,sys

def norm(x):return max(map(abs,x),default=F(0))
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def scale(x,t):return tuple(a*t for a in x)
def sub(x,y):return add(x,scale(y,-1))
def matvec(Q,x):return tuple(dot(r,x) for r in Q)
def qform(Q,x):return dot(x,matvec(Q,x))
def dm(A):return DomainMatrix.from_Matrix(Matrix(A)).convert_to(ZZ)
def irow(a):
 den=lcm(*(x.denominator for x in a));return [int(x*den) for x in a],den
def matrix_int(A):
 r=[irow(a) for a in A];return [v for v,s in r],[s for v,s in r]
def intdet(A):
 return int(dm(A).det())
def det(A):
 B,d=matrix_int(A);prod=1
 for t in d:prod*=t
 return F(intdet(B),prod)
def exact_inv(A):
 BA,d=matrix_int(A)
 R,D=dm(BA).inv_den();D=int(D);R=R.to_list()
 return [[F(int(a)*di,D) for a,di in zip(row,d)] for row in R]
def inverse_bound(A):
 R=exact_inv(A);return max(sum(map(abs,row)) for row in R)
def ppoint(t,d,off,t0,D):
 vals=[t**(5**i) for i in range(d-1)];S=sum(z*z for z in vals)
 P=tuple([2*z/(1+S) for z in vals]+[(1-S)/(1+S)])
 if off:P=scale(P,1+(t-t0)**D)
 return P
def pairs(d,off):return [(i,j) for i in range(d) for j in range(i,d) if off or (i,j)!=(d-1,d-1)]
def basis(P,pp):return (F(1),)+P+tuple(P[i]*P[j] for i,j in pp)
def qmatrix(u,d,pp):
 Q=[[F(0)]*d for i in range(d)]
 for a,(i,j) in zip(u[d+1:],pp):
  Q[i][j]=Q[j][i]=a if i==j else a/2
 return Q
def adjust(Q,t):
 return [[a+(t if i==j else 0) for j,a in enumerate(row)] for i,row in enumerate(Q)]
def trace(Q):return sum(Q[i][i] for i in range(len(Q)))
def PD(Q):return all(det([r[:i] for r in Q[:i]])>0 for i in range(1,len(Q)+1))
def polyadd(A,B):return [a+b for a,b in zip(A,B)]
def pmul(A,B):
 n=len(A);C=[F(0)]*n
 for i,a in enumerate(A):
  for j,b in enumerate(B[:n-i]):C[i+j]+=a*b
 return C
def pscale(A,c):return [c*a for a in A]
def reciprocal(A):
 n=len(A);Z=[1/A[0]]+[F(0)]*(n-1)
 for i in range(1,n):Z[i]=-sum(A[j]*Z[i-j] for j in range(1,i+1))/A[0]
 return Z
def monomial_series(t,e,n):return [F(comb(e,j))*t**(e-j) if j<=e else F(0) for j in range(n)]
def jets(t0,d,off,D,n,pp):
 one=[F(1)]+[F(0)]*(n-1);A=[monomial_series(t0,5**i,n) for i in range(d-1)]
 S=[F(0)]*n
 for a in A:S=polyadd(S,pmul(a,a))
 den=reciprocal(polyadd(one,S))
 P=[pscale(pmul(a,den),2) for a in A]+[pmul(polyadd(one,pscale(S,-1)),den)]
 if off:
  rr=one[:];rr[D]=F(1);P=[pmul(a,rr) for a in P]
 cols=[one]+P+[pmul(P[i],P[j]) for i,j in pp]
 return list(zip(*cols))
def kernel(A):
 X,ds=matrix_int(A);Z,den,piv=dm(X).rref_den();den=int(den)
 rows=Z.to_list();r=len(A[0])-1
 assert len(piv)==r
 free=list(set(range(r+1))-set(piv));assert len(free)==1;j=free[0]
 u=[F(0)]*(r+1);u[j]=F(1)
 for i,c in enumerate(piv):u[c]=-F(int(rows[i][j]),den)
 assert all(dot(a,u)==0 for a in A)
 u=scale(tuple(u),1/norm(u))
 B=[[a[c] for c in piv] for a in A]
 return u,piv,B
def canonical(u,d):
 p=u[d+1:];assert norm(p)>0
 return scale(p,1/norm(p))
def proj_sep(A,B):return min(norm(sub(A,B)),norm(add(A,B)))
def affine_gp(P,d):
 return all(det([tuple(p)+(F(1),) for p in group])!=0 for group in combinations(P,d+1))
def dyadic_below(x):
 assert x>0
 j=max(1,x.denominator.bit_length()-x.numerator.bit_length())
 while F(1,2**j)>=x:j+=1
 return j,F(1,2**j)
def repp(u):
 vals,den=irow(u);gg=reduce(gcd,map(abs,vals));return tuple(v//gg for v in vals)


from sympy import symbols,Poly,Rational,expand
from mpmath import mp
X=symbols('x y z');u,v=symbols('u v')
def sym(x):return Rational(x.numerator,x.denominator)
def frac(x):return F(int(x.p),int(x.q))
def splist(ee):return [sym(x) for x in ee]
def homogeneous_mons(d):return [(i,j,d-i-j) for i in range(d+1) for j in range(d-i+1)]
def pdict(p,var):return {e:frac(c) for e,c in Poly(p,*var,domain='QQ').terms()}
def pe(D,z):return sum(c*prod_powers(z,e) for e,c in D.items())
def prod_powers(z,e):
 a=F(1)
 for x,i in zip(z,e):a*=x**i
 return a
def pder(D,k):
 E={}
 for e,c in D.items():
  if e[k]:
   a=list(e);a[k]-=1;E[tuple(a)]=c*e[k]
 return E
def pbound(D,M):
 return sum(abs(c)*M**sum(e) for e,c in D.items())
def mat_inf(A):return max(sum(map(abs,row)) for row in A)
def mac_cert(H):
 dgs=[2,2,6];Z=8;M=homogeneous_mons(Z);cols=[];scales=[]
 for p,k in zip(H,dgs):
  D=pdict(p,X);assert all(sum(e)==k for e in D)
  den=lcm(*(x.denominator for x in D.values()))
  Dint={e:int(x*den) for e,x in D.items()}
  G=reduce(gcd,map(abs,Dint.values()));Dint={e:x//G for e,x in Dint.items()};factor=F(den,G)
  for a in homogeneous_mons(Z-k):
   cols.append([Dint.get(tuple(x-y for x,y in zip(e,a)),0) for e in M])
   scales.append(factor)
 A=list(map(list,zip(*cols)));n=len(M)
 # First choose a provably invertible column minor modulo a prime.
 p=1000003;R0=[[z%p for z in row] for row in A];i=0;piv=[]
 for j in range(len(R0[0])):
  k=next((k for k in range(i,n) if R0[k][j]),None)
  if k is None:continue
  R0[i],R0[k]=R0[k],R0[i];v=pow(R0[i][j],-1,p)
  R0[i]=[a*v%p for a in R0[i]]
  for k in range(i+1,n):
   v=R0[k][j]
   if v:R0[k]=[(a-v*b)%p for a,b in zip(R0[k],R0[i])]
  piv.append(j);i+=1
  if i==n:break
 if i<n:return None
 J=[M.index(e) for e in ((8,0,0),(0,8,0),(0,0,8))]
 F0=[[row[k] for k in piv]+[int(i==j) for j in J] for i,row in enumerate(A)]
 prev=1
 # Fraction-free elimination with only the three needed RHS.
 for k in range(n-1):
  if not F0[k][k]:
   ii=next(i for i in range(k+1,n) if F0[i][k]);F0[ii],F0[k]=F0[k],F0[ii]
  pivot=F0[k][k]
  for i in range(k+1,n):
   factor=F0[i][k]
   for j in range(k+1,n+3):
    val=F0[i][j]*pivot-factor*F0[k][j]
    q,r=divmod(val,prev);assert r==0;F0[i][j]=q
   F0[i][k]=0
  prev=pivot
  if k%12==11:print("exact Macaulay elimination pivot",k+1,flush=True)
 D=F0[n-1][n-1];assert D
 Zcoef=F(0)
 for b,j0 in enumerate(J):
  W=[0]*n
  for i in range(n-1,-1,-1):
   val=D*F0[i][n+b]-sum(F0[i][j]*W[j] for j in range(i+1,n))
   q,r=divmod(val,F0[i][i]);assert r==0;W[i]=q
  assert all(sum(row[k]*c for k,c in zip(piv,W))==D*int(i==j0) for i,row in enumerate(A))
  Zcoef=max(Zcoef,sum(abs(F(w,D)*scales[k]) for w,k in zip(W,piv)))
 return Zcoef
def qcurve(t,t0):
 z=ppoint(t,3,False,t0,0)
 return scale((z[0],z[1],2*z[2]),1+(t-t0)**5)
def Qnum():
 R=sum(x*x for x in X);a=F(1);b=F(1,4)
 Q=[[sym(a)*R*int(i==j)+sym(b-a)*X[i]*X[j] for j in range(3)] for i in range(3)]
 return Q,R
QN,R=Qnum();A=F(1);B=F(1,4)
def qpoly(p):
 z=splist(p);return expand(sum(z[i]*QN[i][j]*z[j] for i in range(3) for j in range(3)))
def score_system(P):
 E=[p+(F(1),) for p in P[:4]];I=exact_inv(E)
 a=[-qpoly(p) for p in P[:4]]
 L=[expand(sum(sym(x)*y for x,y in zip(row,a))) for row in I]
 def score(p):return expand(qpoly(p)+sum(sym(x)*y for x,y in zip(p,L[:3]))+L[3])
 Hrad=expand(sym(1/A)*sum(x*x for x in L[:3])*R+sym(1/B-1/A)*sum(x*y for x,y in zip(L[:3],X))**2-4*(L[3]+R)*R*R)
 return score,Hrad
def subs2(H):return pdict(expand(H.subs(dict(zip(X,(2*u,2*v,1-u*u-v*v))),simultaneous=True)),(u,v))
def make_mp(D):
 terms=[(e,mp.mpf(c.numerator)/c.denominator) for e,c in D.items()]
 def fn(a,b):
  return mp.fsum(c*a**e[0]*b**e[1] for e,c in terms)
 return fn
def maxder(D,M):return sum(pbound(pder(D,k),M) for k in range(2))
def contract(Gs,x0,r):
 Jds=[[pder(G,k) for k in range(2)] for G in Gs]
 J0=[[pe(D,x0) for D in row] for row in Jds]
 if not det(J0):return None
 Inv=exact_inv(J0);M=F(1)
 vals=[pe(D,x0) for D in Gs];res=norm(matvec(Inv,vals))
 hess=max(sum(maxder(D,M) for D in row) for row in Jds)
 contractfac=mat_inf(Inv)*r*hess
 if res>r/2 or contractfac>F(1,2):return None
 return res,contractfac

rng=random.Random(298731)
pp=pairs(3,False)
for t0 in (F(1,2),F(1,3),F(2,3),F(1,4)):
 J=jets(t0,3,False,9,9,pp);idx=[1,2,3,4+pp.index((0,2)),4+pp.index((1,2))]
 W=det([[row[i] for i in idx] for row in J[:5]])
 if W!=0 and det([list(row[:4]) for row in J[:4]])!=0:break
else:raise AssertionError
print("axisymmetric pose five-jet determinant nonzero at",t0,flush=True)
# 6 centers, all six requested 5-root traces; all pairs share four.
for step in (8,12,16,20,24):
 offs=sorted(rng.sample(range(1,20),6));ts=[t0+F(i,2**step) for i in offs]
 P=[qcurve(t,t0) for t in ts]
 if not affine_gp(P,3):continue
 score,H3=score_system(P);H1=score(P[4]);H2=score(P[5])
 Z=mac_cert([H1,H2,H3])
 if Z is not None:break
else:raise AssertionError
print("complete homogeneous Macaulay rank45 with three n_i^8 identities; root exponent",step,"coefficient max bits",max(Z.numerator.bit_length(),Z.denominator.bit_length()),flush=True)
# Quantify arbitrary same-axis pose fitting independently perturbed roots.
d=3;M=F(4);Der=F(154);Center=F(6);Lam=F(1);minLam=F(1,4)
CF=2*d*Lam*Der*(M+Center)
Lshared=max(inverse_bound([p+(F(1),) for p in S]) for S in combinations(P,4))
L0=inverse_bound([p+(F(1),) for p in P[:4]])
Aerr=CF*(1+2*Lshared*(d*M+1))
C1=Aerr*(1+(d*M+1)*L0)
C2=d*L0*Aerr*(4*d*Lam*Center+d*L0*Aerr)/minLam+4*L0*Aerr
C=max(C1,C2)
j,delta=dyadic_below(min(F(1,162)/(Z*C),min(b-a for a,b in zip(ts,ts[1:]))/4,t0/4,(1-ts[-1])/4))
assert Z*C*delta<F(1,162)
Stock=[qcurve(s,t0) for t in ts for s in (t-delta,t+delta)]
assert affine_gp(Stock,3)
print("guard exponent",j,"all actual GP quadruples",comb(len(Stock),4),flush=True)
masks=set();scores=roots=0
for I in combinations(range(6),5):
 P0=[P[i] for i in I];score,Hrad=score_system(P0);Hf=score(P0[4]);G=[subs2(Hf),subs2(Hrad)]
 G=[{e:c/max(map(abs,D.values())) for e,c in D.items()} for D in G]
 Sb=[subs2(score(p)) for p in Stock]
 cert=None
 for digits in (max(140,int((j+300)*.45)),max(280,int((2*j+500)*.45))):
  mp.dps=digits
  fns=[make_mp(D) for D in G]
  def FF(a,b):return (fns[0](a,b),fns[1](a,b))
  x=mp.findroot(FF,(mp.mpf('0'),mp.mpf('0')),tol=mp.mpf(10)**(-digits+20),maxsteps=100,verify=False)
  x0=tuple(F(mp.nstr(z,digits-8)) for z in x)
  if norm(x0)>F(1,20):continue
  for k in range(j+10,2*j+100,8):
   r=F(1,2**k)
   if norm(x0)+r>=F(1,10):continue
   cc=contract(G,x0,r)
   if cc is None:continue
   vals=[pe(D,x0) for D in Sb]
   if any(abs(y)<=r*maxder(D,F(1)) for y,D in zip(vals,Sb)):continue
   mask=tuple(y<0 for y in vals)
   if {i for i in range(6) if mask[2*i]!=mask[2*i+1]}!=set(I):continue
   cert=(k,cc,mask);break
  if cert is not None:break
 assert cert is not None
 k,cc,mask=cert
 assert mask not in masks and 0<sum(mask)<len(mask);masks.add(mask)
 print("root set",I,"certified orientation contraction box exponent",k,"score split controls",sum(mask[2*i]!=mask[2*i+1] for i in range(6)),flush=True)
 roots+=1;scores+=len(mask)
print("actual fixed-axisymmetric true ellipsoid existence boxes",roots,"strict actual scores",scores,"Macaulay pure monomial identities",3,"all common shape pairs excluded",comb(roots,2),"GP quadruples",comb(len(Stock),4))
print("PASS d3 fixed actual axisymmetric physical full-palette control")
