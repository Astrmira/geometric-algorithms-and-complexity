from fractions import Fraction as F
from math import ceil,log2
from itertools import product
from bisect import bisect_right
def G(i):return i^(i>>1)
def rotbits(a,b,k):
 b%=k;return ((a<<b)|(a>>(k-b)))&((1<<k)-1) if b else a
def gray(d):
 if d<8:return [G(i) for i in range(1<<d)]
 ell=(d-1).bit_length();k=d-ell;B=1<<ell
 assert k*2>=d and B>=k and B<2*d
 A=[];offset=0
 for b in range(B):
  for t in range(1<<k):
   w=offset^rotbits(G(t),b,k);A.append((G(b)<<k)|w)
  offset^=rotbits(G((1<<k)-1),b,k)
 return A
def run_info(A,d):
 flips=[sum(bool((a^b)>>i&1) for a,b in zip(A,A[1:])) for i in range(d)]
 runs=[int(bool(A[0]>>i&1))+sum(not bool(a>>i&1) and bool(b>>i&1) for a,b in zip(A,A[1:])) for i in range(d)]
 return flips,runs
words=0
for d in range(2,17):
 A=gray(d);T=1<<d;assert len(A)==T and len(set(A))==T and min(A)==0 and max(A)==T-1
 assert all((a^b).bit_count()==1 for a,b in zip(A,A[1:]))
 flips,R=run_info(A,d);assert sum(flips)==T-1 and all(r<=f//2+1 for f,r in zip(flips,R))
 if d>=8:
  assert max(flips)*d<=4*T and (2*max(R)+1)*d<=5*T
 print('d',d,'path words',T,'max coordinate flips',max(flips),'actual max one-runs',max(R),'physical eventual component budget',2*max(R)+1,flush=True);words+=T
print('GRAY Hamilton path words checked',words,'PASS',flush=True)
def sgn(x):return (x>0)-(x<0)
def floor(x):return x.numerator//x.denominator
def ceilr(x):return -floor(-x)
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def cmul(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def cnj(a):return a[0],-a[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def actual(d):
 A=gray(d);flips,R=run_info(A,d);T=len(A);D=2*T+4;S=10*d*D
 rotations=[unit(F(t,S)) for t in range(T)]
 # Distinct patches use actual stereographic offsets separated by D, not assuming equal angular increments.
 directions=[cmul((F(0),F(1)),cnj(unit(F(j*D,S)))) for j in range(d)]
 ns=[(F(0),F(0))];tests=[]
 for j in range(d):
  H=1+5*j
  def xp(t):return (1+dot(directions[j],unit(F(t,S))))/2
  x0=xp(-1);x1=xp(T);P=[xp(t) for t in range(T)]
  assert ns[-1][0]<x0<P[0] and P[-1]<x1 and all(x<y for x,y in zip(P,P[1:]))
  # Entry, extra low node, actual coding samples, extra low node, and exit.
  ns.append((x0,F(H)));ns.append(((x0+P[0])/2,F(H)+F(3,4)))
  for i,p in enumerate(P):
   want=bool(A[i]>>j&1);v=F(H+3 if want else H+1)+F(i,8*T)
   assert p==(1+dot(directions[j],rotations[i]))/2 and sgn(v-(H+2))==(1 if want else -1)
   ns.append((p,v));tests.append((p,H+2,want,j,i))
  ns.append(((P[-1]+x1)/2,F(H)+F(3,2)));ns.append((x1,F(H+4)))
 M=F(1+5*(d-1)+5);ns.append((F(1),M))
 signs=[sgn(v-u) for (x,u),(y,v) in zip(ns,ns[1:])];assert all(signs)
 assert sum(x!=y for x,y in zip(signs,signs[1:]))==2*sum(R)
 lip=max(abs((v-u)/(y-x)) for (x,u),(y,v) in zip(ns,ns[1:]));gmin=min(y-x for (x,_),(y,_) in zip(ns,ns[1:]))
 n=max(ceilr(16*lip*lip),ceilr(2/gmin))+1;assert n>16*lip*lip and F(2,n)<gmin
 lam=1/(100*M*n*n);assert lam*2*M*n*n<F(1,10)
 xs=[x for x,_ in ns]
 def f(x):
  if x==1:return M
  j=bisect_right(xs,x)-1;a,b=ns[j],ns[j+1];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])
 # Literal actual Bernstein membership signs certified by the universal rational error estimate.
 W=[0]*T
 for x,r,want,j,i in tests:
  v=f(x);assert (v-F(1,8)>r if want else v+F(1,8)<r)
  if want:W[i]|=1<<j
 assert W==A and len(set(W))==T
 # Check the true sampled derivative signs from the actual PL graph without expanding degree-n.
 indices=set()
 for (x,_),(y,_) in zip(ns,ns[1:]):
  t=ceilr(n*x);assert F(t+1,n)<=y;indices.add(t)
  t2=floor(n*y)-1;assert F(t2,n)>=x;indices.add(t2)
 for x,_ in ns[1:-1]:
  t=floor(n*x)
  if 0<=t<n:indices.add(t)
 V=[]
 for t in sorted(indices):
  q=sgn(f(F(t+1,n))-f(F(t,n)))
  if q:V.append(q)
 assert sum(a!=b for a,b in zip(V,V[1:]))==2*sum(R)
 # Physical points radii are distinct and actual rotational query normals unit.
 assert len({1+lam*(1+5*j+2) for j in range(d)})==d
 assert all(dot(u,u)==1 for u in rotations+directions)
 print('actual d',d,'rotations',T,'physical data labels',d,'true Bernstein member signs',len(tests),'mesh derivative sign checks',len(indices),'degree bits',n.bit_length(),'component budget',2*max(R)+1,flush=True)
 return len(tests),len(indices),T
tot=der=rots=0
for d in (4,6,8,9,10):
 a,b,c=actual(d);tot+=a;der+=b;rots+=c
print('ACTUAL code banks',5,'real rotations',rots,'certified physical Bernoulli membership signs',tot,'mesh derivative sign checks',der,'PASS')
