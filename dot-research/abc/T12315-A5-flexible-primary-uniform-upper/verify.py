from fractions import Fraction as F
from random import Random
from itertools import product
import json
rng=Random(20270101)
checks=0
def ck(x):
 global checks
 checks+=1
 assert x
stats=dict(split_rows=0,weighted_tests=0,one_rare_pointwise=0,one_rare_measures=0,polynomial_branch=0,physical_tables=0,physical_rows=0)
def bounds(j,rho,w):
 return sum(w[i]*(j[i]+rho[i]) for i in range(len(w)))**2-sum(w[i]**2*j[i] for i in range(len(w)))
for n in range(2,17):
 for t in range(120):
  r=rng.randint(1,8); ell=rng.randint(1,n); j=[0]*r
  for _ in range(rng.randint(0,n-ell)):j[rng.randrange(r)]+=1
  # tail units in a0 units; total at most ell.
  rho=[F(0)]*r
  for _ in range(rng.randrange(4*ell+1)):rho[rng.randrange(r)]+=F(1,4)
  js=[[0]*r for _ in range(ell)]; rs=[[F(0)]*r for _ in range(ell)]
  k=0
  for i,z in enumerate(j):
   for _ in range(z):
    js[k//(n-1)][i]+=1;k+=1
  k=0
  for i,z in enumerate(rho):
   for _ in range(int(4*z)):
    rs[k//4][i]+=F(1,4);k+=1
  ck([sum(x[i] for x in js) for i in range(r)]==j)
  ck([sum(x[i] for x in rs) for i in range(r)]==rho)
  ck(all(sum(v)<=n-1 for v in js))
  ck(all(sum(v)<=1 for v in rs))
  for _ in range(4):
   w=[F(rng.randrange(17),16) for i in range(r)]
   ck(bounds(j,rho,w)>=sum(bounds(x,y,w) for x,y in zip(js,rs)))
   ck(all(bounds(x,y,w)>=0 for x,y in zip(js,rs)))
   stats['weighted_tests']+=1
  stats['split_rows']+=1
for j in range(15):
 for a,b in product(range(25),repeat=2):
  R=F(a,24);rho=F(b,24)
  ck((j+rho)**2-j>=2*R*rho+R*R*(j-1))
  stats['one_rare_pointwise']+=1
for n in range(2,20):
 for t in range(120):
  ps=[rng.randint(1,12) for _ in range(rng.randint(1,20))]
  W=sum(ps); ps=[F(z,W) for z in ps]
  js=[rng.randrange(n) for _ in ps]; rhos=[F(rng.randrange(17),16) for _ in ps]
  theta=sum(p*j for p,j in zip(ps,js)); m=sum(p*r for p,r in zip(ps,rhos))
  phi=sum(p*((j+r)**2-j) for p,j,r in zip(ps,js,rhos))
  ck(phi>=m*m)
  ck(phi>=(theta+m)**2-theta)
  if m:
   if theta<=1-m:
    ck(theta<1)
    ck(phi>=m*m/(1-theta))
    ck((m+2*theta)**2*(1-theta)<=4)
   else:
    ck((m+theta)**2-theta>0)
    ck(4*((m+theta)**2-theta)>=m*m*(m+2*theta)**2)
   ck(4*phi>=m*m*(m+2*theta)**2)
  stats['one_rare_measures']+=1
for a,b in product(range(1,65),range(65)):
 m=F(a,64);theta=1-m+F(b,16)
 Q=lambda s:4*((m+s)**2-s)-m*m*(m+2*s)**2
 deriv=4*(1-m)*(1+m-m*m)
 ck(Q(1-m)>=0 and deriv>=0)
 ck(Q(theta)==Q(1-m)+deriv*(theta-(1-m))+4*(1-m*m)*(theta-(1-m))**2)
 ck(Q(theta)>=0)
 stats['polynomial_branch']+=1
# Actual rows, one primary per column, no tails sharing primary cells.
# Some short rows have multiple missing slots and same-type primaries and tails.
for n in range(2,9):
 a=F(1,n)
 for k in range(1,9):
  # T=n*4*k. Make three full rows per block and one collection of short
  # rows of primary count n-1 and 1. More rows than baseline by one per block.
  T=n*4*k; R=5*k; delta=F(R,T)-a
  A=[[F(0)]*T for _ in range(R)]; prim=[]
  pos=0
  for b in range(k):
   for rr,z in enumerate((n,n,n,n-1,1)):
    for _ in range(z):
     c=pos;pos+=1;prim.append(5*b+rr)
     # perturb nonpositively and fill different column tails.
     A[5*b+rr][c]=a-F(rng.randint(0,3),n*32)
  ck(pos==T)
  for rr,row in enumerate(A):
   need=1-sum(row); elig=[c for c in range(T) if prim[c]!=rr]
   ck(need>=0 and len(elig)>0)
   for c in elig:row[c]+=need/len(elig)
  ck(all(sum(row)==1 for row in A))
  counts=[prim.count(rr) for rr in range(R)]
  ck(sum(n-z for z in counts)==n*delta*T)
  x=[A[prim[c]][c]-a for c in range(T)]
  tails=[sum(A[rr][c] for rr in range(R) if rr!=prim[c]) for c in range(T)]
  d=[x[c]+tails[c] for c in range(T)]
  ck(sum(d)==delta*T)
  X=sum(x)
  Wfull=sum(A[rr][c] for rr in range(R) if counts[rr]==n for c in range(T) if prim[c]!=rr)
  ck(X==sum(x[c] for c in range(T) if counts[prim[c]]<n)-Wfull)
  actual=sum(sum(v*v for v in row) for row in A)-T*a*a
  ck(actual==2*a*X+sum(z*z for z in x)+sum(A[rr][c]**2 for rr in range(R) for c in range(T) if prim[c]!=rr))
  # All score check includes exact raw tail subtraction.
  for _ in range(3):
   w=[F(rng.randrange(9),8) for _ in range(T)]
   for rr,row in enumerate(A):
    score=sum(w[c]*row[c] for c in range(T))
    p=[c for c in range(T) if prim[c]==rr]
    tail=sum(w[c]*row[c] for c in range(T) if prim[c]!=rr)
    cross=score*score-sum((w[c]*row[c])**2 for c in range(T))
    ck(cross== (sum(w[c]*row[c] for c in p)+tail)**2-sum((w[c]*row[c])**2 for c in p)-sum((w[c]*row[c])**2 for c in range(T) if prim[c]!=rr))
    ck(cross>=0)
  stats['physical_tables']+=1;stats['physical_rows']+=R
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
