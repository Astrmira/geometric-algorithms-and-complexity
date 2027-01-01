from itertools import combinations,product,permutations
from fractions import Fraction as F
from math import comb,factorial,sqrt
# Block compositions elementary path count.
paths=0
for L in range(1,60):
    assert sum(comb(L-1,b-1)*2**(b-1) for b in range(1,L+1))==3**(L-1)
    paths+=1
# Actual finite hypergraphs: absence of descending edge path guarantees
# root greedy status unaffected by truncation at corresponding edge distance.
def greedy(E,order,subset=None):
    used=set()
    for i in order:
      if subset is None or i in subset:
        e=E[i]
        if not used.intersection(e):used.update(e)
    return used
def desc(E,pi,start,L):
    def walk(i,k):
      if k==L:return True
      return any(pi[j]<pi[i] and E[i].intersection(E[j]) and walk(j,k+1) for j in range(len(E)))
    return any(walk(i,1) for i in start)
def ball(E,start,L):
    got=set(start);new=set(start)
    for k in range(1,L):
      new={j for i in new for j in range(len(E)) if E[i].intersection(E[j])}-got
      got|=new
    return got
edges=[set(T) for T in combinations(range(5),3)]
priority=0
for m in range(1,5):
  for E in combinations(edges,m):
    st={i for i,e in enumerate(E) if 0 in e}
    for order in permutations(range(m)):
      pi={j:i for i,j in enumerate(order)}
      true=0 in greedy(E,order)
      for L in range(2,5):
        if not desc(E,pi,st,L):
          assert true==(0 in greedy(E,order,ball(E,st,L)))
          priority+=1
# Exact weighted self-adjoint T and L2 Schur bound on a finite type surrogate.
types=list(product(range(3),range(2)))
mass={t:F(1+t[0]+2*t[1],3) for t in types}
W={t:F(1+sum((i+1)*(j+2) for i,j in enumerate(t)),17) for t in product(range(2),repeat=3)}
T={(c,i):{(j,k):sum(w for t,w in W.items() if t[c]==i and t[j]==k)/mass[(c,i)] if c!=j else F(0) for j,k in types} for c,i in types}
assert all(mass[u]*T[u][v]==mass[v]*T[v][u] for u,v in product(types,repeat=2))
row=max(sum(M.values()) for M in T.values())
spectral=0
for vals in product([-2,0,3],repeat=6):
    f=dict(zip(types,vals))
    Tf={u:sum(T[u][v]*f[v] for v in types) for u in types}
    assert sum(mass[u]*Tf[u]**2 for u in types)<=row**2*sum(mass[u]*f[u]**2 for u in types)
    spectral+=1
# Simple homogeneous ODE numerical control.
ode=0
for lam in [.01,.1,.5,1.,3.,10.]:
    N=20000;h=1/N;y=1.
    def f(y):return -lam*y**3
    for i in range(N):
      a=f(y);b=f(y+h*a/2);c=f(y+h*b/2);d=f(y+h*c)
      y+=h*(a+2*b+2*c+d)/6
    assert abs(y-1/sqrt(1+2*lam))<1e-10 and 0<y<=1
    ode+=1
print("MATCH",paths,priority,spectral,ode)
