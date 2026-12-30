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
crops=0;hits=0;lower=0;cases=0
for p in (1,2,3,4,8,0):
 for a,b in ((Q(1,1000),Q(1,1000000)),(Q(1,3),Q(1,17)),(Q(1),Q(1,100)),(Q(7),Q(1,10)),(Q(1000000),Q(1,1000)),(Q(1000000),Q(1000)),(Q(5),Q(5))):
  r=choose_r(a,b,p);s=min(a,Q(1));assert r<=b/100
  localP=[(a*x,b*y) for x,y in product([Q(-1),Q(-99,100),Q(-2,3),Q(-1,10),Q(0),Q(1,101),Q(2,3),Q(99,100),Q(1)],repeat=2) if rho(a*x,b*y,a,b,p)<=1]
  for x in localP:
   xx=erode(*x,a,b,p,r);assert norm1(sub(xx,x))<s/20;crops+=1
   # Actual rational circle label and actual rational rotation.
   U0=U(Q((crops%11)-5,7));V=(-U0[1],U0[0]);point=U(Q((crops%19)-9,11))
   c=sub(point,add(mul(x[0],U0),mul(x[1],V)))
   z=world(xx,U0,V,c);assert norm1(sub(z,point))<Q(1,10)*s
   endpoint=(-a if xx[0]>=0 else a,Q(0))
   end=erode(*endpoint,a,b,p,r)
   assert norm1(sub(end,endpoint))<s/20
   z1=world(end,U0,V,c);delta=sub(z1,z);M=norminf(delta);assert M>s/2
   t=s/(3*M);z2=add(z,mul(t,delta))
   coord=0 if abs(delta[0])>=abs(delta[1]) else 1
   h=s/8
   low,high=sorted((z[coord],z2[coord]));line=(floor(low/h)+1)*h
   assert low<line<high
   t0=(line-z[coord])/(z2[coord]-z[coord]);assert 0<t0<1
   cross=add(z,mul(t0,sub(z2,z)));other=1-coord
   sample=list(cross);sample[other]=r*floor(cross[other]/r+Q(1,2));sample=tuple(sample)
   assert norm2(sub(sample,cross))<=r*r/4
   assert rho(*local(sample,U0,V,c),a,b,p)<1,(p,a,b,x)
   if a<=1:assert max(Q(0),1-2*a)**2<=norm2(sample)<=(1+2*a)**2
   else:assert norminf(sample)<2
   hits+=1
   # Independent outward-inset lower family, true body members at arbitrary rational directions.
   epsilon=min(a/2,Q(1,4));C=mul(1+a-epsilon,U0);X=world(x,U0,V,C)
   den=dot(X,U0);num=abs(dot(X,V));assert den>=1-epsilon
   t1=den-(1-epsilon);assert 0<=t1<=2*a
   if p:
    assert (num/den)**p<=3**p*b**p/max(1,a)
   else:assert num/den<=3*b
   lower+=1
  cases+=1
 print("actual rotated lp weak piercing banks p",('infty' if p==0 else p),"completed",7,"scales")
print("exact rational p-body banks",cases,"erosion corner controls",crops,"actual global mesh sample hits",hits,"outward-inset angular lower controls",lower)
print("PASS uniform superellipse piercing scale and physical weak-net controls")
