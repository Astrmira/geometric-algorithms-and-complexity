import sys, itertools
import numpy as np
from math import factorial
from pathlib import Path
from fractions import Fraction as F
from math import isqrt
exec(Path(sys.argv[1]).read_text().split('c=F(149,125)')[0])
c=F(157,100);r0=F(657,1000);la=3*c
Dfit=lambda r:sum(P[j]*lg(w[j]/(1+r**3*(w[j]-1)))[0] for j in (1,2,3))
Hfit=-p*lg(p)[0]-q*lg(q)[0]
assert c*Dfit(F(0))>Hfit
print('FIT',certify(F(0),r0,lambda u,v:c*Dfit(v)+I(u)-Hfit)[:2],flush=True)
p0,q0=p,q
schedule=[([29,-25,24],[-60,-8,43]),([68,29,-11,-48,15,-6,-23,2,9,42],[-47,-2,43]),([56,18,-13,-46,7,-5,-16,4,13,44],[-53,-8,36]),([62,24,-9,-46,11,-4,-20,2,7,40],[-53,-8,36]),([61,23,-9,-45,10,-4,-19,2,8,40],[-47,-2,43]),([57,19,-13,-47,7,-5,-17,4,12,44],[-53,-8,36]),([62,23,-9,-46,11,-4,-19,2,8,41],[-47,-2,43]),([58,19,-13,-47,8,-5,-17,4,12,45],[-53,-8,43]),([63,24,-11,-49,11,-5,-21,3,10,45],[-53,-8,43]),([63,23,-11,-49,11,-5,-20,3,10,45],[-53,-8,43]),([65,24,-11,-50,11,-5,-21,3,10,46],[-60,-8,43]),([72,27,-11,-52,13,-6,-23,3,10,47],[-60,-8,43]),([75,28,-12,-55,13,-6,-23,3,11,50],[-66,-8,49]),([83,30,-14,-59,15,-7,-26,3,12,54],[-66,-8,49]),([89,31,-15,-62,15,-8,-27,4,14,58],[-79,-15,49]),([109,43,-12,-68,24,-7,-35,2,11,62],[-98,-21,49]),([132,53,-9,-72,34,-7,-43,1,9,66],[-111,-28,49]),([151,64,-4,-75,43,-3,-49,0,4,69],[-117,-34,49]),([164,69,0,-77,48,0,-53,0,0,72],[-124,-34,49])]
Q=10**42;T=25
p,q=p0,q0
Ev=sum(la**k/factorial(k) for k in range(111))
Ei=1/(Ev+la**111/factorial(111)/(1-la/112))
assert 1/(Ei*Ev)-1<1/F(Q)
def Vex(U):
 U=[[F(i,Q) for i in row] for row in U]
 m=[q*a+p*b for a,b in zip(*U)];x=[b/a-1 for a,b in zip(m,U[1])]
 return [[(2-(i==j))*m[i]*m[j]*(1+z*x[i]*x[j]) for i,j in itertools.combinations_with_replacement(range(len(m)),2)] for z in [-1,q/p]]
def Sex(U,js):
 assert max(map(abs,js))<=512
 h=min(0,min(js));k=max(0,max(js));s=k-h
 W=Vex(U);assert len(W[0])==len(js) and all(sum(r)==1 and min(r)>=0 for r in W)
 ret=[]
 for u in range(2):
  P=[(j-h,Q*v.numerator//v.denominator) for j,v in zip(js,W[u])]
  X=np.array([Q],dtype=object)
  A=np.zeros(T*s+1,dtype=object)
  for n in range(T+1):
   wt=Ei*la**n/factorial(n)
   start=-(T-n)*h
   A[start:start+len(X)]+= (X*wt.numerator)//wt.denominator
   if n<T:
    B=np.zeros(len(X)+s,dtype=object)
    for t,v in P:B[t:t+len(X)]+=(X*v)//Q
    X=B
  assert sum(A)<=Q
  A[0]+=Q-sum(A)
  ret.append(A.tolist())
 return ret,T*h
def coarse(U,js,cs):
 X,o=Sex(U,js);Y=[]
 for r in X:
  L=[0]+[j-o for j in cs]+[len(r)];Y.append([sum(r[a:b]) for a,b in zip(L,L[1:])])
 return Y
def H(U):
 A,B=Vex(U);Q=10**9
 return sum(F(1+isqrt(Q*Q*(x*y).numerator//(x*y).denominator),Q) for x,y in zip(A,B))
def cmp(Ar,Br):
 def cut(U):
  return sorted([(F(13*b,12*a+13*b),12*a+13*b,13*b) for a,b in zip(*U) if a or b])
 A=cut(Ar);B=cut(Br);lo,hi=B[0][0],B[-1][0]
 X=sorted({lo,hi,*[t for t,_,_ in A if lo<=t<=hi]})
 sa=sum(w for _,w,_ in A);ra=sum(r for _,_,r in A);j=0;ans=F(1)
 for t in X:
  while j<len(A) and A[j][0]<=t:
   sa-=A[j][1];ra-=A[j][2];j+=1
  diff=(ra-t*sa-sum(max(0,r-t*w) for _,w,r in B))/(25*Q)
  ans=min(ans,diff)
 return ans
a=p*(1-r0);b=p+q*r0
U=[[int(Q*i) for i in row] for row in [[1-a,a],[1-b,b]]];delta=F(0)
for d,(j,k) in enumerate(schedule,1):
 U=coarse(U,j,k);assert all(sum(r)==Q and min(r)>0 for r in U)
 delta=2*la*delta+F(10**8,Q)
 print('STAGE',d,float(H(U)),flush=True)
C=[[int((F(999,1000)*i+F(Q,4000))) for i in r[:-1]] for r in U]
for r in C:r.append(Q-sum(r))
assert cmp(U,C)>2*delta
print('REACH',float(cmp(U,C)),float(delta),flush=True)
j=[170,71,0,-78,50,0,-54,0,0,74]
W,_=Sex(C,j)
assert cmp(W,C)>F(2*10**8,Q)
print('INVARIANT',j,float(cmp(W,C)),flush=True)
assert H(C)<F(53,100)
t=q/p
def roots(x):
 Q=10**10;a=isqrt(Q*Q*x.numerator//x.denominator)
 return F(a,Q),F(a+1,Q)
a,b=roots((1+t)*(1+t**3));B=1-t*t
M=roots(p*q)[1]*(q*(1+t)+p*(b-B)**2/(a+B))
assert M<F(839,1000)
assert 2*F(839,1000)*la/sum((la*F(47,100))**k/factorial(k) for k in range(30))<F(9,10)
print('c=1.57 exact high-basin bootstrap; C rows',C,flush=True)
