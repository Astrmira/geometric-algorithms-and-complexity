#!/usr/bin/env python3
from fractions import Fraction as F
from math import isqrt,ceil
from collections import Counter
from itertools import product,combinations
from random import Random

def add(a,b):return (a[0]+b[0],a[1]+b[1])
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def mul(k,a):return (k*a[0],k*a[1])
def dp(a,b):return 3*(a[0]*b[0]+a[1]*b[1])+F(3,2)*(a[0]*b[1]+a[1]*b[0])
def sphere(T,d):
 U={T};front={T}
 for _ in range(d):
  new=set()
  for T in front:
   for c in T:
    a,b=list(T-{c});q=frozenset([a,b,sub(add(a,b),c)])
    if q not in U:new.add(q)
  U|=new;front=new
 return U
def segdist2(O,a,b):
 v=sub(b,a);w=sub(O,a);t=max(0,min(1,dp(w,v)/dp(v,v)))
 q=sub(w,mul(t,v));return dp(q,q)
def sqrtbracket(n,scale=10**30):
 a=isqrt(n*scale*scale);return F(a,scale),F(a+1,scale)
def lam2(N):
 l,u=sqrtbracket(N*(N+3));return (2*N+3+2*l)/3,(2*N+3+2*u)/3
def Pminus(s):return (3*s*s+1)**2/(16*s**3)
def resonance_gap(k):
 # Use all integer N, even the nonrepresented ones, giving a safe conservative gap.
 x=F(3,4)*(k-1/k)**2;n=x.numerator//x.denominator
 assert x!=n
 lo,hi=lam2(n);lo2,hi2=lam2(n+1)
 assert hi<k*k<lo2
 ell=min(k*k/hi,lo2/(k*k));eta=Pminus(ell)-1
 assert eta>0
 return x,ell,eta

# Q(sqrt(3)) exact ordered field, rational coefficients.
def q3mul(p,q):return p[0]*q[0]+3*p[1]*q[1],p[0]*q[1]+p[1]*q[0]
def q3sign(a):
 p,q=a
 if not q:return (p>0)-(p<0)
 if not p:return (q>0)-(q<0)
 if p*q>0:return (p>0)-(p<0)
 # sqrt(3) irrational; nonzero rationals cannot make equality
 t=p*p-3*q*q
 assert t
 return ((p>0)-(p<0)) if t>0 else ((q>0)-(q<0))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def metric(k,t):
 c,s=(1-t*t)/(1+t*t),2*t/(1+t*t)
 return (k*k*c*c+s*s/(k*k),(k*k-1/(k*k))*s*c,k*k*s*s+c*c/(k*k))
def edge2(q,p):
 i,j=p;A,B,C=q;x=F(i)+F(j,2);y=F(3*j,2)
 return (3*A*x*x+C*y*y,2*B*x*y)
def rational_edge(q,p):
 x,y=p;A,B,C=q;return A*x*x+2*B*x*y+C*y*y
def rational_circ2(q,P):
 a,b,c=P;v,w=sub(b,a),sub(c,a);A2=abs(cross(v,w));assert A2>0
 return rational_edge(q,v)*rational_edge(q,w)*rational_edge(q,sub(w,v))/(4*A2*A2)

root=frozenset([(0,0),(1,0),(0,1)]);O=(F(1,3),F(1,3))
rng=Random(20261230)
# Irrational sqrt(3) interval for actual near-lattice rational point realizations.
s3lo,s3hi=sqrtbracket(3,10**40)
U=[]
for a,b,c,d in product(range(-5,6),repeat=4):
 if a*d-b*c==1:U.append(((a,c),(b,d)))
fieldchecks=realchecks=0
for k in [F(3,2),F(2),F(3),F(4),F(10)]:
 Nstar,safe,eta=resonance_gap(k)
 R=2*k+3;D=ceil(6*(R+4))
 CD=2*D*D+11*D+9
 gap=F(isqrt((safe.numerator*10**60)//safe.denominator),10**30)-1
 assert gap>0 and (1+gap)**2<=safe
 u=min(F(1,100),F(1,200)/(k*CD),gap/(2*(14+4*k*CD)))
 epsilon=u*u;E=CD*u
 assert 4*k*E+2*E*E<F(1,4)
 assert (14+4*k*CD)*u<gap and E<F(1,10) and epsilon<F(1,100)
 Uball=sphere(root,D)
 edges=Counter(e for T in Uball for e in combinations(sorted(T),2))
 boundary=[e for e,n in edges.items() if n==1]
 dmin=min(segdist2(O,*e) for e in boundary)
 assert dmin>R*R
 assert len(Uball)==1+3*D*(D+1)//2
 print('k',k,'N*',Nstar,'radius D',D,'ideal patch faces',len(Uball),'outer min dist2',dmin,'safe metric gap factor',safe,'linear singular gap',float(gap),'E approx',float(E),'epsilon approx',float(epsilon),flush=True)
 for t in [F(0),F(1,7),F(1,2),F(1),F(-1,3)]:
  q=metric(k,t)
  for a,b in U:
   a2,b2,c2=edge2(q,a),edge2(q,b),edge2(q,sub(b,a))
   tr=mul(F(2,9),add(add(a2,b2),c2))
   # Actual transformed primitive map's Gram trace, determinant one.
   assert q3sign(sub(tr,(safe+1/safe,F(0))))>=0
   fieldchecks+=1
  # Independent true rational perturbed triangle controls on 8 distinct primitive triples.
  for a,b in rng.sample(U,8):
   P=[]
   for i,j in [(0,0),a,b]:
    x=s3lo*(F(i)+F(j,2))+rng.choice([-1,0,1])*E/10
    y=F(3*j,2)+rng.choice([-1,0,1])*E/10
    assert abs((s3hi-s3lo)*(F(i)+F(j,2)))<E/10
    P.append((x,y))
   A2=abs(cross(sub(P[1],P[0]),sub(P[2],P[0])))
   assert F(27,4)*(1-F(1,100))**2<A2*A2<F(27,4)*(1+F(1,100))**2
   # This is measured at the real rational points, not reconstructed ideal points.
   assert rational_circ2(q,P)>1
   realchecks+=1
print('exact ideal primitive metric checks',fieldchecks,'independent rational perturbation physical circumradius checks',realchecks,'primitive bank',len(U))

# Near a genuine nontrivial resonance: quantitative epsilon divided by log-distance²
# stays positive in the new linear-shape-margin approach.
from math import log
for j in [2,3,4,5]:
 k=s3lo*(1+F(1,10**j))
 Nstar,safe,eta=resonance_gap(k)
 gap=F(isqrt((safe.numerator*10**60)//safe.denominator),10**30)-1
 D=ceil(6*(2*k+7));CD=2*D*D+11*D+9
 u=min(F(1,100),F(1,200)/(k*CD),gap/(2*(14+4*k*CD)))
 assert u>0
 print('near sqrt3 contrast relative offset',F(1,10**j),'linear gap',float(gap),'epsilon/log-distance²',float(u*u)/log(1+10**(-j))**2)
print('PASS quadratic arbitrary-stock nonresonance order controls')
