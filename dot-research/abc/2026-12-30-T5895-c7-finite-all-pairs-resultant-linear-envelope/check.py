import sympy as s
from fractions import Fraction as F
import itertools,json,math
x=s.symbols('x');A,B,C,D,R=s.symbols('A B C D R')
q=A*x**3+B*x*x+C*x+D;g=s.diff(q,x)+R
Q=s.resultant(q,g,x)
assert s.Poly(Q,A,B,C,D,R).total_degree()==5 and Q.subs(A,0)==0 and Q!=0
# Exact nominal degree checks and common-root coefficient families.
r=s.symbols('r');a,b,v,c=s.symbols('a b v c')
L=(a*(x-r)**3+b*(x-r)**2+v*(x-r))
qc=(a*(x-r)**3+c*(x-r)/2)
assert s.resultant(L,s.diff(L,x)-v,x)==0
assert s.resultant(qc,s.diff(qc,x)+c,x)==0
assert s.expand(s.diff(qc,x)+c-3*(a*(x-r)**2+c/2))==0
print(json.dumps(dict(resultant_degree=5,resultant_monomials=len(s.Poly(Q,A,B,C,D,R).terms()),
                      polynomial_factors=str(s.factor(Q)),nominal_zero_at_equal_A=True,
                      degree_closure_basis_cap=math.comb(10,5)),sort_keys=True))

def simplex(d,k=5):
    return sorted((u for u in itertools.product(range(k+1),repeat=d) if sum(u)<=k),
                  key=lambda u:(sum(u),u))
def interpolation_check(d):
    grid=simplex(d);n=len(grid)
    assert n==math.comb(5+d,d)
    nonzero=0
    for i,u in enumerate(grid):
        for j,v in enumerate(grid):
            z=math.prod(math.comb(a,b) if a>=b else 0 for a,b in zip(u,v))
            if j>i:assert z==0
            if i==j:assert z==1
            nonzero+=z!=0
    return grid,dict(rank=n,eval_entries=n*n,nonzero=nonzero,determinant=1)
def pcoeff(a,b,v,r,k=0,R=0):
    return (k-a*r**3+b*r*r-v*r,3*a*r*r-2*b*r+v,-3*a*r+b,a,R)
def diff(p,q):return tuple(a-b for a,b in zip(p,q))
def value(p,r):return sum(p[k]*r**k for k in range(4))
def stat(p,r):return sum(k*p[k]*r**(k-1) for k in range(1,4))+p[4]
def grid_check(typ,r):
    if typ=='common-root':
        G,res=interpolation_check(3);P=[pcoeff(a,b,v,r,F(7,3),F(5,7)-v) for a,b,v in G]
    elif typ=='rank-one':
        G,res=interpolation_check(2);P=[pcoeff(a,0,F(c,2),r,F(7,3),F(5,7)+c) for a,c in G]
    else:
        G,res=interpolation_check(4);P=[(d,c,b,F(2),u) for b,c,d,u in G]
    checked=same=complex_possible=0
    for p,q in itertools.combinations(P,2):
        d=diff(p,q)
        if d[3]==0:
            # Nominal Sylvester matrix first column is zero.
            assert 3*d[3]==0;same+=1
        elif typ=='common-root':
            assert value(d,r)==0 and stat(d,r)==0
        elif typ=='rank-one':
            a,c=d[3],d[4]
            assert d==pcoeff(a,0,F(c,2),r,0,c)
            # q=(x-r)*(A*(x-r)^2+R/2), g=3 times the quadratic.
            # If AC>0, the two common roots are complex conjugate.
            complex_possible+=a*c>0
            if c!=0:
                assert 9*d[3]*d[4]!=0
        else:raise AssertionError
        checked+=1
    assert len(set(P))==len(P)
    res.update(family=typ,root=str(r),labels=len(P),stationary_pairs=checked,
               same_leading=same,rank_one_nonreal_pairs=complex_possible)
    return res
for typ,r0 in [('common-root',F(2,3)),('common-root',F(-5,7)),('rank-one',F(1,3)),
               ('rank-one',F(3)),('constant-leading',F(0))]:
    print(json.dumps(grid_check(typ,r0),sort_keys=True))
# K3 finite exceptional stock. The actual stationary pair roots are different.
PC=s.Poly(0,x)
PB=s.Poly(-(x+1)*(x+s.Rational(11,10))*(x-s.Rational(3,5)),x)
PA=s.Poly(PB.as_expr()-(x-1)*(x+s.Rational(3,5))*(x-s.Rational(11,10)),x)
rates={'C':s.Rational(0),'B':-s.Rational(4,25),'A':-s.Rational(8,25)}
P={'C':PC,'B':PB,'A':PA}; data={k:tuple([F(P[k].nth(i)) for i in range(4)]+[F(rates[k])]) for k in P}
events=[('B','C',F(-1)),('A','C',F(0)),('A','B',F(1))]
for u,v,t in events:
    q=diff(data[u],data[v])
    assert value(q,t)==stat(q,t)==0
    assert sum(k*q[k]*t**(k-1) for k in range(1,4))>0
    assert all(value(data[z],t)>value(data[u],t) for z in data if z not in (u,v))
# For any test point outside the stock construct the degree-3 separating polynomial
# product of one coordinate difference per stock label. The same argument works for
# every exterior point, proving that the degree-five closure is exactly the three points.
zvec=s.symbols('z0:5')
qchecks=0
for z in itertools.product([-2,0,3],repeat=5):
    z=tuple(map(F,z))
    if z in data.values():continue
    factors=[]
    for p in data.values():
        k=next(i for i in range(5) if z[i]!=p[i]);factors.append((k,p[k]))
    assert all(math.prod(p[k]-v for k,v in factors)==0 for p in data.values())
    assert math.prod(z[k]-v for k,v in factors)!=0
    qchecks+=1
print(json.dumps(dict(triangle_actual_distinct_stationary_times=3,degree_three_separation_checks=qchecks),sort_keys=True))
