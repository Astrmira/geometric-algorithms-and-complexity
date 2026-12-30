from fractions import Fraction as F
from itertools import product,combinations
from math import isqrt,comb
from bisect import bisect_right
from functools import lru_cache
def sgn(x):return (x>0)-(x<0)
def floorr(x):return x.numerator//x.denominator
def ceilr(x):return -floorr(-x)
def plus(a,b):return a[0]+b[0],a[1]+b[1]
def cmul(a,b):return a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]
def unit(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def cnj(a):return a[0],-a[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def build(m,eps):
 k=(m-1)//2;N=floorr(F(k)/eps);A=list(combinations(range(N),k));J=len(A);D=N+4
 # Actual unit angles: w=stereographic(1/(10JD)), φ_j=i·w^(-jD).
 v=unit(F(1,10*J*D));assert dot(v,v)==1
 @lru_cache(None)
 def poww(t):
  if t<0:return cnj(poww(-t))
  if not t:return F(1),F(0)
  if t%2==0:q=poww(t//2);return cmul(q,q)
  return cmul(poww(t-1),v)
 def x(t):return (1+poww(t)[1])/2
 # All positions use small positive angular order; check strict rational x order.
 assert all(x(t)<x(t+1) for t in range(-1,J*D+N))
 data=[poww(i) for i in range(N)];Q=[cmul((F(0),F(1)),poww(-j*D)) for j in range(J)]
 nodes=[(F(0),F(0))];samples=[];patterns=[];M=F(1+5*(J-1)+5);membership=0
 for j,A0 in enumerate(A):
  H=1+5*j;t0=j*D;P=[x(t0+i) for i in range(N)];l=x(t0-1);r=x(t0+N);assert nodes[-1][0]<l<P[0] and P[-1]<r
  nodes.append((l,F(H)));lowcount=0
  for i,p in enumerate(P):
   low=( (l if i==0 else P[i-1])+p)/2
   nodes.append((low,F(H+1)+F(2*i,8*N)))
   Ht=F(H+3) if i in A0 else F(H+1)+F(2*i+1,8*N);nodes.append((p,Ht))
   # Independently verify that this x coordinate is the actual query/rotation dot product.
   assert p==(1+dot(Q[j],data[i]))/2
   assert sgn(Ht-(H+2))==(1 if i in A0 else -1);membership+=1
   samples.append((p,H+2,i in A0))
  nodes.append(((P[-1]+r)/2,F(H+3,2)+F(H,2))) # H+1.5
  assert nodes[-1][1]==F(H)+F(3,2)
  nodes.append((r,F(H+4)));patterns.append(tuple(A0))
 nodes.append((F(1),M));assert all(x<y for (x,_),(y,_) in zip(nodes,nodes[1:]))
 slopes=[(b-a)/(y-x) for (x,a),(y,b) in zip(nodes,nodes[1:])];assert all(slopes)
 signs=[sgn(v) for v in slopes];changes=sum(a!=b for a,b in zip(signs,signs[1:]));assert changes==2*k*J and signs[0]==signs[-1]==1
 lip=max(map(abs,slopes));gap=min(y-x for (x,_),(y,_) in zip(nodes,nodes[1:]))
 n=max(ceilr(16*lip*lip),ceilr(2/gap))+1
 assert n>16*lip*lip and F(2,n)<gap
 lam=1/(100*M*n*n);assert lam>0 and lam*2*M*n*n<F(1,10) and 0<=lam*M<F(1,10)
 # Exact PL sample positions and uniform quantitative error certify the actual degree-n rational polynomial.
 # Check actual extremal heights windows and strict sample margin, not a synthetic sign list.
 xs=[p[0] for p in nodes]
 def f(x):
  if x==1:return nodes[-1][1]
  j=bisect_right(xs,x)-1;a,b=nodes[j],nodes[j+1];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])
 for xx,lev,want in samples:
  val=f(xx);assert (val-F(1,8)>lev if want else val+F(1,8)<lev)
 # Independently reconstruct the signs of derivative coefficient runs without expanding n coefficients:
 # test interior grid intervals of every PL segment, and each possible corner-crossing interval exactly.
 signs_bank=[];indices=set()
 for (x,_),(y,_) in zip(nodes,nodes[1:]):
  t=ceilr(n*x);assert F(t+1,n)<=y;indices.add(t)
  t2=floorr(n*y)-1;assert F(t2,n)>=x;indices.add(t2)
 for x,_ in nodes[1:-1]:
  t=floorr(n*x)
  if 0<=t<n:indices.add(t)
 for t in sorted(indices):
  d=sgn(f(F(t+1,n))-f(F(t,n)))
  if d:signs_bank.append(d)
 assert sum(a!=b for a,b in zip(signs_bank,signs_bank[1:]))==2*k*J
 # Actual certified dual range stock: all and only k-subsets represented.
 A1=set(patterns);assert len(A1)==comb(N,k) and k>=eps*N
 best=N+1
 for h in range(N+1):
  if any(all(set(C)&set(X) for C in A1) for X in combinations(range(N),h)):best=h;break
 assert best==N-k+1
 print('m',m,'eps',eps,'actual rotations',N,'k-subsets',J,'actual dot/sample checks',membership,'degree bits',n.bit_length(),'nodes',len(nodes),'critical sign variation checks',len(indices),'exact dual restricted optimum',best,flush=True)
 return membership,len(indices),J
mem=crit=queries=0
for m,eps in [(3,F(1,2)),(3,F(1,4)),(5,F(1,2)),(5,F(2,5)),(7,F(1,2))]:
 a,b,c=build(m,eps);mem+=a;crit+=b;queries+=c
print('ACTUAL Bernstein profile banks',5,'certified physical query/rotation memberships',mem,'derivative sample sign checks',crit,'actual queries',queries,'PASS',flush=True)
# Small standalone exact Bernstein polynomial, independently expand coefficients via binomial identity.
# A single peak coded in a strictly increasing overall interval; verify actual P sample signs and two critical roots by Descartes.
nodes=[(F(0),F(0)),(F(1,8),F(1)),(F(1,4),F(3)),(F(1,2),F(1)),(F(1),F(4))]
def f(x):
 if x==1:return F(4)
 for (a,u),(b,v) in zip(nodes,nodes[1:]):
  if a<=x<=b:return u+(v-u)*(x-a)/(b-a)
 raise AssertionError
n=160;coeff=[f(F(i,n)) for i in range(n+1)]
def P(x):return sum(c*comb(n,i)*x**i*(1-x)**(n-i) for i,c in enumerate(coeff))
D=[sgn(b-a) for a,b in zip(coeff,coeff[1:])];D=[s for s in D if s];assert sum(a!=b for a,b in zip(D,D[1:]))==2
q1=P(F(1,4));q2=P(F(1,2));assert q1>2>q2
# Real points at these x have angle cos=2x-1 respectively -1/2 and 0; their membership is strict.
print('small actual expanded rational Bernstein degree',n,'actual sample signs at x=1/4,1/2',sgn(q1-2),sgn(q2-2),'critical derivative sign variations 2 PASS')
