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

rng=random.Random(293281)
# D=dim sphere score, n=D or D+1; roots n-1, m=n+1.
# d4 uses n stock centers, for a deliberately smaller actual replay bank.
total_jet=total_ell=total_sign=total_sep=total_root_controls=total_gp=0
for d in (2,3,4):
 D=d*(d+3)//2
 for off in (False,True):
  n=D+int(off);r=n-1;m=n+1 if d<4 else n
  pp=pairs(d,off);assert 1+d+len(pp)==n
  for t0 in (F(1,2),F(1,3),F(2,3),F(1,4),F(3,5),F(2,5)):
   J=jets(t0,d,off,D,n,pp)
   if det(J)!=0 and det([list(row[:d+1]) for row in J[:d+1]])!=0:break
  else:raise AssertionError
  total_jet+=2
  if off:
   # The actual sphere equation has D-fold zero at the analytic base.
   u0=[F(-1)]+[F(0)]*d+[F(i==j) for i,j in pp]
   jet=[dot(row,u0) for row in J]
   assert jet==[F(0)]*D+[F(2)]
  ids=list(combinations(range(m),r))
  for step in range(8,180,4):
   offs=sorted(rng.sample(range(1,4*m),m));ts=[t0+F(i,2**step) for i in offs]
   if ts[-1]>=1:continue
   A0=[basis(ppoint(t,d,off,t0,D),pp) for t in ts]
   bank=[];cs=[];good=True
   for I in ids:
    A=[A0[i] for i in I]
    try:u,piv,B=kernel(A)
    except AssertionError:good=False;break
    Q=qmatrix(u,d,pp)
    if off:
     if trace(Q)<0:u=scale(u,-1);Q=qmatrix(u,d,pp)
     if trace(Q)<=0 or not PD(Q):good=False;break
     if max(abs(Q[i][j]/trace(Q)-F(i==j,d)) for i in range(d) for j in range(d))>F(1,100*d):good=False;break
    w=canonical(u,d)
    bank.append((I,u,B,Q));cs.append(w)
   if not good:continue
   # Generic projected lines are distinct; choose a new exact stock if not.
   ds=[proj_sep(a,b) for a,b in combinations(cs,2)]
   if not ds or min(ds)<=0:continue
   sep=min(ds);break
  else:raise AssertionError
  print("dimension",d,"off-sphere",off,"score dimension",n,"stock centers",m,"root banks",len(bank),"base",t0,"root scale exponent",step,flush=True)
  # Quantitative strict guard control using exact pivot inverse and uniform
  # derivative bound for the real score basis on [0,1].
  win=min(norm(u[d+1:]) for I,u,B,Q in bank);assert win>0
  IB=max(inverse_bound(B) for I,u,B,Q in bank)
  E=sum(5**i for i in range(d-1));Pder=6*E
  C=F(4*n*(D+2*Pder))
  eta=min(F(1,8),win*sep/64,win/64)
  j,delta=dyadic_below(min(eta/(IB*C),min(b-a for a,b in zip(ts,ts[1:]))/4,ts[0]/4,(1-ts[-1])/4))
  assert IB*C*delta<eta and 8*eta/win<sep/2 and 2*delta<min(b-a for a,b in zip(ts,ts[1:]))
  gs=[z for t in ts for z in (t-delta,t+delta)]
  P=[ppoint(t,d,off,t0,D) for t in gs]
  # ECT proof guarantees all these GP tuples locally. Verify an exact
  # independent control: exhaustive for d<=3, fixed random subbank for d4
  if d<4:
   assert affine_gp(P,d);GP=comb(len(P),d+1)
  else:
   GP=300
   for o in range(GP):
    ii=rng.sample(range(len(P)),d+1);assert det([P[i]+(F(1),) for i in ii])!=0
  total_gp+=GP
  if not off:assert all(dot(p,p)==1 for p in P)
  else:assert all(abs(dot(p,p)-1)<F(1,100) for p in P)
  Evals=[basis(p,pp) for p in P]
  # Integer exact score signs; one independently computed center and
  # completing-square evaluation per witness, and all selected split gaps.
  vectors=[irow(v) for v in Evals]
  masks=set()
  for I,u,B,Q0 in bank:
   if off:
    Q=Q0;L=u[1:d+1];c=u[0]
   else:
    t=F(1,100*d);Q=adjust([[x*t for x in row] for row in Q0],F(1))
    L=scale(u[1:d+1],t);c=t*u[0]-1
   assert PD(Q)
   assert max(abs(Q[i][j]/trace(Q)-F(i==j,d)) for i in range(d) for j in range(d))<F(1,50*d)
   IQ=exact_inv(Q);center=scale(matvec(IQ,L),F(-1,2));rad2=qform(Q,center)-c
   assert rad2>0
   U,repu=repp(u),u
   signs=[dot(U,row)<0 for row,de in vectors]
   assert all(dot(U,row)!=0 for row,de in vectors)
   assert {i for i in range(m) if signs[2*i]!=signs[2*i+1]}==set(I)
   assert set(signs)=={False,True}
   assert tuple(signs) not in masks;masks.add(tuple(signs))
   # Check an exact score and completing-square value for positive and negative labels.
   for idx in (signs.index(True),signs.index(False)):
    z=P[idx];s=qform(Q,z)+dot(L,z)+c
    f=dot(repu,Evals[idx])
    assert s==(f if off else t*f)
    assert s==qform(Q,sub(z,center))-rad2 and (s<0)==signs[idx]
   total_ell+=1;total_sign+=len(P);total_root_controls+=len(I)
  total_sep+=len(ds)
  print(" guard exponent",j,"rational stock coordinate max bits",max(max(a.numerator.bit_length(),a.denominator.bit_length()) for p in P for a in p),"shape separation denominator bits",sep.denominator.bit_length(),"verified GP tuples",GP,flush=True)
print("exact full/affine jet ranks",total_jet,"true strict near-round ellipse/ellipsoid witnesses",total_ell,"actual exact scores",total_sign,"separated projected root set pairs",total_sep,"split microgap controls",total_root_controls,"GP tuples",total_gp)
print("PASS full metric palette sharp sphere/off-sphere quantitative physical control")
