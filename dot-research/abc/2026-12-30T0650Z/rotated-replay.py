#!/usr/bin/env python3
"""Exact actual rotated-ellipse near-isotropic metric-palette witnesses.
Python standard library only; no numerical tolerances, no optimization solver."""
from fractions import Fraction as F
from itertools import combinations,product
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
def mul(p,q):
 c=[F(0)]*(len(p)+len(q)-1)
 for i,a in enumerate(p):
  for j,b in enumerate(q):c[i+j]+=a*b
 return c
def poly(c,t):return sum(a*t**i for i,a in enumerate(c))
def coeff(xs):
 p=[F(1)]
 for x in xs:p=mul(p,[-x,F(1)])
 return p
def y_from_c(c):
 a,b,d,e,f=c[:5]
 return ((3*a+d+3*f)/8,(a-f)/2,(b+e)/4,(a-d+f)/8,(b-e)/8)
def features(p):
 x,y=p
 return (F(1),x,y,x*x-y*y,2*x*y)
def row(p,ep):
 return features(p), (dot(p,p)-1)/ep
def evalrow(r,y):return dot(r[0],y)+r[1]
def solve(A,b):
 M=[list(r)+[v] for r,v in zip(A,b)];n=len(M)
 for j in range(n):
  h=next((i for i in range(j,n) if M[i][j]),None)
  if h is None:return None
  M[h],M[j]=M[j],M[h]
  d=M[j][j];M[j]=[x/d for x in M[j]]
  for i in range(n):
   if i!=j:
    d=M[i][j]
    if d:M[i]=[x-d*z for x,z in zip(M[i],M[j])]
 return tuple(r[-1] for r in M)
def control(m,vertices=False,cluster=1):
 AA,pr=bh(m,5);L=64*AA[-1]**2;mu=F(1,L);xs=[F(a,L) for a in AA]
 eta=mu**8/2**20;tau=eta*mu**8/2**20;ep=tau**3
 ps=[];quads=[];rr=[];ss=[]
 for x in xs:
  a=[]
  for s in (-1,1):
   h=(x**5+s*eta)/(1+x*x)**2
   r=1+ep*h/2
   zz=[]
   for j in range(cluster):
    t=x+s*tau+(F(2*j-cluster+1,cluster))*ep*tau
    pp=tuple(r*z for z in u(t));idx=len(ps)
    ps.append(pp);ss.append(u(t));rr.append(row(pp,ep))
    zz.append(idx)
   a.append(zz)
  quads.append(a)
 # Every site independently exposed by its exact circle normal, including actual clusters.
 for i,p in enumerate(ps):
  assert all(dot(ss[i],p)>dot(ss[i],q) for j,q in enumerate(ps) if i!=j)
 K=10/mu**4;rad=4*K*eta
 assert rad<mu/100 and 128*K*tau<F(1,2)
 proj=[];witnesses=0;physical_vertices=0;heavy=0;traces=set()
 for Q in combinations(range(m),5):
  c=coeff(xs[i] for i in Q);assert c[-1]==1
  yy=y_from_c(c);assert max(map(abs,yy))<=1
  # Independent feature-basis equality at every unperturbed base.
  for x in xs:
   P=features(u(x));assert (1+x*x)**2*dot(P,yy)+x**5==poly(c,x)
  assert ep**2*(yy[3]**2+yy[4]**2)<1
  signs=[]
  for i,blocks in enumerate(quads):
   for z,blk in enumerate(blocks):
    exp=(z==0) if i in Q else poly(c,xs[i])<0
    for j in blk:
     v=evalrow(rr[j],yy);assert abs(v)>eta/4 and (v<0)==exp
     signs.append(v<0);witnesses+=1
  T=tuple(signs);assert T not in traces;traces.add(T)
  heavy+=sum(T)*2>=len(ps)
  proj.append((yy[3]-rad,yy[3]+rad,Q))
  if vertices:
   # Directly replay the physical 10 halfspaces and all 32 possible vertices.
   # Verify each same-base pair cannot be active at once throughout the proof box.
   pair=[(rr[quads[i][0][0]],rr[quads[i][1][0]]) for i in Q]
   for (r0,r1) in pair:
    delta=evalrow(r1,yy)-evalrow(r0,yy)
    assert delta-rad*sum(abs(a-b) for a,b in zip(r1[0],r0[0]))>0
   for mask in product((0,1),repeat=5):
    active=[r[mask[i]] for i,r in enumerate(pair)]
    y=solve([r[0] for r in active],[-r[1] for r in active])
    assert y is not None
    if all(evalrow(r0,y)<=0<=evalrow(r1,y) for r0,r1 in pair):
     assert abs(y[3]-yy[3])<=rad
     assert max(abs(a-b) for a,b in zip(y,yy))<=rad
     physical_vertices+=1
 proj.sort()
 gap=min((b[0]-a[1] for a,b in zip(proj,proj[1:])),default=mu)
 assert gap>=mu/32
 print('m',m,'stock',len(ps),'clusters',cluster,'selected traces',len(traces),'half-heavy',heavy,'witness signs',witnesses,'actual feasible vertices',physical_vertices,'metric windows disjoint, minimum gap >= mu/32; prime',pr,'base max',AA[-1],'actual max coordinate bits',max(bits(z) for w in ps for z in w),'denominator L bits',L.bit_length(),flush=True)
 return len(traces),witnesses,physical_vertices

for m in (5,6):control(m,True)
for m in (8,10,12):control(m)
control(7,False,4)

