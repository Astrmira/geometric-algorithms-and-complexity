
from fractions import Fraction as Q
from itertools import product
from math import floor
def U(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def dot(x,y):return x[0]*y[0]+x[1]*y[1]
def add(x,y):return x[0]+y[0],x[1]+y[1]
def sub(x,y):return x[0]-y[0],x[1]-y[1]
def mul(c,x):return c*x[0],c*x[1]
def norminf(x):return max(abs(x[0]),abs(x[1]))
def norm2(x):return dot(x,x)
def norm1(x):return abs(x[0])+abs(x[1])
def world(local,U0,V,c):return add(c,add(mul(local[0],U0),mul(local[1],V)))
def local(point,U0,V,c):
 x=sub(point,c);return dot(x,U0),dot(x,V)
def powerI(x,r,B=120):
 assert x>=0 and r>=0
 r=Q(r)
 if r.denominator==1:return (x**r.numerator,)*2
 m,n=r.numerator,r.denominator
 N=x.numerator**m << (B*n);D=x.denominator**m
 hi=1<<max(1,(N.bit_length()-D.bit_length()+n)//n+2)
 while hi**n*D<=N:hi*=2
 lo=0
 while hi-lo>1:
  mid=(lo+hi)//2
  if mid**n*D<=N:lo=mid
  else:hi=mid
 assert lo**n*D<=N<hi**n*D
 return Q(lo,1<<B),Q(lo if lo**n*D==N else hi,1<<B)
def score(x,y,a,b,p,q):
 l,h=powerI(abs(x/a),p);u,v=powerI(abs(y/b),q)
 return l+u,h+v
def erode(x,y,a,b,p,q,r):
 A,B=abs(x),abs(y);X=max(Q(0),A-r);Y=max(Q(0),B-r)
 if B<r<=A:
  u=powerI(r/b,q)[1];lo=powerI(1-u,1/p)[0]
  X=min(X,a*lo*(1-Q(1,2**75))-r)
 if A<r<=B:
  u=powerI(r/a,p)[1];lo=powerI(1-u,1/q)[0]
  Y=min(Y,b*lo*(1-Q(1,2**75))-r)
 assert X>=0 and Y>=0
 X=X if x>=0 else -X;Y=Y if y>=0 else -Y
 for s,t in product((-1,1),repeat=2):assert score(X+s*r,Y+t*r,a,b,p,q)[1]<=1,(p,q,a,b,r,X,Y,score(X+s*r,Y+t*r,a,b,p,q))
 return X,Y
exps=[(Q(1),Q(1)),(Q(2),Q(2)),(Q(64),Q(1)),(Q(1),Q(32)),(Q(64),Q(4)),(Q(4),Q(64)),(Q(3,2),Q(5,4)),(Q(2),Q(3,2)),(Q(17,4),Q(5,2)),(Q(128),Q(3,2))]
# One common mesh for each actual size band: p * 2^floor(q) is a rational factor.
crops=hits=cases=0
for p,q in exps:
 for b0,Amax in ((Q(1,1024),Q(1)),(Q(1,1000000),Q(1,20)),(Q(1,1000),Q(100)),(Q(1),Q(10000))):
  for j in range(17):
   a=b0*2**j
   if a>Amax:break
   for b in (b0,(a+b0)/2,a):
    if a<=1:
     s=b0;F=p*2**floor(q)
     while a>s*F:s*=F
     r=b0/1000
    else:
     s=Q(1);r=min(Q(1),b0/powerI(max(Q(1),Amax/p),1/q)[1])/1000
    # exact directed upper for erosion displacement.
    u=powerI(r/b,q)[1]
    assert 4*r+2*(a/p)*u<s/20
    for X,Y in ((Q(-1),Q(0)),(Q(0),Q(1)),(Q(2,3),Q(-1,8)),(Q(0),Q(0))):
     assert score(a*X,b*Y,a,b,p,q)[1]<=1
     x=a*X,b*Y
     z0=erode(*x,a,b,p,q,r);assert norm1(sub(z0,x))<s/20;crops+=1
     U0=U(Q(crops%11-5,7));V=(-U0[1],U0[0]);point=U(Q(crops%19-9,11));c=sub(point,add(mul(x[0],U0),mul(x[1],V)))
     z=world(z0,U0,V,c);endpoint=(-a if z0[0]>=0 else a,Q(0));end=erode(*endpoint,a,b,p,q,r);assert norm1(sub(end,endpoint))<s/20
     z1=world(end,U0,V,c);D0=sub(z1,z);M=norminf(D0);assert M>s/2
     z2=add(z,mul(s/(3*M),D0));h=s/8;k=0 if abs(D0[0])>=abs(D0[1]) else 1
     lo,hi=sorted((z[k],z2[k]));line=(floor(lo/h)+1)*h;assert lo<line<hi
     t=(line-z[k])/(z2[k]-z[k]);cross=add(z,mul(t,sub(z2,z)));z3=list(cross);l=1-k;z3[l]=r*floor(cross[l]/r+Q(1,2));z3=tuple(z3)
     assert norm2(sub(z3,cross))<=r*r/4 and score(*local(z3,U0,V,c),a,b,p,q)[1]<1
     if a<=1:assert max(Q(0),1-2*s)**2<=norm2(z3)<=(1+2*s)**2
     else:assert norminf(z3)<2
     hits+=1
    cases+=1
 print("actual mixed-exponent palettes",p,q,"passed")
print("actual palette body banks",cases,"exact erosions",crops,"strict common-grid hits",hits)
# Sum of saturated and power-tail direction apertures, with exact rational bounds.
checks=0;saturations=0
for p,q in exps+[(Q(2**60),Q(1)),(Q(1),Q(128)),(Q(2**80),Q(128))]:
 ell=0
 while 2**ell<p:ell+=1
 for b0 in (Q(1,64),Q(1,1000000),Q(1,2**100)):
  sizes=[];a=b0
  while a<=1:sizes.append(a);a*=2
  for h in (Q(0),b0/100,b0/2,b0,3*b0,Q(1,64),Q(1),Q(2),Q(3)):
   vals=[min(Q(1),p*h/a) for a in sizes if h<=3*a]
   saturations+=sum(x==1 for x in vals)
   R0=sum(powerI(x,1/q)[1] for x in vals)
   assert R0<=8*(q+ell),(p,q,b0,h,R0)
   checks+=1
print("exact dyadic aggregate aperture controls",checks,"saturated terms",saturations)
# One common true stock across all selected sizes, for mixed powers.
cloudbanks=cloudscores=radial=0
for b0 in (Q(1,32),Q(1,256)):
 eps=b0/100;sizes=[];a=b0
 while a<=1:sizes.append(a);a*=2
 for p,q in exps:
  dirs=[U(Q(i,5)) for i in range(-4,5)]
  for i,u in enumerate(dirs):
   v=(-u[1],u[0])
   cloud=[add(mul(w[0],u),mul(w[1],v)) for w in [U(Q(-1,10**14)),U(Q(0)),U(Q(1,10**14))]]
   for a in sizes:
    C=mul(1+a-eps,u)
    for x in cloud:
     assert norm2(x)==1 and score(*local(x,u,v,C),a,b0,p,q)[1]<1
     cloudscores+=1
    for X,Y in ((Q(-1),Q(0)),(Q(0),Q(1)),(Q(1,2),Q(1,2)),(Q(0),Q(0))):
     assert score(a*X,b0*Y,a,b0,p,q)[1]<=1
     x=world((a*X,b0*Y),u,v,C);proj=dot(x,u);yy=abs(dot(x,v));t=proj-(1-eps)
     assert 0<=t<=2*a and proj>=1-eps and t+yy<=3*a
     assert powerI(yy/b0,q)[1]<=min(Q(1),p*t/a)
     radial+=1
  cloudbanks+=1
print("same actual stock banks",cloudbanks,"all-scale strict label inclusions",cloudscores,"radial cap inequalities",radial)

# Fully common mesh across incomparable actual exponent pairs as well as axes.
mixbanks=mixhits=mixcloud=0
for S,b0,Amax in (
 ([(Q(1),Q(10)),(Q(64),Q(1))],Q(1,128),Q(2)),
 ([(Q(1),Q(5)),(Q(4),Q(2)),(Q(64),Q(1))],Q(1,128),Q(4096)),
 ([(Q(3,2),Q(7,2)),(Q(12),Q(3,2)),(Q(2),Q(11,4))],Q(1,512),Q(100))):
 F=min(p*2**floor(q) for p,q in S)
 M=max(powerI(max(Q(1),Amax/p),1/q)[1] for p,q in S)
 a=b0
 while a<=Amax:
  if a<=1:
   s=b0
   while a>s*F:s*=F
   r=b0/1000
  else:s=Q(1);r=min(Q(1),b0/M)/1000
  # s,r do not depend on the currently tested exponent pair or b.
  for p,q in S:
   for b in (b0,a):
    for x in ((-a,Q(0)),(Q(0),b)):
     assert score(*x,a,b,p,q)[1]<=1
     z0=erode(*x,a,b,p,q,r);assert norm1(sub(z0,x))<s/20
     U0=U(Q(mixhits%11-5,7));V=(-U0[1],U0[0]);pt=U(Q(mixhits%13-6,11));C=sub(pt,add(mul(x[0],U0),mul(x[1],V)))
     z=world(z0,U0,V,C);end=(-a if z0[0]>=0 else a,Q(0));z1=world(erode(*end,a,b,p,q,r),U0,V,C)
     d=sub(z1,z);dmax=norminf(d);assert dmax>s/2
     z2=add(z,mul(s/(3*dmax),d));h=s/8;k=0 if abs(d[0])>=abs(d[1]) else 1
     lo,hi=sorted((z[k],z2[k]));line=(floor(lo/h)+1)*h;assert lo<line<hi
     t=(line-z[k])/(z2[k]-z[k]);cross=add(z,mul(t,sub(z2,z)));z3=list(cross);l=1-k;z3[l]=r*floor(cross[l]/r+Q(1,2));z3=tuple(z3)
     assert norm2(sub(z3,cross))<=r*r/4 and score(*local(z3,U0,V,C),a,b,p,q)[1]<1
     if a<=1:assert max(Q(0),1-2*s)**2<=norm2(z3)<=(1+2*s)**2
     else:assert norminf(z3)<2
     mixhits+=1
    mixbanks+=1
   # Real unit-circle cloud near u=(1,0), identical across exponent pairs.
   if a<=1:
    for h0 in (Q(-1,10**16),Q(0),Q(1,10**16)):
     x=U(h0);assert norm2(x)==1
     assert score(x[0]-(1+a-b0/100),x[1],a,b0,p,q)[1]<1
     mixcloud+=1
  a*=2
print("incomparable exponent-palette common-grid banks",mixbanks,"strict hits",mixhits,"same-stock all-powers labels",mixcloud)
print("PASS mixed-exponent variable-axis weak palette law")
