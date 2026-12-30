#!/usr/bin/env python3
from fractions import Fraction as F

def trim(a):
 a=list(a)
 while a and not a[-1]:a.pop()
 return a
def der(a):return trim([i*x for i,x in enumerate(a) if i])
def rem(a,b):
 a=trim(a);b=trim(b)
 while a and len(a)>=len(b):
  c=a[-1]/b[-1];q=len(a)-len(b)
  for i,x in enumerate(b):a[i+q]-=c*x
  a=trim(a)
 return a
def sgn(x):return (x>0)-(x<0)
def variation(S):return sum(a!=b for a,b in zip(S,S[1:]))
def count(a):
 a=trim(a);b=der(a)
 if not a or len(a)==1:return 0
 S=[a,b]
 while b:
  c=trim([-z for z in rem(a,b)])
  if not c:break
  # Positive rescaling does not change signs; keep exact arithmetic moderate.
  c=[z/abs(c[-1]) for z in c]
  S.append(c);a,b=b,c
 S=[p for p in S if p]
 neg=[sgn(p[-1])*(-1)**(len(p)-1) for p in S];pos=[sgn(p[-1]) for p in S]
 return variation(neg)-variation(pos)

from math import comb
def circ_count(c):
 assert any(c)
 inf=not c[-1]
 return count(c)+int(inf)
def normal(lam,X,Y):
 return [X-lam-1,2*Y,6-2*lam,2*Y,-X-lam-1]
def actual(lam,h,X,Y):
 n,d=lam.numerator,lam.denominator;base=1-h
 p=base**(n+d);q=base**(n-d)
 x=d*h*X;y=d*h*Y
 return [(x+p)**2+y*y-1,4*q*y,2*(x*x-p*p+y*y-1)+4*q*q,4*q*y,(x-p)**2+y*y-1]
def mul(a,b,N=12):
 z=[F(0)]*N
 for i,x in enumerate(a):
  for j,y in enumerate(b):
   if i+j<N:z[i+j]+=x*y
 return z
def add(a,b):return [x+y for x,y in zip(a,b)]
def sc(a,c):return [c*x for x in a]
# Verify the exact cusp-area Taylor coefficients at lambda=3-2u².
N=12;L=[F(0)]*N;L[0]=3;L[2]=-2
one=[F(0)]*N;one[0]=1
sqrt=[F(0)]*N;sqrt[0]=1;b=F(1)
for k in range(1,N//2):
 b*= (F(1,2)-(k-1))/k*(-1);sqrt[2*k]=b
asin=[F(0)]*N
for k in range(N//2):
 asin[2*k+1]=F(comb(2*k,k),4**k*(2*k+1))
u=[F(0)]*N;u[1]=1
p1=mul(mul(sc(add(sc(L,7),sc(one,-6)),F(1,2)),u),sqrt)
p2=mul(add(mul(L,L),sc(one,F(-3,2))),asin)
Ser=add(p1,sc(p2,-1))
assert all(Ser[i]==0 for i in range(7)) and Ser[7]==F(32,105) and Ser[9]==F(16,105)

checks=limchecks=cores=0
for lam in (F(0),F(1,2),F(1),F(2),F(11,4),F(47,16),F(3)):
 if lam<=1 or lam==3:
  hgrid=F(1,8);AA=[F(-20,8)+F(2*i+1,16) for i in range(40)]
  BB=AA
  grid=[(x,y) for x in AA for y in BB];area_unit=hgrid*hgrid
 else:
  delta=3-lam
  from math import isqrt
  s=F(isqrt(delta.numerator),isqrt(delta.denominator));assert s*s==delta
  AA=[F(-24,80)+F(2*i+1,160) for i in range(36)]
  BB=[F(-28,80)+F(2*i+1,160) for i in range(56)]
  grid=[(lam+1+delta*delta*a,delta*s*b) for a in AA for b in BB]
  area_unit=2*delta**3*s*F(1,6400)
 lim=[circ_count(normal(lam,X,Y))==4 for X,Y in grid];limchecks+=len(grid)
 L=sum(lim)
 print("lambda",lam,"limit four-root cells",L,"quadrature area",L*area_unit,"grid cells",len(grid),flush=True)
 if lam<1:assert circ_count(normal(lam,F(0),F(0)))==4;cores+=1
 if 1<=lam<3:
  delta=3-lam;X=lam+1-delta*delta/(4*(lam+1))
  assert X*X>8*(lam-1) and X<lam+1
  assert circ_count(normal(lam,X,F(0)))==4
  assert circ_count(normal(lam,lam+2,F(0)))==2
  cores+=2
 if lam>=3:assert L==0
 for j in ((8,10,12) if lam<=1 else (10,14,18)):
  h=F(1,2**j);finite=[];types={}
  for X,Y in grid:
   n=circ_count(actual(lam,h,X,Y));assert 0<=n<=4
   types[n]=types.get(n,0)+1;finite.append(n==4);checks+=1
  m=sum(f!=g for f,g in zip(finite,lim))
  print(" lattice-s parameter h",h,"finite four-root cells",sum(finite),"mask differences",m,"scaled area quadrature",sum(finite)*area_unit,"root counts",types,flush=True)
  if lam>=3:assert not any(finite)
print("exact finite ellipse-circle root-count controls",checks,"exact limit trig quartic counts",limchecks,"horizontal phase controls",cores,"exact cusp series coefficients",Ser[:10])
print("PASS near-equal-scale four-crossing translation phase controls")
