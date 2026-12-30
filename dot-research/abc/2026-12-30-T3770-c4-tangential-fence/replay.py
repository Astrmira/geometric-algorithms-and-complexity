from fractions import Fraction as Q
from itertools import combinations
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def dot(p,q):return sum(x*y for x,y in zip(p,q))
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
def plus(p,q):return tuple(x+y for x,y in zip(p,q))
def diff(p,q):return tuple(x-y for x,y in zip(p,q))
def mul(a,v):return tuple(a*x for x in v)
def ceil(x):return -((-x.numerator)//x.denominator)
def nearest(x):return (x+Q(1,2)).numerator//(x+Q(1,2)).denominator
def rot(u,z):return (u[0]*z[0]-u[1]*z[1],u[1]*z[0]+u[0]*z[1])
checks=0; bins=set(); identities=0
for K in (200,500,1000,4000,10000):
 k=Q(K); S=(k*k+1)/(k*k-1)
 for M in sorted(set([2*K,K,K//2,K//4,K//8])):
  ta=Q(1,M);tb=Q(2,M);ca=unit(ta)[0];cb=unit(tb)[0];u=ca+cb
  C=1+2*ca*cb;W=u*u/(S+1);denom=S+W-C
  if denom<=0 or C<=S:continue
  q=1/denom; b2=1/(q*(S+1));a2=1/(q*(S-1));assert a2/b2==k*k
  if a2>Q(1,10000):continue
  s=1/k;j=0
  while 4*s*s<=a2:s*=2;j+=1
  assert s*s<=a2<4*s*s;bins.add((K,j))
  pbase=[unit(t) for t in (-tb,-ta,ta,tb)]
  c0=Q(u,S+1)
  # actual three-circle-point circumradius identity via squared metric stretches
  for ix in combinations(range(4),3):
   prod=Q(1)
   for i,l in ((ix[0],ix[1]),(ix[0],ix[2]),(ix[1],ix[2])):
    d=diff(pbase[i],pbase[l]);prod*= (d[0]**2/b2+d[1]**2/a2)/dot(d,d)
   assert a2*b2*prod==1;identities+=1
  for tt in (Q(1,7),Q(3,11),Q(4,5)):
   p0=unit(tt);v=(-p0[1],p0[0]);w0=p0;c=mul(c0,p0)
   # rational ray grid t=m/N on quadrant, ensuring angle mesh <=s/16
   N=ceil(32/s);h=nearest(tt*N);w=unit(Q(h,N))
   uu=-cross(c,w)/cross(v,w);rr=cross(c,v)/cross(w,v)
   assert rr>0 and uu*uu<=a2/4
   z=mul(rr,w);assert z==plus(c,mul(uu,v))
   assert abs(rr-1)<=140*s*s
   lo=1-140*s*s;hi=1+140*s*s;pitch=s/(4*k)
   g=max(lo,min(hi,lo+nearest((rr-lo)/pitch)*pitch))
   assert abs(g-rr)<=pitch/2
   sample=mul(g,w);d=diff(sample,c)
   score=dot(d,v)**2/a2+dot(d,w0)**2/b2
   assert score<1
   for p in pbase:
    pp=rot(p0,p);dp=diff(pp,c)
    assert dot(dp,v)**2/a2+dot(dp,w0)**2/b2==1
   checks+=1
  print("kappa",K,"M",M,"bin",j,"a² scaled by k² in",int(a2*k*k),int(a2*k*k)+1,"actual ray hits",3)
print("actual rational ray hits",checks,"distinct kappa-bins",len(bins),"circumradius squared identities",identities)
assert checks>=12 and len(bins)>=5
print("PASS small 4-cross actual ellipses, angular/radial mesh, strict weak piercers")
