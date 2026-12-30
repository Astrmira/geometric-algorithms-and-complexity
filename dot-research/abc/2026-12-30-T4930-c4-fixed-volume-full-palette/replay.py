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


# Ordinary low-degree exact coefficient polynomials (ascending).
def pa(a,b):
 z=[F(0)]*max(len(a),len(b))
 for i,x in enumerate(a):z[i]+=x
 for i,x in enumerate(b):z[i]+=x
 return z
def ps(a,k):return [k*x for x in a]
def ppow(a,k):
 z=[F(1)]
 for i in range(k):z=px(z,a)
 return z
def px(a,b):
 z=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):z[i+j]+=x*y
 return z
def pe(a,t):
 s=F(0)
 for x in a[::-1]:s=s*t+x
 return s
def pd(a):return [i*x for i,x in enumerate(a) if i]
def interp(v):
 ans=[F(0)]
 for i,vi in enumerate(v):
  a=[F(1)];den=F(1)
  for j in range(len(v)):
   if i!=j:a=px(a,[-F(j),F(1)]);den*=i-j
  ans=pa(ans,ps(a,vi/den))
 assert all(pe(ans,F(i))==x for i,x in enumerate(v))
 return ans
def mean(u,d,pp):return u[0]+sum(a for a,(i,j) in zip(u[d+1:],pp) if i==j)/d
def pols(B,L,c,d):
 vals=[];avs=[]
 for i in range(d+1):
  Q=adjust([[a*i for a in row] for row in B],F(1));vals.append(det(Q))
  X=[list(row)+[l] for row,l in zip(Q,L)]+[list(L)+[F(0)]]
  avs.append(-det(X))
 P=interp(vals);A=interp(avs)
 S=pa(px([F(1),-c],P),[F(0),F(0)]+ps(A,F(1,4)))
 T=pa(ps(px(pd(S),P),d),ps(px(S,pd(P)),-(d+1)))
 assert P[0]==1 and S[0]==1 and T[0]>0
 return P,S,T
def Hval(P,S,t,d):return pe(S,t)**d/pe(P,t)**(d+1)

rng=random.Random(77124)
tot_E=tot_score=tot_sep=tot_gap=tot_roots=tot_poly=0
for d in (2,3,4):
 D=d*(d+3)//2;n=D;m=n+1 if d<4 else n;r=n-1
 pp=pairs(d,False)
 for t0 in (F(1,2),F(1,3),F(2,3),F(1,4),F(3,5)):
  J=jets(t0,d,False,D,n,pp)
  if det(J)==0 or det([list(row[:d+1]) for row in J[:d+1]])==0:continue
  u0,_,_=kernel(J[:-1]);mu=mean(u0,d,pp)
  if mu:break
 else:raise AssertionError
 ids=list(combinations(range(m),r))
 for step in range(8,180,4):
  offs=sorted(rng.sample(range(1,4*m),m));ts=[t0+F(i,2**step) for i in offs]
  if ts[-1]>=1:continue
  E=[basis(ppoint(t,d,False,t0,D),pp) for t in ts];bank=[];cs=[];good=True
  for I in ids:
   u,pi,C=kernel([E[i] for i in I])
   mm=mean(u,d,pp)
   if mm>0:u=scale(u,-1);mm=mean(u,d,pp)
   if mm>=-abs(mu)/2:good=False;break
   B=qmatrix(u,d,pp);L=u[1:d+1];c=u[0]
   pol=pols(B,L,c,d)
   assert pol[2][0]==-d*mm
   bank.append((I,u,C,B,L,c,pol));cs.append(canonical(u,d))
  if not good:continue
  seps=[proj_sep(a,b) for a,b in combinations(cs,2)]
  if min(seps)<=0:continue
  sep=min(seps);break
 else:raise AssertionError
 # Uniform exact metric guard and root-set separation.
 Wmin=min(norm(u[d+1:]) for I,u,C,B,L,c,pol in bank)
 Inv=max(inverse_bound(C) for I,u,C,B,L,c,pol in bank)
 Cder=F(4*n*(D+12*sum(5**i for i in range(d-1))))
 eta=min(F(1,8),Wmin/64,Wmin*sep/64)
 j,delta=dyadic_below(min(eta/(Inv*Cder),min(b-a for a,b in zip(ts,ts[1:]))/4,t0/4,(1-ts[-1])/4))
 assert Inv*Cder*delta<eta and 8*eta/Wmin<sep/2
 Pts=[ppoint(s,d,False,t0,D) for t in ts for s in (t-delta,t+delta)]
 Evals=[basis(p,pp) for p in Pts];rows=[irow(v)[0] for v in Evals]
 # Choose a common epsilon interval with strict monotonicity of exact
 # volume-ratio-squared G = S^d/P^(d+1) for every true witness.
 for h in range(8,500):
  high=F(1,2**h)
  if high*d>=F(1,4):continue
  if all(T[0]>sum(abs(x)*high**k for k,x in enumerate(T) if k) for I,u,C,B,L,c,(P,S,T) in bank):break
 else:raise AssertionError
 for I,u,C,B,L,c,(P,S,T) in bank:
  assert pe(P,high)>0 and pe(S,high)>0 and Hval(P,S,high,d)>1
  assert norm(u)==1 and mean(u,d,pp)<0
 Vmax=min(Hval(P,S,high,d) for I,u,C,B,L,c,(P,S,T) in bank)
 for v in range(1,500):
  alp=F(1,2**v);target=(1+alp)**(2*d)
  if target<Vmax:break
 else:raise AssertionError
 scale_world=1/(1+alp);Stock=[scale(p,scale_world) for p in Pts]
 assert target*scale_world**(2*d)==1
 assert all(dot(p,p)==scale_world**2 for p in Stock)
 for I,u,C,B,L,c,(P,S,T) in bank:
  pol=pa(ppow(S,d),ps(ppow(P,d+1),-target))
  a,b=F(0),high
  assert pe(pol,a)<0<pe(pol,b)
  # Exact monotone volume expression; one unique positive algebraic root
  # in this interval. Isolate it with strict rational bracket.
  for _ in range(40):
   g=(a+b)/2;val=pe(pol,g)
   if val<0:a=g
   elif val>0:b=g
   else:a=(a+g)/2;b=(b+g)/2;break
  assert 0<a<b<high and pe(pol,a)<0<pe(pol,b)
  # Evaluate true ordinary ellipsoid scores at both bracket endpoints.
  U=repp(u);mask=[dot(U,row)<0 for row in rows]
  assert all(dot(U,row)!=0 for row in rows)
  assert {i for i in range(m) if mask[2*i]!=mask[2*i+1]}==set(I)
  for t in (a,b):
   Q=adjust([[x*t for x in row] for row in B],F(1))
   L1=scale(L,t);c1=-1+t*c
   assert PD(Q)
   cen=scale(matvec(exact_inv(Q),L1),F(-1,2));rad2=qform(Q,cen)-c1
   assert rad2>0 and det(Q)==pe(P,t) and rad2*det(Q)==pe(S,t)
   cw=scale(cen,scale_world);rw=rad2*scale_world*scale_world
   for zz,p,ev,in0 in zip(Stock,Pts,Evals,mask):
    value=qform(Q,sub(zz,cw))-rw
    assert value==scale_world**2*t*dot(u,ev) and (value<0)==in0
    assert value!=0;tot_score+=1
   assert rw**d/det(Q)==scale_world**(2*d)*Hval(P,S,t,d)
  # The actual ellipsoid uses the unique real algebraic parameter root of
  # pol in (a,b); signs are independent of parameter t>0, and its physical
  # squared volume ratio is precisely scale_world^(2d)*target=1.
  tot_E+=1;tot_roots+=1;tot_gap+=len(I);tot_poly+=len(pol)-1
 tot_sep+=len(seps)
 print("dimension",d,"stock",len(Stock),"fixed volume witnesses",len(bank),"root scale exponent",step,"guard exponent",j,"volume branch upper exponent",h,"radius tuning dyadic exponent",v,"rational stock radius",scale_world,flush=True)
print("unique positive algebraic equal-volume roots",tot_roots,"exact true geometry endpoint scores",tot_score,"root-set shape separations",tot_sep,"split guards",tot_gap,"total polynomial degree bounds",tot_poly)
print("PASS fixed actual volume full metric palette physical exact algebraic controls")
