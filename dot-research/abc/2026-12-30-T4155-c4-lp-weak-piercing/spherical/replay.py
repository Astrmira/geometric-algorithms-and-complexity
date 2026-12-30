from fractions import Fraction as Q
from itertools import product
from math import floor
from random import Random
def add(x,y):return [a+b for a,b in zip(x,y)]
def sub(x,y):return [a-b for a,b in zip(x,y)]
def mul(c,x):return [c*a for a in x]
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def norm2(x):return dot(x,x)
def norminf(x):return max(map(abs,x))
def norm1(x):return sum(map(abs,x))
def H(v,x):
 vv=dot(v,v);return sub(x,mul(2*dot(v,x)/vv,v))
def rot(x,V,W):return H(W,H(V,x))
def invrot(x,V,W):return H(V,H(W,x))
def sph(t):
 s=norm2(t);return [(1-s)/(1+s)]+[2*x/(1+s) for x in t]
def rho(x,A,p):return max(abs(a/b) for a,b in zip(x,A)) if p==0 else sum(abs(a/b)**p for a,b in zip(x,A))
def iroot(n,p):
 lo=0;hi=1<<((n.bit_length()+p-1)//p+1)
 while lo+1<hi:
  m=(lo+hi)//2
  if m**p<=n:lo=m
  else:hi=m
 return lo
def upperroot(x,p):
 S=10**40;n=(x.numerator*S**p)//x.denominator;return Q(iroot(n,p)+1,S)
def rad(a,b,p,d):
 c=Q(1,100*d*d)
 if a<=1:return c*b
 return c*min(Q(1),b if p==0 else b/upperroot(a,p))
def erode(x,A,p,r):
 d=len(A);b=min(A)
 if p:
  eps=d*(r/b)**p;assert 0<eps<1
  y=mul(1-eps,x)
  z=[(max(Q(0),abs(t)-r) if t>=0 else -max(Q(0),abs(t)-r)) for t in y]
 else:z=[min(abs(t),a-r) if t>=0 else -min(abs(t),a-r) for t,a in zip(x,A)]
 assert rho([abs(t)+r for t in z],A,p)<=1
 return z
rng=Random(50);banks=0;crops=0;hits=0;low=0
for d in (2,3,4,6,8):
 for p in (1,2,3,5,0):
  for a,b in ((Q(1,1000),Q(1,1000000)),(Q(1,3),Q(1,17)),(Q(1),Q(1,100)),(Q(9),Q(1,10)),(Q(1000000),Q(1,1000)),(Q(1000000),Q(1000)),(Q(7),Q(7))):
   s=min(a,Q(1));r=rad(a,b,p,d);A=[a]+[b]*(d-1)
   P=[[Q(0)]*d]
   for i in range(d):
    for k in (-1,1):
     y=[Q(0)]*d;y[i]=k*A[i];P.append(y)
   for _ in range(20):
    y=[Q(rng.randint(-10,10),10)*A[i] for i in range(d)]
    while rho(y,A,p)>1:y=mul(Q(1,2),y)
    P.append(y)
   for x in P:
    z=erode(x,A,p,r);assert norm1(sub(x,z))<s/Q(10) or norm2(sub(x,z))<(s/Q(20))**2
    assert norm2(sub(x,z))<(s/Q(20))**2;crops+=1
    V=[Q(rng.randint(-7,7)) for _ in range(d)];W=[Q(rng.randint(-7,7)) for _ in range(d)]
    if not norm2(V):V[0]=1
    if not norm2(W):W[0]=1
    point=sph([Q(rng.randint(-8,8),7) for _ in range(d-1)])
    X=rot(x,V,W);c=sub(point,X)
    Z=add(c,rot(z,V,W))
    y=[Q(0)]*d;y[0]=-a if z[0]>=0 else a
    z1=erode(y,A,p,r);Y=add(c,rot(z1,V,W));delta=sub(Y,Z);M=norminf(delta);assert M>s/(2*d)
    end=add(Z,mul(s/(3*d*M),delta));h=s/(8*d)
    k=max(range(d),key=lambda i:abs(delta[i]));lo,hi=sorted((Z[k],end[k]));line=(floor(lo/h)+1)*h;assert lo<line<hi
    t=(line-Z[k])/(end[k]-Z[k]);cross=add(Z,mul(t,sub(end,Z)))
    sample=cross[:];rr=r/(4*d)
    for j in range(d):
     if j!=k:sample[j]=rr*floor(cross[j]/rr+Q(1,2))
    assert norm2(sub(sample,cross))<r*r/4
    assert rho(invrot(sub(sample,c),V,W),A,p)<1
    if a<=1:assert max(Q(0),1-2*a)**2<=norm2(sample)<=(1+2*a)**2
    else:assert norminf(sample)<2
    hits+=1
    # Radial lower control in arbitrary exact frame.
    eps=min(a/2,Q(1,4));Y=x[:];Y[0]+=1+a-eps
    den=Y[0];T=sum(t*t for t in Y[1:]);assert den>=1-eps
    if p:assert (T/(den*den))**p<=(9*d)**p*b**(2*p)/max(1,a)**2
    else:assert T/(den*den)<=9*d*b*b
    low+=1
   banks+=1
  print("dimension",d,"p",p if p else 'infty',"7 rational axes banks complete")
print("exact rotated axisymmetric lp-body banks",banks,"cube erosion controls",crops,"strict sampled mesh hyperplane hits",hits,"radial lower angles",low)
print("PASS dimension-dependent contact-order weak piercing controls")
