#!/usr/bin/env python3
"""Exact integer-affine shape-law three-root palette controls, rational q=e^s."""
from fractions import Fraction as F
from itertools import combinations
import math
def prime_after(m):
 def isp(p):
  return all(p%d for d in range(2,math.isqrt(p)+1))
 p=next(p for p in range(m+1,2*m+1) if isp(p))
 assert p<=2*m
 return p
def bh(m,h):
 p=prime_after(m);B=h*p
 A=sorted(sum(pow(i,j,p)*B**(j-1) for j in range(1,h+1)) for i in range(1,m+1))
 assert len(set(A))==m and A[0]>0 and A[-1]<B**h
 assert len(set(sum(A[i] for i in Q) for Q in combinations(range(m),h)))==math.comb(m,h)
 return A,p
def bits(f):return max(abs(f.numerator).bit_length(),f.denominator.bit_length())



def u(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def scale(r,p):return tuple(r*x for x in p)
def f(p):x,y=p;return (y*y,x,y,F(1))
def solve(A,b):
 M=[list(r)+[v] for r,v in zip(A,b)];n=len(M)
 for j in range(n):
  h=next((i for i in range(j,n) if M[i][j]),None)
  if h is None:return None
  M[h],M[j]=M[j],M[h];d=M[j][j]
  M[j]=[x/d for x in M[j]]
  for i in range(n):
   if i==j:continue
   d=M[i][j];M[i]=[x-d*z for x,z in zip(M[i],M[j])]
 return tuple(z[-1] for z in M)
def infnorm_inv(A):
 n=len(A);cols=[solve(A,[F(int(i==j)) for i in range(n)]) for j in range(n)]
 assert all(c is not None for c in cols)
 return max(sum(abs(cols[j][i]) for j in range(n)) for i in range(n))
def polynomial(roots):
 c=[F(1)]
 for r in roots:
  d=[F(0)]*(len(c)+1)
  for i,z in enumerate(c):d[i]-=r*z;d[i+1]+=z
  c=d
 return c
def score(p,w):
 x,y=p
 return x*x+y*y-1+dot(f(p),w)
def control(m,lam,vertices=False,cluster=1):
 assert lam!=3
 AA,pr=bh(m,3);L=4*AA[-1];g=F(1,L);xs=[F(a,L) for a in AA]
 eta=g**8;tau=g**12;kap=g**10;ep=g**100;power=2*(lam+1)
 Ca=abs(power*(power-1))*F(2)**abs(power-2)/2
 BB=1+abs(lam+1)+1/abs(F(3-lam))
 M=1000*(1+Ca+abs(power))*BB*BB
 zeta=M*ep/kap**2;omega=kap*tau
 ps=[];dirs=[];groups=[];baseaa=[];anchorrows=[]
 for v in (F(1,2),F(1),F(2),F(-1)):
  baseaa.append(f(u(v)));group=[]
  for sg in (-1,1):
   ids=[]
   for j in range(cluster):
    vv=v+sg*omega+F(2*j-cluster+1,cluster)*omega*ep
    U=u(vv);p=scale(1+sg*zeta,U)
    ids.append(len(ps));ps.append(p);dirs.append(U)
   group.append(ids)
  groups.append(group)
 # Four actual anchor bands, selected representatives; check all cluster errors.
 KA=infnorm_inv(baseaa)
 eA=max(sum(abs(a-b) for a,b in zip(f(ps[k]),baseaa[i])) for i,G in enumerate(groups) for z in G for k in z)
 assert KA*eA<F(1,2)
 B0=2*KA*(2*zeta+zeta*zeta);assert B0<F(1,4) and zeta<omega**2/100
 E0=ep+16*B0+(128+Ca)*B0*B0/ep
 E1=(3+F(8+abs(lam+1),abs(3-lam)))*kap**2+6*tau
 K=6/g**2;rad=4*K*eta
 assert E0+E1<eta/4 and K*E1<F(1,2) and rad<g/8
 for i,x in enumerate(xs):
  group=[]
  for sg in (-1,1):
   h=x**3+sg*eta;ids=[]
   for j in range(cluster):
    vv=kap*(x+sg*tau+F(2*j-cluster+1,cluster)*tau*ep)
    U=u(vv);p=scale(1+ep*h/2,U)
    ids.append(len(ps));ps.append(p);dirs.append(U)
    x0,y0=U
    Z=(x0,y0/(2*kap),(4*y0*y0-2*(lam+1)+2*(lam+1)*x0)/(4*(3-lam)*kap*kap))
    assert sum(abs(a-b) for a,b in zip(Z,(1,x,x*x)))<=E1
   group.append(ids)
  groups.append(group)
 for i,p in enumerate(ps):
  assert all(dot(dirs[i],p)>dot(dirs[i],q) for j,q in enumerate(ps) if j!=i)
 av=0
 if vertices:
  R=[]
  for G in groups[:4]:
   for sg,z in zip((-1,1),G):
    p=ps[z[0]]
    R.append((tuple(-sg*a for a in f(p)),sg*(p[0]**2+p[1]**2-1)))
  for I in combinations(range(8),4):
   w=solve([R[i][0] for i in I],[R[i][1] for i in I])
   if w is not None and all(dot(r,w)<=b for r,b in R):
    assert max(map(abs,w))<=B0;av+=1
  assert av>=16
 intervals=[];traces=set();checks=0;heavy=0
 for Q in combinations(range(m),3):
  c0,c1,c2,lead=polynomial([xs[i] for i in Q]);assert lead==1
  yy=(c0,c1,c2);assert max(map(abs,yy))<=1
  xi=ep*c2/(4*(3-lam)*kap*kap)
  H=-ep*c0/2-(lam+1)*xi;T=-ep*c1/(4*kap)
  q=1+xi;rho=q**4;aa=q**(lam+1)
  assert q>0
  W=(rho-1,-2*H,-2*rho*T, H*H+rho*T*T-aa*aa+1)
  assert max(map(abs,W))<=B0
  tr=[]
  for i,G in enumerate(groups):
   for z,ids in enumerate(G):
    sg=2*z-1
    for k in ids:
     val=score(ps[k],W)
     if i<4:want=sg<0;assert abs(val)>zeta/2
     else:
      j=i-4;x=xs[j]
      base=x**3+sg*eta+c0+c1*x+c2*x*x
      assert abs(val/ep-base)<=E0+E1*max(map(abs,yy))
      want=sg<0 if j in Q else (x**3+c0+c1*x+c2*x*x)<0
      assert abs(val)>ep*eta/2
     assert (val<0)==want;tr.append(want);checks+=1
  tr=tuple(tr);assert tr not in traces;traces.add(tr);heavy+=2*sum(tr)>=len(tr)
  intervals.append((c2-rad,c2+rad))
 intervals.sort();assert all(a[1]<b[0] for a,b in zip(intervals,intervals[1:]))
 print('lambda',lam,'m',m,'stock',len(ps),'cluster',cluster,'strict traces',len(traces),'half-heavy',heavy,'physical sign checks',checks,'actual anchor vertices',av,'global polynomial band separation',flush=True)
if __name__=='__main__':
 for lam in (-3,-2,0,1,2,4):control(5,lam,vertices=True)
 for lam in (0,2):control(9,lam)
 control(6,0,cluster=3)

