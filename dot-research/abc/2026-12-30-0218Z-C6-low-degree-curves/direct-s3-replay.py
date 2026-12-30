
import sympy as sp,json
from fractions import Fraction as F
from itertools import combinations
from math import lcm,gcd
t=sp.symbols('t')
def numer(f):return sp.Poly(sp.fraction(sp.cancel(f))[0],t,domain=sp.QQ)
def denom(f):return sp.Poly(sp.fraction(sp.cancel(f))[1],t,domain=sp.QQ)
def toF(x):return F(int(sp.numer(x)),int(sp.denom(x)))
def introw(r):
    d=lcm(*(x.denominator for x in r));q=[int(x*d) for x in r];g=gcd(*q);return [x//g for x in q]
def det(A):
    M=[r[:] for r in A];n=len(M);sg=1;d=1
    for i in range(n-1):
        j=next((j for j in range(i,n) if M[j][i]),None)
        if j is None:return 0
        if j!=i:M[i],M[j]=M[j],M[i];sg=-sg
        p=M[i][i]
        for j in range(i+1,n):
            for k in range(i+1,n):
                z=M[j][k]*p-M[j][i]*M[i][k]
                assert z%d==0;M[j][k]=z//d
            M[j][i]=0
        d=p
    return sg*M[-1][-1]
def sg(x):return (x>0)-(x<0)
curves=[(t,t*t,t**3),(t*t-1,t**3-t,t**4+t),(t**3-t,t**4-2*t*t+t,t**5+t*t),(t/(1+t*t),t*t/(1-t),(t**3+1)/(t*t+2))]
out=[]
for z,P in enumerate(curves):
    R=sp.cancel(1+sum(x*x for x in P))
    U=[sp.cancel(2*x/R) for x in P]+[sp.cancel((R-2)/R)]
    assert sp.cancel(sum(x*x for x in U)-1)==0
    D=max(max(numer(x).degree(),denom(x).degree()) for x in U)
    Q=sp.lcm(sp.lcm(denom(U[0]),denom(U[1])),sp.lcm(denom(U[2]),denom(U[3])))
    E=max([Q.degree()]+[sp.Poly(sp.cancel(x*Q.as_expr()),t).degree() for x in U]);assert E<=4*D
    Pnum=[sp.Poly(sp.cancel(x*Q.as_expr()),t,domain=sp.QQ) for x in U]
    # Numerators of derivatives over Q^(r+1), recursively exact.
    N=[Pnum]
    for r in range(1,5):
        N.append([p.diff()*Q-r*p*Q.diff() for p in N[-1]])
    W=[]
    for k in range(1,5):
        M=sp.Matrix([[N[r][j].as_expr() for j in range(k)] for r in range(1,k+1)])
        p=sp.Poly(M.det(method='domain-ge'),t,domain=sp.QQ);assert not p.is_zero
        assert p.degree()<=E*k*(k+3)//2
        W.append(p)
    critical=Q
    for p in W:critical*=p
    critical=critical.sqf_part();ints=critical.intervals(eps=sp.Rational(1,10**9))
    assert len(ints)<=31*E
    groups={};excluded=0
    for i in range(-24,25):
        v=sp.Rational(i,8)+sp.Rational(1,101)
        if critical.eval(v)==0 or any(a<=v<=b for (a,b),m in ints):excluded+=1;continue
        k=sum(int(bool(b<v)) for (a,b),m in ints)
        x=tuple(toF(p.subs(t,v)) for p in U);assert sum(y*y for y in x)==1
        groups.setdefault(k,[]).append(introw((*x,F(1))))
    checks=0
    for G in groups.values():
        orient={sg(det([G[i] for i in T])) for T in combinations(range(len(G)),5)}
        assert len(orient)<=1 and 0 not in orient
        checks+=len(list(combinations(G,5)))
    G=max(groups.values(),key=len)[:13];n=len(G);assert n>=5
    F0=set();supports=0
    for T in combinations(range(n),4):
        a=[det([G[i] for i in T+(j,)]) for j in range(n) if j not in T]
        assert all(a);supports+=len(a)
        if len({sg(v) for v in a})==1:F0.add(T)
    # Literal cyclic4 facet classification by two disjoint adjacent pairs.
    pairs=[{i,(i+1)%n} for i in range(n)]
    F1={tuple(sorted(a|b)) for a,b in combinations(pairs,2) if not a&b}
    assert F0==F1
    I=set(range(0,n-1,2));assert len(I)==n//2
    assert all(not set(T)<=I for T in F0)
    out.append(dict(curve=z,D=D,E=E,wronskian_degrees=[p.degree() for p in W],
       critical_real_roots=len(ints),excluded=excluded,samples=sum(map(len,groups.values())),arcs=len(groups),
       arc_minor_checks=checks,largest_arc_representative=n,literal_facets=len(F0),support_signs=supports,independent=len(I)))
print(json.dumps(out,indent=2))
