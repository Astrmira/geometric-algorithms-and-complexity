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


def upow(u,k):
 if k<0:u=(u[0],-u[1]);k=-k
 return prod([u]*k)
def mask_from_gaps(G):
 a,b,c,d=G;return set(range(a,b))|set(range(c,d))
def angle_cap(g,m):return 2*(1-upow(g,m)[0])
 
all_witnesses=all_scores=all_banks=all_angle_tests=all_gp=0
for m,J,extra,H in ((6,5,0,F(1000001,1000000)),(9,6,1,F(9,4)),(12,7,2,F(125))):
 hs=[unit(F(2**i,2**(2*m+J))) for i in range(m)]
 pairs=list(combinations(range(m),2));quads=list(combinations(range(m),4))
 Ws=[neg(prod([hs[i],hs[i],hs[j],hs[j]])) for i,j in pairs]
 Ws.extend(neg(prod([hs[i] for i in q])) for q in quads)
 assert len(set(Ws))==len(Ws)
 ys=sorted(w[1] for w in Ws)
 delta=min((b-a)**2 for a,b in zip(ys,ys[1:]))
 assert delta>0 and all(w[0]<F(-1,2) for w in Ws)
 for d in range(6,2000):
  g=unit(F(1,2**d));rsq=angle_cap(g,12);assert rsq>0
  if 4*rsq>=delta:continue
  v=[mul(h,upow(g,j)) for h in hs for j in (-3,-1,1,3)]
  if not(all(a[1]<b[1] for a,b in zip(v,v[1:]))):continue
  break
 else:raise AssertionError
 ws=v+[unit(F(i,12)) for i in range(2,2+extra)]
 P=[squared(w) for w in ws];N=len(P)
 assert len(set(P))==N and all(norm2(z)==1 for z in P)
 assert all(orient(a,b,c)!=0 for a,b,c in combinations(P,3))
 all_gp+=comb(N,3)
 hist=[]
 for k in range(2,N//2+1):
  req=[]
  if k<=3:
   for i,j in pairs:
    ids=(i,i,j,j)
    b=(1,2,1,2+(k-2))
    req.append((ids,b))
   assert len(req)==comb(m,2)
  else:
   K=max(2,(k+2)//4);dd=k-4*K
   assert -4<=dd<=4 and K<=m-2
   b=next(z for z in product(range(1,4),repeat=4) if z[1]-z[0]+z[3]-z[2]==dd)
   for ids in quads:
    i,j,l,t=ids
    if (j-i)+(t-l)==K:req.append((ids,b))
   assert len(req)==(K-1)*comb(m-K,2)
  assert req;hist.append((k,len(req)))
  all_banks+=len(req)
  centers=[];masks=[set(),set()]
  for ids,b in req:
   roots=[mul(hs[i],upow(g,2*off-4)) for i,off in zip(ids,b)]
   gaps=[4*i+off for i,off in zip(ids,b)]
   assert gaps==sorted(set(gaps))
   U=mask_from_gaps(gaps);assert len(U)==k
   W=neg(prod([hs[i] for i in ids]));centers.append(W)
   for sg in (1,-1):
    E=ellipse(roots,H,sg);Q,L,C,cen,r2,w=E
    assert r2>0
    assert d2(w,W if sg==1 else neg(W))<=rsq
    T=set()
    for j,(z,h) in enumerate(zip(P,ws)):
     f=power(E,z);assert f==qform(Q,sub(z,cen))-r2 and f==exactprod(h,roots,H,sg)
     assert f!=0
     if f<0:T.add(j)
     all_scores+=1
    assert T==(U if sg==1 else set(range(N))-U)
    assert len(T)==(k if sg==1 else N-k)
    assert frozenset(T) not in masks[0 if sg==1 else 1];masks[0 if sg==1 else 1].add(frozenset(T))
    all_witnesses+=1
   # All endpoints of the 4 half-angle gaps: actual root choices in entire
   # interval have total angular displacement at most 12 arg(g).
   for vals in product((0,1),repeat=4):
    z=neg(prod([ws[gg-1+a] for gg,a in zip(gaps,vals)]))
    assert d2(z,W)<=rsq
    all_angle_tests+=1
  ys2=sorted(w[1] for w in centers)
  assert len(set(centers))==len(req)
  assert all((b-a)**2>4*rsq for a,b in zip(ys2,ys2[1:]))
  assert len(masks[0])==len(masks[1])==len(req)
  if 2*k==N:assert not(masks[0]&masks[1])
 print("same circular stock",N,"threshold counts",hist,"guard exponent",d,flush=True)
print("actual strict ellipse witnesses",all_witnesses,"score identities",all_scores,"requested distinct angle banks",all_banks,"angle gap endpoint controls",all_angle_tests,"GP triples",all_gp)
print("PASS simultaneous all-k sharp circular-stock angle palette")
