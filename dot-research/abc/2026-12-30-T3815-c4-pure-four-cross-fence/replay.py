from fractions import Fraction as Q
from itertools import product
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def rot(u,j):
 x,y=u
 for _ in range(j):x,y=-y,x
 return x,y
def dot(u,v):return sum(x*y for x,y in zip(u,v))
# Sample actual symmetric chord-tip ellipses at dyadic scales; all exact comparisons.
# Directions are rational quarter-turn mesh; this finite control is not used to infer the continuous probability bound.
scales=0;shapes=0;tests=0;hits=0;tangent=0
for K in (256,512,1024):
 k=Q(K); ss=(k*k+1)/(k*k-1);s=4/k
 # Probe radii in several depth bands, with angles rotated so all tests rational.
 probes=[]
 for h in (Q(0),Q(1,K**2),Q(1,K),Q(1,256),Q(1,64),Q(-1,K**2),Q(1,16)):
  for p in (unit(Q(1,9)),unit(Q(2,5))):
   probes.append(tuple((1-h)*u for u in p))
 directions=[rot(unit(Q(i,48)),j) for j in range(4) for i in range(48)]
 totals=[0]*len(probes);L=0
 while 2*s<=Q(1,8):
  L+=1;scales+=1;local=[0]*len(probes);count=0
  for j in range(1,9):
   t=s/2*(1+Q(j,9))
   c,a=unit(t);assert s<a<2*s and a>2*k/(k*k+1)
   b=a/k
   x1=c;x2=c*ss;assert 0<x1<x2<1
   # Actual circle restriction factors exactly (x-c)[(x-c)/b²-(x+c)/a²].
   # The two distinct x roots in (0,1) each give two proper intersections.
   for x0 in (x1,x2,Q(1)):
    y2=1-x0*x0
    F=(x0-c)**2/b**2+y2/(a*a)-1
    H=(x0-c)*((x0-c)/b**2-(x0+c)/(a*a))
    assert F==H
   assert (1-x1*x1)>0 and (1-x2*x2)>0
   tangent+=1
   for N in directions:
    V=(-N[1],N[0]);count+=1;shapes+=1
    for idx,z in enumerate(probes):
     x=dot(z,N);y=dot(z,V);d=x-c;h=1-dot(z,z)
     f=d*d/(b*b)+y*y/(a*a)-1; tests+=1
     # Equivalent exact completed-square inequality even for outside probes.
     g=(k*k-1)*d*d-2*c*d-h
     assert (f<=0)==(g<=0)
     if f<=0:
      hits+=1;local[idx]+=1;totals[idx]+=1
      assert abs(h)<=8*s*s and x>Q(9,10) and abs(y)<=2*s
      R0=abs(d)-2*c/(k*k-1)
      if R0>0:assert R0*R0<=max(Q(0),h)/(k*k-1)
   # no need to emulate continuous density; actual algebra/geometry above is the control
  print("kappa",K,"scale",str(s),"real sample ellipses",count,"maximum probe hits",max(local))
  s*=2
 print("kappa",K,"scale count",L,"maximum total probe hits",max(totals))
print("strict 4-cross shape controls",tangent,"actual oriented ellipses",shapes,"exact membership tests",tests,"included probe tests",hits)
print("PASS four-circle-crossing factor, displaced chord ellipse, exact radial-deficit strip bound")
