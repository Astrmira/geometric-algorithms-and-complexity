from fractions import Fraction as Q
from itertools import product
from math import floor,ceil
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
def rho(x,y,a,b,p):return max(abs(x/a),abs(y/b)) if p==0 else abs(x/a)**p+abs(y/b)**p
def nthrootfloor(n,p):
 lo=0;hi=1<<((n.bit_length()+p-1)//p+1)
 while lo+1<hi:
  m=(lo+hi)//2
  if m**p<=n:lo=m
  else:hi=m
 return lo
S=10**40
def rootI(x,p):
 assert x>=0;p=int(p)
 z=(x.numerator*S**p)//x.denominator
 m=nthrootfloor(z,p)
 return Q(m,S),Q(m+1,S)
def choose_r(a,b,p):
 if a<=1:return b/100
 return min(Q(1),b if p==0 else b/rootI(a,p)[1])/100
def erode(x,y,a,b,p,r):
 A,B=abs(x),abs(y);X=max(Q(0),A-r);Y=max(Q(0),B-r)
 if p:
  if B<r<=A:X=min(X,a*rootI(1-(r/b)**p,p)[0]-r)
  if A<r<=B:Y=min(Y,b*rootI(1-(r/a)**p,p)[0]-r)
  assert X>=0 and Y>=0
 else:
  X=min(X,a-r);Y=min(Y,b-r)
 X=X if x>=0 else -X;Y=Y if y>=0 else -Y
 for s,t in product((-1,1),repeat=2):assert rho(X+s*r,Y+t*r,a,b,p)<=1
 return X,Y
# Multi-axis palette: use same erosion radius and group mesh for many actual sizes.
crops=0;hits=0;cases=0
for p in (1,2,4,8,0):
 for b0,Amax in ((Q(1,1024),Q(1)),(Q(1,1000000),Q(1,20)),(Q(1,1000),Q(100)),(Q(1),Q(10000))):
  for j in range(15):
   a=b0*2**j
   if a>Amax:break
   for b in (b0,(a+b0)/2,a):
    if a<=1:
     s=b0
     if p:
      while a>s*2**p:s*=2**p
     r=b0/1000
    else:
     s=Q(1);r=min(Q(1),b0 if p==0 else b0/rootI(max(Q(1),Amax),p)[1])/1000
    for X,Y in ((Q(-1),Q(0)),(Q(0),Q(1)),(Q(2,3),Q(-1,8)),(Q(0),Q(0))):
     if rho(a*X,b*Y,a,b,p)>1:continue
     x=a*X,b*Y;z0=erode(*x,a,b,p,r);assert norm1(sub(z0,x))<s/20;crops+=1
     U0=U(Q(crops%11-5,7));V=(-U0[1],U0[0]);point=U(Q(crops%19-9,11));c=sub(point,add(mul(x[0],U0),mul(x[1],V)))
     z=world(z0,U0,V,c);endpoint=(-a if z0[0]>=0 else a,Q(0));end=erode(*endpoint,a,b,p,r);assert norm1(sub(end,endpoint))<s/20
     z1=world(end,U0,V,c);D0=sub(z1,z);M=norminf(D0);assert M>s/2
     z2=add(z,mul(s/(3*M),D0));h=s/8;k=0 if abs(D0[0])>=abs(D0[1]) else 1
     lo,hi=sorted((z[k],z2[k]));line=(floor(lo/h)+1)*h;assert lo<line<hi
     t=(line-z[k])/(z2[k]-z[k]);cross=add(z,mul(t,sub(z2,z)));z3=list(cross);l=1-k;z3[l]=r*floor(cross[l]/r+Q(1,2));z3=tuple(z3)
     assert norm2(sub(z3,cross))<=r*r/4 and rho(*local(z3,U0,V,c),a,b,p)<1
     if a<=1:assert max(Q(0),1-2*s)**2<=norm2(z3)<=(1+2*s)**2
     else:assert norminf(z3)<2
     hits+=1
    cases+=1
  print("actual common palette grid p",p if p else 'infty',"minor floor",b0,"major ceiling",Amax)
print("actual palette body banks",cases,"exact erosions",crops,"strict common-grid hits",hits)
# Independent bound on sum over dyadic directions for one possible weak point.
checks=0
for p in (1,2,3,4,8,16,32):
 for b0 in (Q(1,64),Q(1,1000000),Q(1,2**30)):
  sizes=[];a=b0
  while a<=1:sizes.append(a);a*=2
  for h in (Q(0),b0/100,b0/2,b0,3*b0,Q(1,64),Q(1),Q(2),Q(3)):
   R0=sum((rootI(h/a,p)[1] if h else Q(0)) for a in sizes if h<=3*a)
   assert R0<=8*p,(p,b0,h,R0)
   checks+=1
print("exact dyadic summed aperture controls",checks)
# True same-stock cloud: one cloud per chosen radial direction, inside all its dyadic scale bodies.
cloudbanks=0;cloudscores=0;radial=0
for b0 in (Q(1,32),Q(1,256)):
 eps=b0/100
 sizes=[];a=b0
 while a<=1:sizes.append(a);a*=2
 for p in (1,2,4,0):
  dirs=[U(Q(i,5)) for i in range(-9,10)]
  for i,u in enumerate(dirs):
   v=(-u[1],u[0])
   cloud=[add(mul(w[0],u),mul(w[1],v)) for w in [U(Q(-1,10**12)),U(Q(0)),U(Q(1,10**12))]]
   # choose smaller perturbation if necessary for thin cap
   for a in sizes:
    C=mul(1+a-eps,u)
    for x in cloud:
     assert norm2(x)==1 and rho(*local(x,u,v,C),a,b0,p)<1,(b0,p,i,a,x)
     cloudscores+=1
    for X,Y in ((Q(-1),Q(0)),(Q(0),Q(1)),(Q(1,2),Q(1,2)),(Q(0),Q(0))):
     if rho(a*X,b0*Y,a,b0,p)>1:continue
     x=world((a*X,b0*Y),u,v,C);proj=dot(x,u);yy=abs(dot(x,v));t=proj-(1-eps)
     assert 0<=t<=2*a and proj>=1-eps
     # R <= projection+transverse (all rational); true radial h lies in [t,t+yy] subset [0,3a].
     assert t+yy<=3*a
     if p:assert yy**p<=b0**p*min(Q(1),p*t/a)
     else:assert yy<=b0
     radial+=1
  cloudbanks+=1
print("same-stock strict cloud banks",cloudbanks,"actual all-scale label inclusions",cloudscores,"radial aperture inequalities",radial)
print("PASS uniform-p variable-axis weak palette law geometric controls")
