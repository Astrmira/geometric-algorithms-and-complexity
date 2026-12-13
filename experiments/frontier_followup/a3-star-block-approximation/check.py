from fractions import Fraction as F
from itertools import combinations
from functools import lru_cache
P=[(0,0),(93,0),(30,1001),(33,1001),(-860,507),(-855,507),(-857,-505),(-857,-512),(26,-992),(40,-998)]
n=len(P); d=[[sum((a-b)**2 for a,b in zip(p,q)) for q in P] for p in P]
near=[min(d[i][j] for j in range(n) if j!=i) for i in range(n)]
E=list(combinations(range(n),2)); M={(i,j) for i,j in E if d[i][j] in (near[i],near[j])}
C=[[{k for k in range(n) if d[j][k]<d[i][k]} for j in range(n)] for i in range(n)]
U=[set(range(n))-{i}-set().union(*(C[i][a+b-i] for a,b in M if i in (a,b))) for i in range(n)]
def r(i,U):
    return next(k for k in range(5) if any(U<=set().union(*(C[i][j] for j in e)) for e in combinations(range(n),k)))
R=[r(i,U[i]) for i in range(n)]
assert R==[4,0,1,1,0,1,1,1,1,0]
B=[(a,b) for a,b in E if (a,b) not in M and all(r(i,U[i]-C[i][a+b-i])==R[i]-1 for i in (a,b))]
assert B and all(set(e)&set(f) for e,f in combinations(B,2))
stars=[e for e in combinations([j for j in range(1,n) if (0,j) not in M and r(j,U[j]-C[j][0])==R[j]-1],5) if U[0]<=set().union(*(C[0][j] for j in e))]
assert stars==[(2,3,5,6,8),(2,3,5,7,8),(2,5,6,7,8),(3,5,6,7,8)]
rows=[(i,t) for i in range(n) for t in U[i]]
col={e:sum(1<<k for k,(i,t) in enumerate(rows) if i in e and t in C[i][sum(e)-i]) for e in E if e not in M}
@lru_cache(None)
def opt(mask):
    if not mask:
        return 0
    first=mask&-mask
    return 1+min(opt(mask&~z) for z in col.values() if z&first)
assert len(M)==5 and opt((1<<len(rows))-1)==6
x,z,u=F(29,173),F(35,173),F(2,173)
assert F(9,2)*z==1-x/2-u/2 and 6*z==7*x+F(7,2)*u and 14*u==1-5*x
assert 6*(2-z)/(7-z)==F(311,196)<F(27,17)
print('Exact active five-star, residual optimum 6, baseline match 1, LP certificate 311/196')
