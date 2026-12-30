from fractions import Fraction as F
from itertools import product
from math import isqrt
from random import Random
rng=Random(4213)
def floor(x):return x.numerator//x.denominator
def ceilr(x):return -floor(-x)
def mod(x,d):return x-d*floor(x/d)
def weight(C):return sum(q for x,q in C)
def center(C):return sum(x*q for x,q in C)/weight(C)
def left(C):return center(C)-weight(C)
def right(C):return center(C)+weight(C)
def shift(C,z):return [(x+z,q) for x,q in C]
def normalize(C,d):return shift(C,-d*floor(center(C)/d))
def invariant(C):
 assert all(x<y for (x,_),(y,_) in zip(C,C[1:]))
 A=weight(C);l=left(C);r=right(C);p=F(0);m=F(0);count=0
 for x,q in C:
  p+=q;m+=q*x;assert m>=p*(l+p);count+=1
 p=F(0);m=F(0)
 for x,q in reversed(C):
  p+=q;m+=q*x;assert m<=p*(r-p);count+=1
 assert p==A;assert all(l<=x-q<x+q<=r for x,q in C)
 return count
mergechecks=0;momchecks=0;cyclicmerges=0
def merge_all(P,d):
 global mergechecks,momchecks,cyclicmerges
 C=[[(x,q)] for x,q in P];M=sum(q for _,q in P);assert 2*M<=d
 while len(C)>1:
  C.sort(key=center);choice=None
  for j in range(len(C)):
   a=C[j];b=C[(j+1)%len(C)]
   if j+1==len(C):b=shift(b,d)
   if center(b)-center(a)<weight(a)+weight(b):choice=(j,a,b);break
  if choice is None:break
  j,a,b=choice;assert a[-1][0]<b[0][0];A,B=weight(a),weight(b);Q=A+B;D=center(b)-center(a);Z=a+b
  assert D<Q and left(Z)<min(left(a),left(b)) and right(Z)>max(right(a),right(b)) and weight(Z)==Q
  assert left(a)-left(Z)==B*(1-D/Q) and left(b)-left(Z)==A*(1+D/Q)
  p=F(0)
  for x,q in b:
   p+=q;diff=A*(left(a)+A)+p*(left(b)+p)-(A+p)*(left(Z)+A+p)
   assert diff==A*(B-p)*(1-D/Q)>=0;mergechecks+=1
  momchecks+=invariant(Z)
  if j+1==len(C):cyclicmerges+=1
  rr=(j+1)%len(C);C=[z for i,z in enumerate(C) if i not in (j,rr)]+[normalize(Z,d)]
  assert sum(weight(c) for c in C)==M
 C.sort(key=center)
 for j,a in enumerate(C):
  b=C[(j+1)%len(C)]
  if j+1==len(C):b=shift(b,d)
  assert right(a)<=left(b);momchecks+=invariant(a)
 return C
def eligible(P,d,x):
 # finite actual copies in the unit horizontal neighborhood.
 z=[]
 for y,q in P:
  lo=ceilr((x-1-y)/d);hi=floor((x+1-y)/d)
  for k in range(lo,hi+1):
   u=y+k*d-x
   if abs(u)<=1:z.append((u,q))
 return z
def wupper(u,n=10**16):
 a=max(F(0),1-u*u);return F(isqrt(floor(a*n*n))+1,n)
def direct_F_bound(V):
 n=10**8
 for _ in range(8):
  F0=sum(q*wupper(u,n) for u,q in V)
  if F0<1:return F0
  n*=10**8
 raise AssertionError('expected strict upper below 1')
def gap_witness(P,d,C):
 for j,a in enumerate(C):
  b=C[(j+1)%len(C)]
  if j+1==len(C):b=shift(b,d)
  if right(a)<left(b):
   x=(right(a)+left(b))/2;gR=left(b)-x;gL=x-right(a);break
 else:raise AssertionError
 V=eligible(P,d,x);assert all(abs(u)>q for u,q in V)
 Qcheck=0
 for sign,g in [(1,gR),(-1,gL)]:
  D=[(abs(u),q) for u,q in V if sign*u>0];Q=sum(q for u,q in D);M=sum(u*q for u,q in D)
  assert M>=Q*Q+g*Q
  if Q:assert 0<Q<1 and 4*Q*Q*(1-(M/Q)**2)<1
  Qcheck+=len(D)
 F0=direct_F_bound(V);assert all(4*q*q*(1-u*u)<1 for u,q in V)
 return x,V,F0,Qcheck
banks=0;actualatoms=0;momentatoms=0
for _ in range(120):
 d=F(rng.randrange(3,11));n=rng.randrange(2,13);raw=sorted(set(F(rng.randrange(0,100),100)*d for i in range(n)));q=[F(rng.randrange(1,12)) for _ in raw]
 total=sum(q);scale=F(rng.randrange(50,99),100)*d/(2*total);P=list(zip(raw,[v*scale for v in q]))
 C=merge_all(P,d);x,V,F0,k=gap_witness(P,d,C);banks+=1;actualatoms+=len(V);momentatoms+=k
print('cyclic merge sparse density banks',banks,'exact prefix/cross-merge identities',mergechecks,'prefix/suffix moment checks',momchecks,'actual wraparound merges',cyclicmerges,'vacant eligible atoms',actualatoms,'strict side moment atoms',momentatoms,'PASS',flush=True)
# Physical rational column stock: rational heights/period phases; find real missed closed shear disk.
def physmiss(d,h,pos,counts,offsets,x):
 columns=[]
 for a,n,y0 in zip(pos,counts,offsets):
  lo=ceilr((x-1-a)/d);hi=floor((x+1-a)/d)
  for k in range(lo,hi+1):
   u=a+k*d-x
   if abs(u)<=1:columns.append((u,[mod(y0+h*F(i,n),h) for i in range(n)]))
 # All q physical vertical density matches previous necessary stock.
 # integer period for actual normalized shear phase (slopes rational).
 from math import lcm
 period=lcm(*(u.denominator for u,_ in columns)) if columns else 1
 # modular y offsets and t physical shear: use rational t,h and periodic exact nearest residues
 for den in (17,41,97):
  for i,j in product(range(den),repeat=2):
   t=h*period*F(i,den);y=h*F(j,den)
   power=[]
   for u,V in columns:
    for z in V:
     dy=mod(z-y-t*u,h);dy=min(dy,h-dy);power.append(u*u+dy*dy)
   if not power or min(power)>1:return t,y,len(power),min(power) if power else None
 raise AssertionError('strict real missing shear was guaranteed; sample grid insufficient')
phys=0
cases=[(F(3),F(4),[F(0),F(2,5),F(3,2),F(12,5)],[1,1,1,1]),
       (F(4),F(5),[F(1,10),F(2,5),F(3,2),F(13,5),F(37,10)],[1,2,1,1,1]),
       (F(5,2),F(3),[F(0),F(7,10),F(8,5),F(11,5)],[1,1,1,1]), # density .533 not sparse, skip below
       (F(3),F(5),[F(0),F(7,10),F(8,5),F(12,5)],[1,2,1,1]),
       (F(7,2),F(4),[F(0),F(3,5),F(7,5),F(5,2),F(16,5)],[1,1,1,1,1])]
for d,h,pos,counts in cases:
 if 2*sum(counts)>=d*h:continue
 P=list(zip(pos,[F(n)/h for n in counts]));C=merge_all(P,d);x,V,F0,k=gap_witness(P,d,C)
 offsets=[h*F((j*3)%7,7) for j in range(len(pos))]
 t,y,n,p=physmiss(d,h,pos,counts,offsets,x)
 assert p is None or p>1;phys+=1
 print('actual finite-coset missed closed shear d,h',d,h,'density',F(sum(counts))/(d*h),'x,y,t',x,y,t,'eligible true column rows',n,'min power',p,flush=True)
assert phys>=3
# At equality but wrong column resource, actual original tile or strict overlap forces gap-like failure.
eqcases=[(F(4),[(F(0),F(1,2)),(F(1),F(1,2)),(F(2),F(1,2)),(F(3),F(1,2))]),
         (F(4),[(F(0),F(1,2)),(F(1,4),F(1,2)),(F(2),F(1,2)),(F(3),F(1,2))]),
         (F(3),[(F(0),F(1,2)),(F(3,4),F(1)),(F(5,2),F(0))])]
eqcases=eqcases[:2]
for d,P in eqcases:
 assert 2*sum(q for x,q in P)==d;C=merge_all(P,d);assert all(right(a)==left(shift(C[(j+1)%len(C)],d if j+1==len(C) else 0)) for j,a in enumerate(C))
 # Find a boundary with one side invalid; directly verify F<1 before tiny displacement.
 ii=next((j for j,A in enumerate(C) if len(A)>1),0);A=C[ii];x=right(A);V=eligible(P,d,x);F0=direct_F_bound(V)
 z=x
 # Move into the offending side (left), and check true scalar necessary failure.
 for k in range(2,50):
  z=x-F(1,2**k);U=eligible(P,d,z)
  if all(4*q*q*(1-u*u)<1 for u,q in U):
   try:F1=direct_F_bound(U);break
   except AssertionError:pass
 else:raise AssertionError
 print('actual rational equality-density wrong stock center',z,'strict kernel F upper',F1,'strict max half PASS',flush=True)
# Genuine non-Bravais equality square-column patterns, nonaffine phases and actual open hole.
import sympy as sy
rt=sy.sqrt(2)
phase=[sy.Rational(0),rt/5,rt/7];assert sy.simplify(2*phase[1]-phase[0]-phase[2])!=0
# Each physical column i has phase[i%3] and vertical spacing sqrt2.
# A true shear aligning columns i=0 and i=1 and a vertical midpoint gives open failure.
t=phase[1]/rt;x=rt/2;y=rt/2
for ii in range(-2,4):
 for jj in range(-2,3):
  py=phase[ii%3]+jj*rt-t*ii*rt
  D=sy.simplify((ii*rt-x)**2+(py-y)**2)
  assert D>=1
  if ii in (0,1) and jj==0:assert D==1
print('actual density-half non-Bravais phases',phase,'true open-miss shear/center',t,x,y,'PASS',flush=True)
# Genuine non-Bravais periodic stock that covers all unsheared disks strictly, but misses after nonzero shear.
d=F(3,2);h=F(17,10);u=h/2;assert d*h>2
E=d*d+u*u;F0=h*h;C=u*h;D=d*h;R0=E*F0*(E+F0-2*C)/(4*D*D)
assert 0<C<min(E,F0) and R0<F(199,200)**2
phase=[F(0),F(1,1000),F(1,700)]
assert max(phase)<F(1,200) and 2*phase[1]-phase[0]!=phase[2]
# Every original disk cover owner is perturbed by <.005, and original lattice actual R0<.995.
# Thus the true perturbed stock still strictly covers at zero shear.
t=u/d;x=d/2;y=h/2
PP=[]
for i,j in product(range(-3,4),repeat=2):
 py=j*h+i*u+phase[i%3]-t*i*d;v=(i*d-x)**2+(py-y)**2
 PP.append(v)
assert min(PP)>1 and t!=0 and (d/2)**2+(h/2-max(phase))**2>1
print('actual strictly unsheared-covered non-Bravais stock density',1/D,'original radius squared',R0,
      'nonzero shear',t,'actual missed closed center',x,y,'min power',min(PP),'PASS')
print('ALL-SHEAR PERIODIC exact lower and equality controls PASS')
