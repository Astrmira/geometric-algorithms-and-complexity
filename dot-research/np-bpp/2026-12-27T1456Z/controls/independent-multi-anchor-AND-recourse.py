#!/usr/bin/env python3
"""Independent abstract weighted AND gate recourse enumeration. No general source claim."""
from itertools import product
states=list(product((0,1),repeat=3))
def C(w):x,y,z=w;return 4*z*(1-x)+4*z*(1-y)+2*(1-z)
def g0(w):return C(w)-4*w[0]-4*w[1]-w[2]
def g1(w):return C(w)+4*w[0]+4*w[1]
def ext(anchors,profile):
 A=[w for w in states if all(w[i]==v for i,v in zip(anchors,profile))];m=min(map(g0,A));M=min(map(g1,A));Z0=[w for w in A if g0(w)==m];Z1=[w for w in A if g1(w)==M]
 z0=tuple(min(w[i] for w in Z0) for i in range(3));z1=tuple(max(w[i] for w in Z1) for i in range(3));assert g0(z0)==m and g1(z1)==M
 return z0,z1
for a in (0,1):
 z0,z1=ext([a],[1]);assert z0[2]==1 and z1[2]==0
for profile in product((0,1),repeat=2):
 z0,z1=ext([0,1],profile);assert z0[2]==z1[2]==(profile[0]&profile[1])
checks=0
for a,b,c in product(range(-4,5),range(-4,5),(-1,0)):
 def F(w):return C(w)+a*w[0]+b*w[1]+c*w[2]
 for w in states:
  z0,z1=ext([0,1],w[:2]);wp=tuple(max(min(x,y),z) for x,y,z in zip(w,z0,z1));assert F(wp)<=F(w) and wp[2]==(w[0]&w[1]);checks+=1
print('two-anchor exact profiles',4,'one-anchor phase1 unresolved',2,'true weighted unary perturbation checks',checks)
