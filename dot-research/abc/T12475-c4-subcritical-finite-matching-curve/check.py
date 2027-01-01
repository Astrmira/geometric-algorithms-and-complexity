from itertools import combinations,product
from fractions import Fraction as F
from functools import lru_cache
# Generate rooted colored incidence hypertrees by adding two fresh vertices
# to any existing vertex. Independent exhaustive matching vs message identity.
def matchnum(E):
    m=len(E);best=0
    for mask in range(1<<m):
      used=set();ok=True
      for i,e in enumerate(E):
        if mask>>i&1:
          if used.intersection(e):ok=False;break
          used.update(e)
      if ok:best=max(best,mask.bit_count())
    return best
def treecalc(E,n):
    inc=[[] for _ in range(n)]
    for i,e in enumerate(E):
      for v in e:inc[v].append(i)
    @lru_cache(None)
    def cavity(v,parent):
      return int(not any(all(cavity(w,i) for w in E[i] if w!=v) for i in inc[v] if i!=parent))
    full=[1-cavity(v,-1) for v in range(n)]
    chi=sum(all(cavity(v,i) for v in e) for i,e in enumerate(E))
    return sum(full)-2*chi
trees=0
def go(E,colors,k):
    global trees
    assert matchnum(E)==treecalc(E,len(colors));trees+=1
    if k==0:return
    n=len(colors)
    for parent,c in enumerate(colors):
      j,l=[i for i in range(3) if i!=c]
      go(E+[(parent,n,n+1)],colors+[j,l],k-1)
go([], [0], 5)
# Exact local line-map surrogate ghosts: p,q map to line (p+q,pq).
# Illustrative algebra only, not actual physical oval.
def L(p,q):return (p+q,p*q,F(1))
# compatibility shape equation p*q-u(p+q)+v=0
def root(B,p):
    u,v=B
    return (u*p-v)/(p-u)
def shape_on(p,q,u):return (u,u*(p+q)-p*q)
def concurrent(d):
    A=[(x+y,x*y) for x,y in d]
    # graph lines v=a*u-b; determinant of differences
    return (A[0][0]-A[1][0])*(A[0][1]-A[2][1])==(A[0][0]-A[2][0])*(A[0][1]-A[1][1])
ghosttests=ghostbanks=0
for seed in range(1,70):
    D=[(F(2+seed,7),F(19+seed*2,11),0)]
    E=[]
    valid=True
    for g,parent in enumerate([0,1,2]):
      p,q,c=D[parent]
      B=shape_on(p,q,F(5+seed+13*g,17+g))
      new=[]
      for j in [i for i in range(3) if i!=c]:
        pp=F(9+17*g+7*j+seed*3,23+j*2+g)
        if pp==B[0]:valid=False;break
        qq=root(B,pp)
        if pp==qq or any(a==pp or b==qq for a,b,l in D if l==j):valid=False;break
        new.append(len(D));D.append((pp,qq,j))
      if not valid:break
      E.append(tuple(sorted([parent]+new)))
    if not valid:continue
    known={frozenset((D[i][0],D[i][1],D[i][2]) for i in e) for e in E}
    sets=[]
    for c in range(3):
      P=[p for p,q,j in D if j==c];Q=[q for p,q,j in D if j==c]
      sets.append([(p,q,c) for p in P for q in Q])
    # Only count unintended concurrency; surrogate can have exceptional
    # rational coincidences, but most generic parameter banks have none.
    ghosts=0
    for d in product(*sets):
      if concurrent([(p,q) for p,q,c in d]) and frozenset(d) not in known:ghosts+=1
      ghosttests+=1
    if not ghosts:ghostbanks+=1
assert ghostbanks>55
# Subcritical fixed-point numerical control, homogeneous and multitype.
import mpmath as mp
mp.mp.dps=60
fixed=0
for lam in [mp.mpf('0.0001'),mp.mpf('0.002'),mp.mpf('0.01'),mp.mpf('0.05'),mp.mpf('0.2'),mp.mpf('0.45')]:
    x=mp.mpf(1)
    for i in range(10000):
      y=mp.exp(-lam*x*x)
      if abs(y-x)<mp.mpf('1e-52'):x=y;break
      x=y
    assert abs(x-mp.exp(-lam*x*x))<mp.mpf('1e-48')
    val=3*(1-x)-2*lam*x**3
    assert val>=0 and val<=1
    if lam<=mp.mpf('.01'):assert abs(val-(lam-mp.mpf('1.5')*lam**2))<10*lam**3
    fixed+=1
W={t:mp.mpf(1+sum((i+1)*(j+2) for i,j in enumerate(t)))/17 for t in product(range(2),repeat=3)}
Kmax=max(sum(w for t,w in W.items() if t[c]==i) for c in range(3) for i in range(2))
for rate in [mp.mpf('.1'),mp.mpf('.25'),mp.mpf('.45')]:
    lam=rate/Kmax;x={(c,i):mp.mpf(1) for c in range(3) for i in range(2)}
    def update(x):
      return {(c,i):mp.exp(-lam*sum(w*mp.fprod(x[(j,t[j])] for j in range(3) if j!=c) for t,w in W.items() if t[c]==i)) for c in range(3) for i in range(2)}
    for j in range(10000):
      y=update(x)
      if max(abs(y[k]-x[k]) for k in x)<mp.mpf('1e-52'):x=y;break
      x=y
    assert max(abs(update(x)[k]-x[k]) for k in x)<mp.mpf('1e-48')
    val=sum(1-v for v in x.values())-2*lam*sum(w*mp.fprod(x[(j,t[j])] for j in range(3)) for t,w in W.items())
    assert 0<=val<=2
    fixed+=1
print("MATCH",trees,ghostbanks,ghosttests,fixed)
