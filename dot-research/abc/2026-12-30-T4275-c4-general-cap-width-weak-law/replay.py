from fractions import Fraction as Q
from math import floor
from itertools import product
def U(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(c,a):return tuple(c*x for x in a)
def norm2(a):return dot(a,a)
def norm1(a):return sum(map(abs,a))
def norminf(a):return max(map(abs,a))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def world(x,U0,V,c):return add(c,add(mul(x[0],U0),mul(x[1],V)))
def local(x,U0,V,c):
 t=sub(x,c);return dot(t,U0),dot(t,V)
def dyadic(t,base,start,mode):
 if t==0:return Q(0)
 if t>=Q(1,base**start):m=start;return Q(1,2**m) if mode==0 else Q(1,m**mode)
 m=start
 while t<Q(1,base**(m+1)):m+=1
 a=Q(1,base**(m+1));b=Q(1,base**m)
 v=Q(1,2**(m+1)) if mode==0 else Q(1,(m+1)**mode)
 w=Q(1,2**m) if mode==0 else Q(1,m**mode)
 return v+(w-v)*(t-a)/(b-a)
def width(t,mode):
 assert 0<=t<=1
 if mode=="sqrt":return dyadic(t,4,1,0)
 if mode=="log":return dyadic(t,2,2,1)
 if mode=="log2":return dyadic(t,2,4,2)
 if mode=="mixed":return min(dyadic(t,2,2,1),2*(1-t))
 raise ValueError(mode)
def lo(t):return t/3-Q(1,4)
def cap(t,mode):return lo(t)+width(t,mode)
def inside(x,a,b,mode,strict=False):
 t=x[0]/a;y=x[1]/b
 if not 0<=t<=1:return False
 return (0<t<1 and lo(t)<y<cap(t,mode)) if strict else lo(t)<=y<=cap(t,mode)
def triangle(p,a,b,mode,r0,r):
 x,y=p
 far=a if x<=a/2 else Q(0)
 q=(far,b*lo(far/a))
 xx=x+(1 if far>x else -1)
 cc=y+(q[1]-y)*(xx-x)/(far-x)
 assert 1<=xx<=a-1
 l=b*lo(xx/a);h=b*cap(xx/a,mode);assert l<=cc<=h and h-l>=r0
 ll=max(l,min(h-r0,cc-r0/2));q1=(xx,ll);q2=(xx,ll+r0)
 assert inside(p,a,b,mode) and inside(q1,a,b,mode) and inside(q2,a,b,mode)
 assert norm2(sub(q1,p))<100 and norm2(sub(q2,p))<100
 z=mul(Q(1,3),add(p,add(q1,q2)));T=[p,q1,q2]
 for i in range(3):
  A=T[i];B=T[(i+1)%3];C=T[(i+2)%3];v=sub(B,A)
  assert cross(v,sub(z,A))*cross(v,sub(C,A))>0
  assert cross(v,sub(z,A))**2>=r*r*norm2(v)
 return z
def mesh(z,z1,r):
 v=sub(z1,z);M=norminf(v);assert M>Q(1,2);end=add(z,mul(Q(1,3)/M,v));h=Q(1,8)
 k=0 if abs(v[0])>=abs(v[1]) else 1;lo0,hi=sorted((z[k],end[k]));plane=(floor(lo0/h)+1)*h;assert lo0<plane<hi
 s=(plane-z[k])/(end[k]-z[k]);x=add(z,mul(s,sub(end,z)));j=1-k;w=list(x);w[j]=r*floor(x[j]/r+Q(1,2));w=tuple(w)
 assert norm2(sub(w,x))<=r*r/4;return w
banks=0;triangles=0;hits=0;ratios=0
for mode in ("sqrt","log","log2","mixed"):
 for a,b in ((Q(64),Q(1,100)),(Q(128),Q(20)),(Q(1024),Q(1,1000)),(Q(1000000),Q(100)),(Q(2**40),Q(1,13))):
  g=min(width(1/a,mode),width(1-1/a,mode))
  r0=min(Q(1),b*g);r=r0/1000
  support=Q(0) if width(1/a,mode)<=width(1-1/a,mode) else Q(1);sgn=1 if support==0 else -1
  q=(support,lo(support));delta=1/(100*a);inter=(Q(1,2),lo(Q(1,2))+width(Q(1,2),mode)/2);qin=add(mul(1-delta,q),mul(delta,inter))
  assert inside((a*qin[0],b*qin[1]),a,b,mode,True)
  samples=[]
  for t in (Q(0),1/(100*a),1/a,Q(1,3),Q(1,2),1-1/a,1-1/(100*a),Q(1)):
   for s in (Q(0),Q(1,2),Q(1)):samples.append((a*t,b*(lo(t)+s*width(t,mode))))
  for i,p in enumerate(samples):
   z=triangle(p,a,b,mode,r0,r);far0=Q(0) if p[0]>a/2 else Q(1)
   v=(a*far0,b*lo(far0));z1=triangle(v,a,b,mode,r0,r);triangles+=2
   U0=U(Q(i%11-5,8));V=(-U0[1],U0[0]);sph=U(Q(i%17-8,9));c=sub(sph,add(mul(p[0],U0),mul(p[1],V)))
   zW=world(z,U0,V,c);z1W=world(z1,U0,V,c);sample=mesh(zW,z1W,r)
   assert inside(local(sample,U0,V,c),a,b,mode,True);hits+=1
   X=1+sgn*(p[0]-a*qin[0]);Y=p[1]-b*qin[1];assert X>Q(3,4)
   assert abs(Y/X)<=20*b*g,(mode,a,b,p,g,X,Y);ratios+=1
  banks+=1
  if a==2**40:print("cap mode",mode,"at a=2^40 min cap g",g,"inverse",1/g)
print("actual rational convex cap-profile banks",banks,"exact triangle centroid erosion checks",triangles,"true mesh point strict hits",hits,"radial cap aperture controls",ratios)
print("PASS general planar cap-width pure weak law, including non-power infinite-profile examples")
