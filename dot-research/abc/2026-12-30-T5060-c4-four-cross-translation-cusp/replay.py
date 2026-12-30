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
def p_eval(a,b,p,Croot,k):
 # actual center x=1-p+eta² xi, y=eta^(3/2) z/q
 # q²=p+eta. a,b are the unit quartic normalized coordinates,
 # xi=a/(2C), z=b/(2sqrt C); resulting w=sqrt C*theta/sqrt eta.
 h=F(1,2**k);eta=h*h;C=Croot*Croot;q2=p+eta
 xi=a/(2*C);z=b/(2*Croot);x=1-p+eta*eta*xi
 qy=eta*h*z;ys=qy*qy/q2
 c=[(x+p)**2+ys-1,4*qy,2*(x*x-p*p+ys-1)+4*q2,4*qy,(x-p)**2+ys-1]
 S=[C*c_i/eta**2*(h/(2*Croot))**i for i,c_i in enumerate(c)]
 assert S[4]<0
 assert S[1]==b and S[3]==eta*b/(4*C)
 return S
def horizontal(p,k):
 eta=F(1,2**(2*k));q2=p+eta
 x0sq=(1-q2)*(q2-p*p)/q2
 assert (1-p)**2-x0sq==eta**2/q2 and x0sq>0
 wlow=eta**2/(2*q2*(1-p));whigh=eta**2/(q2*(1-p))
 xs=[1-p-whigh,1-p-wlow/2,1-p+wlow/2]
 counts=[]
 for x in xs:
  c=[(x+p)**2-1,F(0),2*(x*x-p*p-1)+4*q2,F(0),(x-p)**2-1]
  counts.append(count(c))
 assert xs[0]**2<x0sq<xs[1]**2 and counts==[0,4,2]
 return counts
# Exact stationary integral constant after scaling to -w^4+w^2+b w+a:
# antiderivative at 1/sqrt2 equals (8/105)/sqrt2.
Icoeff=F(36,7*8)-F(18,5*4)+F(2,3*2)
assert Icoeff==F(8,105)
# total (a,b) area = 2*Icoeff/sqrt2 = 8sqrt2/105
# Check rational bounds without floating-point arithmetic.
assert F(1077,10000)**2 < 2*Icoeff*Icoeff < F(1078,10000)**2

# All observations exact. Uniform fixed grid in normalized (a,b) coordinates.
# step 1/40; midpoints avoid most boundary degeneracies.
AA=[F(-15,40)+F(2*i+1,80) for i in range(25)]
BB=[F(-24,40)+F(2*i+1,80) for i in range(48)]
grid=[(a,b,count([a,b,F(1),F(0),F(-1)])==4) for a in AA for b in BB]
lim=sum(f for a,b,f in grid);assert lim>0
print("normal-form grid cells",len(grid),"four-root cells",lim,"grid area",F(lim,1600),"exact area=8 sqrt(2)/105",flush=True)
checks=hc=0
for p,Croot in ((F(1,5),F(1,5)),(F(1,2),F(1,4)),(F(4,5),F(1,5))):
 assert Croot*Croot==p*(1-p)/4
 for k in (3,4,5,6,7):
  eta=F(1,2**(2*k))
  horizontal(p,k);hc+=3
  inside=mismatch=0;types={}
  for a,b,lim4 in grid:
   S=p_eval(a,b,p,Croot,k);n=count(S);assert n in (0,1,2,3,4)
   yes=(n==4);inside+=yes;mismatch+=yes!=lim4;checks+=1
   types[n]=types.get(n,0)+1
  # A signed translation on negative x has the same intersection count
  # by reflection in the y axis. Compute the normalized physical area
  # quadrature factor separately: q*Jacobian = eta^(7/2)/(4 C^(3/2)).
  qa=F(inside,1600)/(4*Croot**3)
  print("p",p,"eta",eta,"finite four-root cells",inside,"limit mask differences",mismatch,"q times scaled tip grid area",qa,"root counts",types,flush=True)
print("actual exact quartic root-count controls",checks,"exact horizontal phase controls",hc)
print("PASS four-crossing translation near-summand cusp controls")
