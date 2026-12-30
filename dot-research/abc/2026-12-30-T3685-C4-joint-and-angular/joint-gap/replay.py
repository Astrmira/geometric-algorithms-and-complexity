from fractions import Fraction as Q
from itertools import product
from collections import defaultdict
def dot(u,v):return sum(a*b for a,b in zip(u,v))
def cross(u,v):return u[0]*v[1]-u[1]*v[0]
def diff(u,v):return tuple(a-b for a,b in zip(u,v))
def plus(u,v):return tuple(a+b for a,b in zip(u,v))
def mul(s,v):return tuple(s*a for a in v)
def score(E,p):
 c,v,a,b=E;d=diff(p,c);vv=dot(v,v)
 return dot(d,v)**2/(a*a*vv)+cross(v,d)**2/(b*b*vv)
cnt=0; cross_checks=0
for M,r in [(5,2),(7,4),(11,2)]:
 n=r*M; N=n*n; R0=8*n*M
 P=[(x,y) for x,y in product(range(1,n+1),repeat=2) if (3*x+5*y)%7<4]
 mP=len(P)
 lines=[]
 for x,y,h in product(range(1,n//2+1),range(1,M+1),range(1,M//2+1)):
  tr=[p for p in P if M*(x-p[0])-h*(y-p[1])==0]
  if len(tr)*4*N>=r*mP:lines.append((x,y,h,len(tr)))
 mL=len(lines);assert mL>0
 t=(mL+mP-1)//mP+1;T=t*mP+mL
 assert t*mP>mL
 a=Q(2*n);b=Q(1,4000*M);delta=b/(8*(M*a)**2)
 sep=(Q(20*n),Q(0))
 # Actual distinct stock A: every source point has t tiny shifted genuine points.
 A=[(p,j,plus(p,(delta*Q(j+1,t+1),delta/8))) for p in P for j in range(t)]
 # Actual query stock B and translated duplicate ellipses.
 B=[((x,y,h,k),plus(sep,(Q(n*h,M)+delta/4,Q(M*x-h*y,M)+delta/8))) for x,y,h,k in lines]
 EB=[]
 for x,y in P:
  for j in range(t):
   center=plus(sep,(Q(n,4)-delta*Q(j+1,t+1),Q(x)-Q(y,4)+delta/4))
   EB.append(((x,y),j,(center,(Q(n),Q(-y)),a,b)))
 assert len(set(z for p,j,z in A)|set(z for L,z in B))==T
 assert len(set((E[0],E[1]) for p,j,E in EB))==t*mP
 EA=[]
 for x,y,h,k in lines:
  E=((Q(x)+Q((r-1)*h,2),Q(y)+Q((r-1)*M,2)),(Q(h),Q(M)),a,b)
  EA.append(E);actual=0
  for p,j,z in A:
   truth=M*(x-p[0])-h*(y-p[1])==0
   f=score(E,z);assert f!=1 and (f<1)==truth
   actual+=f<1;cnt+=1
  assert actual==t*k and actual*R0>T
 for (x,y,h,k),z in B:
  actual=0
  for p,j,E in EB:
   truth=M*(x-p[0])-h*(y-p[1])==0
   f=score(E,z);assert f!=1 and (f<1)==truth
   actual+=f<1;cnt+=1
  assert actual==t*k and actual*R0>T
 # Cross-block exclusion is a geometric radius bound, checked also on all stock x coordinates.
 for p,j,z in A:
  assert z[0] <= n+1
 for L,z in B:
  assert z[0]>=20*n
 for E in EA:
  assert E[0][0]+a<20*n
 for p,j,E in EB:
  assert E[0][0]-a>n+1
 for i in range(min(5,len(EA))):
  for j in range(min(5,len(B))):
   assert score(EA[i],B[j][1])>1
   assert score(EB[i][2],A[j][2])>1
   cross_checks+=2
 # disjoint parallel rows in A, exact heavy count preservation.
 row=defaultdict(list)
 for p in P:row[M*p[0]-p[1]].append(p)
 nr=0;pr=0
 for c,pp in row.items():
  if len(pp)*R0<2*mP:continue
  nr+=1;pr+=len(pp)
  u=min(pp);v=max(pp);center=((Q(u[0]+v[0],2)),Q(u[1]+v[1],2))
  E=(center,(Q(1),Q(M)),a,b)
  for p,j,z in A:
   if M*p[0]-p[1]==c:
    assert score(E,z)<1
  assert t*len(pp)*R0>T
 assert pr*2>=mP
 assert 4*b*b*(1+M*M)<1
 print("M,r",M,r,"P,L",mP,mL,"copies/point",t,"balanced labels",T,"strict heavy parallel rows",nr)
print("actual within-block incidence scores",cnt,"cross-block strict controls",cross_checks)
# Independent rectangular affine-lattice interior residue control.
M=1000;r=4;a=Q(2*r*M);b=Q(1,10**7*M)
delta=b/(8*(M*a)**2);lam=1+delta/b
s=400;q=1
while 2*q<=s//100:q*=2
assert q==4
def phys(z):return (r*Q(z[0]),Q(z[1],M))
for d in [(1,0),(0,1),(1,2),(3,-2)]:
 z0=(1000,1000);z1=plus(z0,mul(s-1,d));p0=phys(z0);p1=phys(z1);v=diff(phys(d),phys((0,0)))
 if d in ((1,0),(0,1)):
  w=(Q(d[0]),Q(d[1]));c=plus(p0,mul(a+delta/2,w));shift=mul(delta,w)
 else:
  c=mul(Q(1,2),plus(p0,p1));shift=(delta/4,delta/8)
 E=(c,v,a,b)
 if d in ((1,0),(0,1)):
  assert score(E,p0)>1 and score(E,plus(p0,shift))<1
 for i in range(s):
  p=phys(plus(z0,mul(i,d)))
  assert score(E,plus(p,shift))<1 and score(E,p)<=lam*lam
 j0=next(j for j in range(1,s-1) if any(z%q==0 for z in plus(z0,mul(j,d))))
 pz=phys(plus(z0,mul(j0,d)))
 assert score(E,pz)<=lam*lam-Q(1,(M*a)**2)<1
 assert 4*a*b*Q(M,r)*lam*lam<s//32  # transformed-area bound using pi<4
 print("rectangular affine AP",d,"s/q",s,q,"interior index",j0,"endpoint originally outside",score(E,p0)>1)
print("PASS balanced actual primal/dual transpose, distinct tiny copies, heavy margins, disjoint rows, affine rectangular strict interior piercing")
