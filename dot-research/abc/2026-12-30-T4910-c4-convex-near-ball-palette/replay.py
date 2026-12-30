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


def p_and_derivative(t,d,off,t0,D):
 ex=[5**i for i in range(d-1)]
 A=[t**e for e in ex];B=[e*t**(e-1) for e in ex]
 S=sum(a*a for a in A);T=2*dot(A,B);den=1+S
 p=tuple([2*a/den for a in A]+[(1-S)/den])
 v=tuple([2*b/den-2*a*T/(den*den) for a,b in zip(A,B)]+[-2*T/(den*den)])
 assert dot(p,p)==1 and dot(p,v)==0
 if off:
  k=1+(t-t0)**D;kd=D*(t-t0)**(D-1)
  p,v=scale(p,k),add(scale(v,k),scale(p,kd))
 return p,v
rng=random.Random(91428)
total_support=total_E=total_scores=0
for d in (2,3,4):
 D=d*(d+3)//2
 for off in (False,True):
  n=D+int(off);m=n+1 if d<4 else n;r=n-1
  pp=pairs(d,off);t0=F(1,2);ids=list(combinations(range(m),r))
  for step in range(12,180,4):
   ts=[t0+F(i,2**step) for i in range(1,m+1)]
   V=[basis(ppoint(t,d,off,t0,D),pp) for t in ts]
   bank=[];good=True
   for I in ids:
    u,pi,B=kernel([V[i] for i in I]);Q=qmatrix(u,d,pp)
    if off:
     tr=trace(Q)
     if not tr:good=False;break
     u=scale(u,F(d)/tr);Q=qmatrix(u,d,pp);L=u[1:d+1];c=u[0]
    else:
     ep=F(1,1000*d);Q=adjust([[a*ep for a in row] for row in Q],F(1));L=scale(u[1:d+1],ep);c=ep*u[0]-1
    if not PD(Q):good=False;break
    cen=scale(matvec(exact_inv(Q),L),F(-1,2));rad2=qform(Q,cen)-c
    if max(abs(Q[i][j]-F(i==j)) for i in range(d) for j in range(d))>F(1,100) or norm(cen)>F(1,100) or abs(rad2-1)>F(1,100):good=False;break
    bank.append((I,u,Q,L,c,cen,rad2))
   if good:break
  else:raise AssertionError
  guard=F(1,2**(step+4));gs=[s for t in ts for s in (t-guard,t+guard)]
  ps=[p_and_derivative(t,d,off,t0,D) for t in gs];P=[p for p,v in ps]
  for i,(p,v) in enumerate(ps):
   w=sub(p,scale(v,dot(p,v)/dot(v,v)))
   assert dot(w,v)==0
   assert dot(w,w)>0
   for j,q in enumerate(P):
    if i==j:continue
    assert dot(w,sub(q,p))<0;total_support+=1
  for I,u,Q,L,c,cen,rad2 in bank:
   S=[]
   for z in P:
    val=qform(Q,z)+dot(L,z)+c
    assert val==qform(Q,sub(z,cen))-rad2 and val!=0
    S.append(val<0);total_scores+=1
   assert {i for i in range(m) if S[2*i]!=S[2*i+1]}==set(I)
   assert 0<sum(S)<len(P);total_E+=1
  print("dimension",d,"off sphere",off,"actual stock",len(P),"near-unit-ball witnesses",len(bank),"root step exponent",step,flush=True)
print("strict exposed-support tests",total_support,"near-unit-ball strict ellipse/ellipsoid witnesses",total_E,"actual scores",total_scores)
print("PASS convex-position and full parameter near-ball palette controls")
