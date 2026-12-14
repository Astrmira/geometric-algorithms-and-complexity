from math import isqrt
from itertools import product
from fractions import Fraction as F
from random import Random
p=F(13,25);q=1-p;t=q/p
S=10**14
def sqrt(x):
 assert x>=0
 b=isqrt(x.numerator*S*S//x.denominator)
 return F(b,S),F(b+1,S)
def sumiv(V):
 l=u=F(0)
 for a,b in V:l+=a;u+=b
 return l,u
def mul(k,x):return tuple(k*a for a in x)
def fss(z):return (1-z)*(1+t*z)
def gss(x):return (1+x)*(1-x/t)
def FC(A):return sumiv(mul(a*b,sqrt(fss(x*y))) for (x,a),(y,b) in product(A,A))
def GC(A):return sumiv(mul(a,sqrt(gss(x))) for x,a in A)
def second(A):return sum(a*x*x for x,a in A)
N=0
for t0 in (F(1,10),F(1,2),t,F(1)):
 for i,j in product(range(22),repeat=2):
  x=-1+(1+t0)*F(i,21);y=-1+(1+t0)*F(j,21)
  f=(1-x*y)*(1+t0*x*y)
  g=(1+x)*(1-x/t0)
  assert f>=t0*g;N+=1
print("exact local curvature comparand squares:",N)
g=Random(84029);n=0
for a,b,k in product(range(1,9),range(1,9),range(1,5)):
 z=F(a,10);w=F(b,10)
 coords=[-z,-z/2,w/4,w/2,w]
 X=[(x,(w/(z+w) if x<0 else z/(z+w))/sum(y<0 if x<0 else y>=0 for y in coords)
     ) for x in coords]
 # Normalize actual posterior mean by translating slightly while keeping valid support.
 mean=sum(x*m for x,m in X);X=[(x-mean,m) for x,m in X]
 if min(x for x,m in X)<-1 or max(x for x,m in X)>t:continue
 bins=[X[:k],X[k:]]
 Y=[(sum(x*m for x,m in A)/sum(m for x,m in A),sum(m for x,m in A)) for A in bins]
 assert sum(x*m for x,m in X)==sum(x*m for x,m in Y)==0
 V,Vp=second(X),second(Y)
 fl,fu=FC(X);hl,hu=FC(Y)
 al,au=GC(X);bl,bu=GC(Y)
 lo,up=sqrt(t)
 assert hl-fu>=t*lo/(1+t)*(V*V-Vp*Vp)
 assert hu-fl<=lo*(V+Vp)*(bl-au)
 n+=1
print("exact two-sided oriented factor loss comparisons:",n)
G=0
for n in range(1,80):
 for j in range(n):
  a=F(j*j,n*n); b=F((j+1)**2,n*n)
  assert (b-a)**2/(4*(a+b))<=F(1,2*n*n)
  G+=1
print("exact closed-form endpoint-grid secant controls:",G)
N=0
for h in range(1,18):
 for L in (2*h,3*h,5*h):
  a=F(2,3)
  xs=[-a+2*a*F(2*j+1,2*L) for j in range(L)]
  v=sum(x*x for x in xs)/L
  assert v==a*a*F(L*L-1,3*L*L)
  # Equal blocks attain the usual equally spaced integer partition squared loss.
  M=L//h
  err=sum(sum((x-sum(P)/M)**2 for x in P)
          for P in (xs[j:j+M] for j in range(0,L,M)))/L
  assert err==a*a*F(M*M-1,3*L*L) and err>=a*a/F(12*h*h)
  N+=1
print("exact finite midpoint-grid distortion controls:",N)
