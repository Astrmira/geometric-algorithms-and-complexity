#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations,product
from math import comb
import random

def add(a,b):return tuple(x+y for x,y in zip(a,b))
def neg(a):return tuple(-x for x in a)
def sub(a,b):return add(a,neg(b))
def scale(a,t):return tuple(x*t for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def mul(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def prod(a):
 x=(F(1),F(0))
 for z in a:x=mul(x,z)
 return x
def unit(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def squared(a):return mul(a,a)
def norm2(a):return dot(a,a)
def d2(a,b):return norm2(sub(a,b))
def mv(Q,z):return tuple(dot(row,z) for row in Q)
def qform(Q,z):return dot(z,mv(Q,z))
def det(Q):return Q[0][0]*Q[1][1]-Q[0][1]*Q[1][0]
def inv(Q):
 d=det(Q);return ((Q[1][1]/d,-Q[0][1]/d),(-Q[0][1]/d,Q[0][0]/d))
def orient(a,b,c):return cross(sub(b,a),sub(c,a))
def polmul(a,b):
 z=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):z[i+j]+=x*y
 return z
def ellipse(roots,ratio2,sgn):
 # roots are rational half-angle unit vectors e^{i alpha/2}.
 B=[F(4)*sgn*(ratio2-1)]
 for u,v in roots:B=polmul(B,[-v,u])
 a,b,c,d,e=B
 Q11=(a+e)/4;Q22=c/4;Q12=(b-d)/8
 L=((a-e)/2,(b+d)/4);C=(a+e)/4
 shift=(1+ratio2-Q11-Q22)/2
 Q=((Q11+shift,Q12),(Q12,Q22+shift));C-=shift
 assert sum((Q[0][0],Q[1][1]))==1+ratio2
 assert det(Q)==ratio2 and Q[0][0]>0
 W=scale(prod(roots),-sgn)
 assert (Q[1][1]-Q[0][0],-2*Q[0][1])==scale(W,ratio2-1)
 cen=scale(mv(inv(Q),L),F(-1,2));r2=qform(Q,cen)-C
 return Q,L,C,cen,r2,W
def power(E,z):
 Q,L,C,_,_,_=E;return qform(Q,z)+dot(L,z)+C
def exactprod(w,roots,H,sgn):
 z=F(4)*sgn*(H-1)
 for h in roots:z*=cross(h,w)
 return z
def circle_chunk(w,i,j,k,l):
 return set(range(2*i+1,2*j+1))|set(range(2*k+1,2*l+1))

tot_ell=tot_score=tot_gp=tot_quad=tot_sep=tot_caps=tot_bits=0
for m,J,Hs in ((6,6,[F(2),F(9,4)]),(10,7,[F(1000001,1000000),F(10**6)]),(15,8,[F(7,3)])):
 hs=[unit(F(2**i,2**(2*m+J))) for i in range(m)]
 qs=list(combinations(range(m),4))
 W=[neg(prod([hs[i] for i in q])) for q in qs]
 assert len(set(W))==len(qs) and all(norm2(z)==1 for z in W)
 assert all(d2(w,(F(-1),F(0)))<F(1,2**(2*J-4)) for w in W)
 W=W+[neg(w) for w in W]
 assert len(set(W))==2*len(qs)
 # d^2 lower bound from (positive) separation of any two center vectors:
 # search exact min first-coordinate difference in the sine coordinate on
 # each of the two short arcs, instead of expensive all-pairs distances.
 ys=sorted(w[1] for w in W[:len(qs)])
 delta=min((b-a)**2 for a,b in zip(ys,ys[1:]))
 assert delta>0 and delta<F(1)
 # Opposite-arc anchor distance >=1 because all first components >1/2 or <-1/2.
 for d in range(5,2000):
  g=unit(F(1,2**d))
  arc=prod([g]*4);rsq=2*(1-arc[0]);assert rsq>0
  if 4*rsq>=delta:continue
  ws=[z for h in hs for z in (mul(h,(g[0],-g[1])),mul(h,g))]
  # All half-angle points lie in a tiny arc in x>0, ordered by y.
  if not(all(x>0 for x,y in ws) and all(a[1]<b[1] for a,b in zip(ws,ws[1:]))):continue
  break
 else:raise AssertionError
 P=[squared(w) for w in ws];assert len(set(P))==len(P)
 assert all(norm2(z)==1 for z in P)
 assert all(orient(a,b,c)!=0 for a,b,c in combinations(P,3))
 tot_gp+=comb(len(P),3);tot_quad+=len(qs);tot_sep+=comb(len(W),2);tot_caps+=len(W)
 for H in Hs:
  masks=set()
  for i,ids in enumerate(qs):
   roots=[hs[j] for j in ids]
   U=circle_chunk(ws,*ids);assert U
   for sg in (1,-1):
    E=ellipse(roots,H,sg);Q,L,C,cen,r2,w=E
    assert r2>0;assert w==W[i if sg==1 else i+len(qs)]
    mask=set()
    for j,(z,v) in enumerate(zip(P,ws)):
     f=power(E,z);assert f==qform(Q,sub(z,cen))-r2
     assert f==exactprod(v,roots,H,sg) and f!=0
     if f<0:mask.add(j)
     tot_score+=1
    assert mask==(U if sg==1 else set(range(len(P)))-U)
    assert frozenset(mask) not in masks;masks.add(frozenset(mask));tot_ell+=1
  assert len(masks)==2*len(qs)
 # Independently sample all endpoint combinations of the four *half-angle*
 # gap arcs, checking actual orientation anchors remain in the certified cap.
 for i,ids in enumerate(qs):
  wb=W[i]
  for vals in product((0,1),repeat=4):
   roots=[ws[2*j+v] for j,v in zip(ids,vals)]
   z=neg(prod(roots))
   assert d2(z,wb)<=rsq
  tot_bits+=16
 print("circular stock",len(P),"quartet traces",2*len(qs),"fixed ratios",len(Hs),"guard exponent",d,"cap radius squared denominator bits",rsq.denominator.bit_length(),flush=True)
print("actual strict ellipses",tot_ell,"score/completing-square/product identities",tot_score,"GP triples",tot_gp,"distinct quartet banks",tot_quad)
print("disjoint rotation arcs",tot_caps,"separation pair count certified by adjacent sine coordinates",tot_sep,"independent all-vertices root gap angular controls",tot_bits)
# Arbitrary physical circle stock with 8 rational points on full circle:
# exact every strict two-run trace via roots between switch labels,
# using half-angle coordinates ranging across one full semicircle.
r=random.Random(883)
ws=[unit(F(t,20)) for t in (-19,-13,-8,-3,1,6,11,19)]
P=[squared(w) for w in ws]
assert len(set(P))==len(P)
full=0
for G in combinations(range(len(P)),4):
 # G are the four cyclic gap indices between labels j and j+1 (mod N).
 # The last wrapping gap is parameterized with negative h_0, i.e. angle
 # plus 2pi. An exact rational half-angle point in the gap is available
 # by rational unit-circle parameter density; use a finite exact search.
 roots=[]
 for j in G:
  a=ws[j];b=ws[j+1] if j+1<len(ws) else neg(ws[0])
  # these half-angle gaps span <pi; determinant signs characterize the
  # open positive-angle arc. Search an exact rational point (include left half).
  def inarc(z):return cross(a,z)>0 and cross(z,b)>0
  assert cross(a,b)>0
  for d in range(1,300):
   found=False
   for i in range(-d,d+1):
    w=unit(F(i,d))
    for z in (w,neg(w)):
     if inarc(z):roots.append(z);found=True;break
    if found:break
   if found:break
  else:raise AssertionError
 for sg in (1,-1):
  E=ellipse(roots,F(9,4),sg);Q,L,C,cen,r2,_=E
  assert r2>0
  S=[power(E,z)<0 for z in P]
  assert all(power(E,z)!=0 for z in P)
  assert {i for i in range(len(P)) if S[i]!=S[(i+1)%len(P)]}==set(G)
  full+=1
print("independent full-circle arbitrary four-switch banks",full,"actual score checks",full*len(P))
print("PASS exact circular trace orientation classification and quartic physical palette")
