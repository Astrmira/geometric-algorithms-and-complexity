from fractions import Fraction as F
from math import comb
import json, random

def mul(a,b):
 z=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):z[i+j]+=x*y
 return z
def add(a,b):
 z=[F(0)]*max(len(a),len(b))
 for i,x in enumerate(a):z[i]+=x
 for i,x in enumerate(b):z[i]+=x
 while z and z[-1]==0:z.pop()
 return z
def sub(a,b):return add(a,[-x for x in b])
def ev(a,t):
 z=F(0)
 for x in a[::-1]:z=z*t+x
 return z
def prod(rr):
 p=[F(1)]
 for r in rr:p=mul(p,[-r,F(1)])
 return p
def norm(rr):
 mu=sum(rr)/3
 return sum((r-mu)**2 for r in rr)
ref=0;comp=0
for i in range(1,11):
 for j in range(1,11):
  e=[F(-3),F(1)+F(i,2*(i+1)),F(2)-F(i,2*(i+1))]
  f=[F(-4)-F(j,10),F(1),F(3)+F(j,10)]
  assert sum(e)==sum(f)==0 and norm(e)!=norm(f)
  for mu,scale in [(F(0),F(1)),(F(13,7),F(2,9)),(F(-17,11),F(19,5))]:
   E=[mu+scale*x for x in e];G=[mu+scale*x for x in f]
   a,b=E[0],G[1];c,d=2*mu-b,2*mu-a
   assert a<c<b<d and b-a==d-c
   P,Q=prod(E),prod(G)
   Pn,Qn=prod([2*mu-x for x in E]),prod([2*mu-x for x in G])
   assert P[1:]==Pn[1:] and Q[1:]==Qn[1:]
   assert ev(P,a)==0 and ev(Q,b)==0 and ev(Pn,d)==0 and ev(Qn,c)==0
   mid=(a+b)/2;new=(c+d)/2
   assert ev(P,mid)>0 and ev(Q,mid)>0
   assert ev(Pn,new)==-ev(P,mid)<0 and ev(Qn,new)==-ev(Q,mid)<0
   # Exact reflection as a polynomial, checked at four distinct rational nodes.
   for t in [mu-2*scale,mu+6*scale,mu+F(1,3)*scale,mu-F(9,7)*scale]:
    assert ev(Pn,t)==-ev(P,2*mu-t) and ev(Qn,t)==-ev(Q,2*mu-t);comp+=2
   ref+=1

rng=random.Random(98173);elims=0;hist={}
for d1,d2 in [(1,1),(1,2),(1,3),(2,2),(2,3),(3,3)]:
 for it in range(300):
  h=F(rng.randrange(-10,11),rng.randrange(1,9))
  p=[F(0)]+[F(rng.randrange(-9,10),rng.randrange(1,9)) for _ in range(d1-1)]+[F(1)]
  q=[F(0)]+[F(rng.randrange(-9,10),rng.randrange(1,9)) for _ in range(d2-1)]+[F(1)]
  if d1==d2 and it%10==0:q=p[:]
  p[0]=-ev(p,h);q[0]=-ev(q,h);assert ev(p,h)==ev(q,h)==0
  if d1==1:
   z=-p[0];assert z==h and ev(q,z)==0;typ='linear'
  elif d1==2 and d2==2:
   b=p[1]-q[1];c=p[0]-q[0]
   if b:
    z=-c/b;assert z==h and ev(p,z)==0;typ='quadratic_difference'
   else:assert c==0;typ='identical_quadratic'
  elif d1==2 and d2==3:
   # Reduce monic cubic q modulo monic quadratic p.
   a,b,c=q[2],q[1],q[0];d,e=p[1],p[0]
   R=b-e-d*(a-d);S=c-(a-d)*e
   assert R*h+S==0
   if R:
    assert -S/R==h and S*S-d*S*R+e*R*R==0;typ='cubic_mod_quadratic'
   else:assert S==0;typ='divisibility'
  else:
   # q-p = A h²+B h+C, lower shift polynomial.
   A=q[2]-p[2];B=q[1]-p[1];C=q[0]-p[0]
   if A:
    bb=B/A;cc=C/A
    R=p[1]-cc-bb*(p[2]-bb);S=p[0]-(p[2]-bb)*cc
    assert R*h+S==0
    if R:
     assert -S/R==h and S*S-bb*S*R+cc*R*R==0;typ='cubic_difference_quadratic'
    else:assert S==0;typ='cubic_divisibility'
   elif B:assert -C/B==h;typ='cubic_difference_linear'
   else:assert C==0;typ='identical_cubic'
  hist[typ]=hist.get(typ,0)+1;elims+=1
# Explicit cubic/quadratic divisibility, and split-root degeneracy.
for it in range(100):
 x=F(it-40,7);y=x+1;z=x-2
 p=prod([x,y]);q=mul(p,[-z,F(1)])
 a,b,c=q[2],q[1],q[0];d,e=p[1],p[0]
 assert b-e-d*(a-d)==c-(a-d)*e==0
 hist['divisibility']=hist.get('divisibility',0)+1;elims+=1

checks=0
for n in range(1,151):
 z=[comb(n,k)*9**k*2**(n-k) for k in range(n+1)]
 assert max(z)<=sum(z)==11**n
 checks+=len(z)
print(json.dumps(dict(reflected_stocks=ref,reflection_comparisons=comp,elimination_banks=elims,elimination_types=hist,integer_degree_checks=checks),separators=(',',':')))
