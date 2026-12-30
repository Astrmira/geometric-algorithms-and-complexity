from fractions import Fraction as Q
from itertools import product
from math import floor
def U(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def mul(a,x):return tuple(a*t for t in x)
def norm2(x):return dot(x,x)
def norminf(x):return max(map(abs,x))
def norm1(x):return sum(map(abs,x))
def W(local,U0,V,c):return add(c,add(mul(local[0],U0),mul(local[1],V)))
def L(p,U0,V,c):
 z=sub(p,c);return dot(z,U0),dot(z,V)
def lines(P):
 return [( (y2-y)/(x2-x),y-x*(y2-y)/(x2-x)) for (x,y),(x2,y2) in zip(P,P[1:])]
def prof(P,x):
 for (a,b),(c,d) in zip(P,P[1:]):
  if a<=x<=c:return b+(d-b)*(x-a)/(c-a)
 raise ValueError((P,x))
def shape(P,Q0):
 xl,xh=P[0][0],P[-1][0];assert Q0[0][0]==xl and Q0[-1][0]==xh and xl<0<xh
 lo,up=lines(P),lines(Q0)
 assert all(c<0 for m,c in lo) and all(c>0 for m,c in up)
 assert all(lo[j][0]<=lo[j+1][0] for j in range(len(lo)-1))
 assert all(up[j][0]>=up[j+1][0] for j in range(len(up)-1))
 def gauge(x):
  u,v=x;return max([-u/(-xl),u/xh]+[(m*u-v)/(-c) for m,c in lo]+[(v-m*u)/c for m,c in up])
 return xl,xh,lo,up,gauge
P0=[(Q(-2),Q(-1)),(Q(-1),Q(-3,2)),(Q(1),Q(-1)),(Q(3),Q(-1,2))]
Q0=[(Q(-2),Q(1)),(Q(-1),Q(8,5)),(Q(1),Q(2)),(Q(3),Q(1))]
P1=[(Q(-1),Q(-1,10)),(Q(2),Q(-3))]
Q1=[(Q(-1),Q(1,10)),(Q(2),Q(4))]
P2=[(Q(-2),Q(-1)),(Q(-1),Q(-3,2)),(Q(2),Q(0))]
Q2=[(Q(-2),Q(1)),(Q(-1),Q(2)),(Q(2),Q(0))]
def meshpoint(z,z1,s,h,r):
 # choose truncated segment to max displacement s/3
 d=sub(z1,z);M=norminf(d);assert M>s/3
 end=add(z,mul(s/(3*M),d));j=0 if abs(d[0])>=abs(d[1]) else 1
 low,high=sorted((z[j],end[j]));l=(floor(low/h)+1)*h;assert low<l<high
 t=(l-z[j])/(end[j]-z[j]);p=add(z,mul(t,sub(end,z)));x=1-j
 sample=list(p);sample[x]=r*floor(p[x]/r+Q(1,2));return tuple(sample)
corners=0;hits=0;banks=0;lower=0;tip=0
for P,Q0,facets in ((P0,Q0,True),(P1,Q1,True),(P2,Q2,False)):
 xl,xh,lo,up,g=shape(P,Q0)
 wn=min(Q0[0][1]-P[0][1],Q0[-1][1]-P[-1][1]) if facets else 0
 if facets:assert wn>0
 else:assert wn==0
 M=max(abs(v) for v,c in lo+up);C=max(abs(xl),abs(xh))
 G=max(Q(1),max((abs(m)+1)/abs(c) for m,c in lo+up),1/(-xl),1/xh)
 for a,b in ((Q(1,50),Q(1,10000)),(Q(1),Q(1,1000)),(Q(10),Q(1,100)),(Q(10000),Q(1,1000)),(Q(10000),Q(100)),(Q(50),Q(50))):
  s=min(a,Q(1))
  samples=[]
  for j in range(11):
   x=xl+(xh-xl)*Q(j,10);l,u=prof(P,x),prof(Q0,x)
   for t in (Q(0),Q(1,2),Q(1)):samples.append((x,l+t*(u-l)))
  def erosion(x):
   if facets:
    r=min(Q(1),b)*min(Q(1,1000),wn/(100*(M+1)),(xh-xl)/100)/(1+M)
    if a<1:r=min(r,a*(xh-xl)/(100*(M+1)))
    X,Y=a*x[0],b*x[1];xx=max(a*xl+r,min(a*xh-r,X));L0=b*prof(P,xx/a)+(M+1)*r;U0=b*prof(Q0,xx/a)-(M+1)*r
    assert L0<U0;yy=max(L0,min(U0,Y))
    z=(xx,yy);assert norm1(sub((X,Y),z))<s/20
    return z,r
   else:
    A=max(Q(1),a);r1=min(s,a/A)/(100000*(G+1)*(C+5));r2=min(s,b/A)/(100000*(G+1)*(C+5))
    eps=G*(r1/a+r2/b)*2;assert eps<Q(1,4);z=(a*(1-eps)*x[0],b*(1-eps)*x[1])
    assert norm1(sub((a*x[0],b*x[1]),z))<s/20
    return z,(r1,r2)
  for h,x in enumerate(samples):
   z,rad=erosion(x);rr=(rad,rad) if facets else rad
   for k,l in product((-1,1),repeat=2):
    assert g(((z[0]+k*rr[0])/a,(z[1]+l*rr[1])/b))<=1;corners+=1
   U0=U(Q(h%11-5,8));V=(-U0[1],U0[0]);p=U(Q(h%17-8,9))
   c=sub(p,add(mul(a*x[0],U0),mul(b*x[1],V)));Z=W(z,U0,V,c)
   if facets:
    # erosion of far endpoint; long span normalized xmin/xmax >=3 in these controls
    xx=xl if abs(a*xl-z[0])>=abs(a*xh-z[0]) else xh;y=prof(P,xx)
    zz,_=erosion((xx,y));Z1=W(zz,U0,V,c);w=meshpoint(Z,Z1,s,s/8,rad)
   else:
    # inner anisotropic box half-axis segment and small sampling radius
    w=meshpoint(Z,add(Z,mul(rr[0]/2,U0)),rr[0]*Q(1,2),rr[0]/16,rr[1]/4)
   xh2,yh2=L(w,U0,V,c);assert g((xh2/a,yh2/b))<1;hits+=1
   # radial lower cap in direction -e1 for vertex and +e1 for facet.
   q=(xh,Q(0)) if not facets else (xl,(prof(P,xl)+prof(Q0,xl))/2)
   Dd=1/(Q(1000)*max(Q(1),a)*(C+5));qin=mul(1-Dd,q)
   sign=-1 if not facets else 1;X=1+sign*a*(x[0]-qin[0]);Y=b*(x[1]-qin[1]);assert X>Q(3,4)
   if facets:assert abs(Y/X)<=20*b;lower+=1
   else:
    # e1-max unique tip, vertical cap linear; slope bound suffices
    assert abs(x[1]-q[1])<=M*(xh-x[0])
    assert abs(Y/X)<=20*b/max(Q(1),a);tip+=1
  banks+=1
 print("actual asymmetric polygon shape",("both end edges" if facets else "one vertex end"),"six scales")
print("actual polygon banks",banks,"exact box corners",corners,"true strict mesh hits",hits,"facet lower ratios",lower,"unique-tip lower ratios",tip)
print("PASS exposed-end planar polygon weak scale dichotomy")
