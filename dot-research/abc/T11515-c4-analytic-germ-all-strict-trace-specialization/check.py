from fractions import Fraction as F
from itertools import combinations, product
from math import gcd,lcm
import random

def sg(x): return (x>0)-(x<0)
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def add(a,b): return tuple(x+y for x,y in zip(a,b))
def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def mul(a,c): return tuple(x*c for x in a)
def cr(a,b): return a[0]*b[1]-a[1]*b[0]
def cr3(a,b): return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def det(a,b,c): return dot(cr3(a,b),c)
def cm(a,b): return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def conj(a): return (a[0],-a[1])
def circ(t): return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def powc(z,k):
    a=(F(1),F(0))
    for _ in range(k):a=cm(a,z)
    return a
def solve(a,b):
    m=[list(r)+[v] for r,v in zip(a,b)]
    for j in range(len(b)):
        k=next(k for k in range(j,len(b)) if m[k][j])
        m[k],m[j]=m[j],m[k]
        d=m[j][j];m[j]=[v/d for v in m[j]]
        for k in range(len(b)):
            if k!=j:
                d=m[k][j];m[k]=[v-d*w for v,w in zip(m[k],m[j])]
    return tuple(r[-1] for r in m)
def coeff(x):
    u,v=x
    return (u*u-v*v,2*u*v,u,v,F(1))
def normint(v):
    den=lcm(*(x.denominator for x in v))
    z=tuple(int(x*den) for x in v)
    g=gcd(*z)
    assert g
    return tuple(x//g for x in z)
def circfit_weights(p):
    m=[(F(1),*x) for x in p]
    w=tuple((-1)**i*det(*(m[:i]+m[i+1:])) for i in range(4))
    assert all(w)
    assert all(sum(w[i]*m[i][j] for i in range(4))==0 for j in range(3))
    return w
def line_rows(pts,vals):
    ids=list(combinations(range(len(pts)),4))
    rows=[];weights=[]
    for A in ids:
        w=circfit_weights([pts[i] for i in A])
        v=tuple(sum(w[k]*vals[i][j] for k,i in enumerate(A)) for j in range(3))
        rows.append(normint(v));weights.append(w)
    return ids,rows,weights

rng=random.Random(603)
banks,vertices,topes,labels,comparisons=0,0,0,0,0
for n in [5,6,7]:
  zs=[circ(t) for t in sorted(F(rng.randint(-1000,1000),rng.randint(50,500)) for _ in range(n))]
  assert len(set(zs))==n
  for e in [F(0),F(1,10**12)]:
    if e:
        pts=[mul(z,1+e*powc(z,3)[0]) for z in zs]
        vals=[(*coeff(x)[:2],(dot(x,x)-1)/e) for x in pts]
    else:
        pts=zs
        vals=[(*cm(z,z),2*powc(z,3)[0]) for z in zs]
    ids,rows,weights=line_rows(pts,vals)
    for _ in range(6):
      B=(F(rng.randint(-20,20),7),F(rng.randint(-20,20),11),F(1))
      if any(dot(L,B)==0 for L in rows):continue
      W=[dot(v,B) for v in vals]
      X=[(F(1),*p) for p in pts]
      ts=set()
      for I in combinations(range(n),3):
        a=solve([X[i] for i in I],[-W[i] for i in I])
        signs=[sg(dot(x,a)+w) for x,w in zip(X,W)]
        assert tuple(j for j,x in enumerate(signs) if not x)==I
        for bits in product([-1,1],repeat=3):
            si=list(signs)
            for i,v in zip(I,bits):si[i]=v
            ts.add(tuple(si))
        vertices+=1
      for si in product([-1,1],repeat=n):
        good=True
        for I,L,w in zip(ids,rows,weights):
            signs=[si[i]*sg(v) for i,v in zip(I,w)]
            if all(x==signs[0] for x in signs):
                comparisons+=1
                if signs[0]*dot(L,B)<=0:good=False
        assert good==(si in ts)
        labels+=1
      banks+=1;topes+=len(ts)
print("MATCH",banks,vertices,topes,labels,comparisons)
