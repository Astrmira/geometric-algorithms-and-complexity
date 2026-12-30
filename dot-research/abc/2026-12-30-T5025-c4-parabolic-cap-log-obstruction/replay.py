#!/usr/bin/env python3
from random import Random
from itertools import combinations
def bits(a,d):return [(a>>(d-k))&1 for k in range(1,d+1)]
def sq_lt_pow(x,e):
 if x==0:return True
 if e<=0:return False
 b=x.bit_length()
 if e<=2*b-2:return False
 if e>=2*b:return True
 return x*x<(1<<e)
def sq_gt_pow(x,e):
 if x==0:return False
 if e<0:return True
 if e==0:return x*x>1
 b=x.bit_length()
 if e<2*b-2:return True
 if e>=2*b:return False
 return x*x>(1<<e)
def rows(d):
 n=1<<d
 for i in range(d+1):
  j=d-i
  for p in range(0,n>>i,2):
   for q in range(0,n>>j,2):
    yield ((p<<i),(q<<j),i,j)
rng=Random(8132);tot=hits=miss=ties=pathcontrols=0
for d in range(1,6):
 n=1<<d;E=12*8**d+2
 A=[(1<<E)+sum(1<<(E-4*8**k+1) for k,b in enumerate(bits(s,d),1) if b) for s in range(n)]
 Z=[18*sum(b*8**(d-k) for k,b in enumerate(bits(t,d),1)) for t in range(n)]
 R=list(rows(d));assert len(R)==(d+3)*n//4
 P=[(A[u]-(1<<(E-12*8**j-2)),Z[w]-8*8**j) for u,w,i,j in R]
 assert len(set(P))==len(P)
 cover=[0]*(n*n)
 for k,((u,w,i,j),(X,Yexp)) in enumerate(zip(R,P)):
  for s in range(n):
   dx=abs(A[s]-X)
   assert dx
   for t in range(n):
    # Actual physical point is (X/2^E, 2^(2Yexp)),
    # query P(A_s/2^E, 2^Z_t) has y<2^(2Z_t) and
    # (x-a)^2<2y/2^(2Z_t).
    H=Yexp-Z[t];pow2=2*E+1+2*H
    v0=(H<0)
    v1=sq_lt_pow(dx,pow2)
    actual=v0 and v1
    target=(u<=s<u+(1<<i) and w<=t<w+(1<<j))
    assert actual==target
    if target:
     assert H<-2 and sq_lt_pow(dx,2*E+2*H-1)
     cover[s*n+t]|=1<<k;hits+=1
    else:
     # Always strict outside one of the defining inequalities.
     assert H>=1 or sq_gt_pow(dx,pow2)
     miss+=1
    tot+=1
 masks=list(set(cover));full=(1<<len(R))-1
 if d<=3:
  subs=range(1<<len(R))
 else:
  subs=[rng.randrange(1<<len(R)) for k in range(500)]
 for S in subs:
  un=full^S;M=max((t.bit_count() for t in masks if not(t&S)),default=0)
  assert M*(n//2)>=un.bit_count();pathcontrols+=1
 print("depth",d,"stock",len(R),"queries",n*n,"distinct masks",len(masks),"common coordinate denominator exponent",E,flush=True)
print("exact parabolic cap membership controls",tot,"strict hits",hits,"strict misses",miss,"avoiding path count controls",pathcontrols)
print("PASS fixed-width parabolic caps preserve original full-log grid")
