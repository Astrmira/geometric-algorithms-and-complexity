#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from math import comb

def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def scale(x,p):return tuple(x*z for z in p)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def rot(p):return (-p[1],p[0])
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def rotate(z,w):return (z[0]*w[0]-z[1]*w[1],z[0]*w[1]+z[1]*w[0])
def gp(a,b,c):return cross(sub(b,a),sub(c,a))!=0
def coord(z,h,v,C):
 z=sub(z,C);d=dot(h,h);return dot(h,z)/d,dot(v,z)/d
def mat(z,h,H):
 l=dot(h,h);return tuple(z0+(H-1)*(z0-dot(z,h)*hi/l) for z0,hi in zip(z,h))
def Qform(z,h,H):return dot(z,mat(z,h,H))
def anch(h):
 x,y=h;d=dot(h,h);return ((x*x-y*y)/d,2*x*y/d)
def dist2(x,y):return dot(sub(x,y),sub(x,y))
def necessary(ij,P,m):
 i,j=ij;p=P[3*i];q=P[3*j];h=scale(F(1,2),sub(q,p));v=rot(h);mid=scale(F(1,2),add(p,q))
 gamma=dot(mid,v)/dot(h,h)
 G=[]
 for b in (i,j):
  g=[coord(P[3*b+e],h,v,mid) for e in (1,2)]
  assert all(u*u+w*w+2*gamma*w==1 for u,w in g)
  assert g[0][1]*g[1][1]<0
  U=max(g,key=lambda z:z[1]);L=min(g,key=lambda z:z[1]);G.extend((U,L))
 U1,L1,U2,L2=G
 d1=L2[0]-U1[0];d2=U2[0]-L1[0]
 v1=U1[1]-L2[1];v2=U2[1]-L1[1]
 assert min(d1,d2,v1,v2)>0
 return v1/d1,v2/d2,(h,v,mid,G)

pair_count=score_count=gp_count=separation_count=guard_eq=angular_checks=0
for m,J,Hs in ((5,7,[F(2),F(1000002,1000000)]),(9,9,[F(17,5),F(10**8)]),(15,11,[F(9,4)])):
 # 2^i, widely separated rational parameters, much smaller than their
 # binary-sum uniqueness correction. The stock is then rationally rotated.
 C0=unit(F(1,3));core=[rotate(unit(F(2**i,2**(2*m+J))),C0) for i in range(m)]
 pairs=list(combinations(range(m),2));Z=[]
 for i,j in pairs:
  z=anch(sub(core[j],core[i]));assert dot(z,z)==1;Z.append(z)
 assert len(set(Z))==len(Z)
 # The anchor vector is nearly antipodal to the doubled rotation of C0.
 axis=(-C0[0]*C0[0]+C0[1]*C0[1],-2*C0[0]*C0[1])
 assert all(dist2(z,axis)<F(1,2**(2*J-1)) for z in Z)
 delta=min(dist2(a,b) for a,b in combinations(Z,2))
 bound=min(F(1,8),delta/16);assert 4*bound*bound<delta
 for d in range(1,2000):
  g=unit(F(1,2**d));gm=(g[0],-g[1])
  P=[q for p in core for q in (p,rotate(p,g),rotate(p,gm))]
  if len(set(P))!=len(P):continue
  try:bank=[necessary(ij,P,m) for ij in pairs]
  except AssertionError:continue
  if all(max(a,b)<bound for a,b,_ in bank):break
 else:raise AssertionError
 assert all(dot(p,p)==1 for p in P)
 assert all(gp(a,b,c) for a,b,c in combinations(P,3))
 gp_count+=comb(len(P),3)
 separation_count+=comb(len(Z),2)
 for ij,z,(a,b,stuff) in zip(pairs,Z,bank):
  h,v,mid,G=stuff
  assert a<bound and b<bound
  guard_eq+=4
  # Every normalized non-round SPD shape selecting this pair must have a
  # chord-frame anisotropy direction (D,-2B) with D>0 and |2B|/D<bound.
  # Check exact separated spherical cap implication for test directions:
  # If local doubled direction is (x,y), x>0, y^2<bound^2*x^2 then
  # 2(1-x) <= y^2/x^2 < bound^2. Use exact rational unit directions.
  for t in [F(-1,5),-bound/4,-bound/8,F(0),bound/8,bound/4,F(1,5)]:
   w=unit(t);X,Y=w
   # identity is equivalent to (1-X)^2(1+2X)>=0 for X>=0
   if X>0:
    assert 2*(1-X)*X*X<=Y*Y
    if Y*Y<bound*bound*X*X:
     wglob=rotate(w,z);assert dist2(wglob,z)<bound*bound
     assert all(dist2(wglob,zz)>bound*bound for zz in Z if zz!=z)
     angular_checks+=1
 for H in Hs:
  assert H>1
  # Each pair's real metric has identical prescribed eigenvalue ratio H.
  for (i,j),(a,b,stuff) in zip(pairs,bank):
   hp,v,mid,G=stuff
   p,q=core[i],core[j]
   cen=scale(1-1/H,mid);r2=Qform(sub(p,cen),hp,H)
   assert r2>0 and r2==Qform(sub(q,cen),hp,H)
   assert mat(hp,hp,H)==hp and mat(v,hp,H)==scale(H,v)
   vals=[Qform(sub(z,cen),hp,H)-r2 for z in P]
   exact=[(H-1)*dot(sub(z,mid),v)**2/dot(v,v) for z in P]
   assert vals==exact
   assert {i0 for i0,a0 in enumerate(vals) if not a0}=={3*i,3*j} and min(vals)>=0
   eps=min(a0 for a0 in vals if a0)/2
   assert {i0 for i0,a0 in enumerate(vals) if a0-eps<0}=={3*i,3*j}
   assert all(a0-eps!=0 for a0 in vals)
   # Shape exactly selects the pair using the strictly expanded true radius.
   assert r2+eps>0
   pair_count+=1;score_count+=len(P)
 print("circular core",m,"stock",len(P),"pair requests",len(pairs),"fixed ratios",len(Hs),"guard dyadic exponent",d,"nearest anchor distance denominator bits",delta.denominator.bit_length(),flush=True)
print("strict true ellipses",pair_count,"actual scores",score_count,"GP triples",gp_count,"certified distinct chord pairs",separation_count,"guard-circle identities",guard_eq,"angular cap controls",angular_checks)
print("PASS fixed-ratio circular stock pair palette quadratic obstruction")
