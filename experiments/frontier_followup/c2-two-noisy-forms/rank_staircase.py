"""Exact finite checks for rank-staircase.md. No dependencies."""
from collections import defaultdict
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement as pairs, product


def rank(rows):
    mat = [list(map(F, row)) for row in rows]
    i = 0
    for j in range(len(mat[0]) if mat else 0):
        k = next((k for k in range(i, len(mat)) if mat[k][j]), None)
        if k is None:
            continue
        mat[i], mat[k] = mat[k], mat[i]
        for k in range(i+1, len(mat)):
            c = mat[k][j] / mat[i][j]
            mat[k] = [x-c*y for x,y in zip(mat[k], mat[i])]
        i += 1
    return i


def grad(a,b):
    return tuple(a.count(i)-b.count(i) for i in range(5))


def tables():
    # D: only its two binomials have gradients in their span.
    d = [(0,2),(1,1),(2,4),(3,3)]
    base = [grad(*d[:2]),grad(*d[2:])]
    all_pairs = list(pairs(range(5),2))
    assert [(a,b) for a,b in combinations(all_pairs,2)
            if rank(base+[grad(a,b)]) == 2] == [tuple(d[:2]),tuple(d[2:])]
    # All cube faces used by our path / AP argument on a finite grid.
    n = path = ap = 0
    for triple in combinations([F(i,2) for i in range(-9,13) if i not in (0,2)],3):
        for u in triple:
            D = (0,1,u)+tuple(t for t in triple if t != u)
            n += 1
            assert len({x+y for x,y in pairs(D[:3],2)}) >= 5
            for k in (2,3):
                weights = defaultdict(list)
                for a,b in all_pairs:
                    if a < k:
                        weights[D[a]+D[b]].append((a,b))
                basis = [grad(cls[0],p)[2:] for cls in weights.values()
                         for p in cls[1:]]
                if k==2:
                    assert all(len(cls)<=2 for cls in weights.values())
                    assert rank(basis) == len(basis)
                    path += len(basis)==3
                else:
                    assert len(weights)>=7
                    if len(weights)==7:
                        assert len(basis)==5 and rank(basis)==3
                        gaps = {y-x for S in (D[:3],D)
                                for x,y in zip(sorted(S),sorted(S)[1:])}
                        assert len(gaps)==1
                        ap += 1
    assert path and ap
    print("D binomials in span: 2; grids / three edges / progressions:",n,path,ap)


def balances():
    # Powers of an infinitesimal gamma; non-strict versions of all inequalities.
    p=F(7,4)
    count=0
    for s in [F(i,24) for i in range(13)]:
        for w in [F(i,24) for i in range(25) if F(i,24)>=2*s]:
            for u in [F(i,24) for i in range(25) if s<=F(i,24)<=w]:
                assert F(3,2)-s-w >= 1-w
                if u<=F(3,4):
                    assert p-u-w >= 1-w
                else:
                    assert p+u-s-w >= 1
                count += 1
    print("power tuples, including boundary equalities:",count)


def ortho_blocks():
    # Full ambient order (1,t,L,y,z); use pairs for the 15 columns.
    cols=list(pairs(range(5),2))
    def row(*terms):
        out=[0]*15
        for idx,k in terms:
            out[cols.index(idx)] += k
        return out
    sphere=row(((0,2),1),((1,1),-1),((3,3),-1),((4,4),-1))
    block=[row((p,1)) for p in pairs(range(2,5),2)]
    for sigma in (0,F(1,101),1):
        assert rank([sphere]+block+[row(((1,3),1),((0,4),-sigma))])==8
    assert rank([sphere]+[row((p,1)) for p in cols if p!=(1,1)])==15
    print("independence modulo chart: full basis 14, moving block 7 incl. limit")


def lifted_score(x,h,j,coef,s):
    a,b,c,d,f=coef
    assert c>0
    t,y,z=s*x,s*s*h,s*s*j
    L=t*t+y*y+z*z
    D=1+L
    X=(2*t/D,2*y/D,2*z/D,(1-L)/D)
    assert sum(q*q for q in X)==1
    norm=(s*b,d,f,s*s*a-c)
    const=s*s*a+c
    value=(const+sum(q*r for q,r in zip(X,norm)))/2
    assert const-norm[-1]==2*c  # pole
    assert value*D/s**2==a+b*x+c*x*x+d*h+f*j+c*s*s*(h*h+j*j)
    W=(L,y,z)
    for r in W:
        assert abs(r)<=s**2*(1+x*x+h*h+j*j)
        assert abs(t*r)<=s**3*abs(x)*(1+x*x+h*h+j*j)
        assert all(abs(r*q)<=s**4*(1+x*x+h*h+j*j)**2 for q in W)
    return value


def lifts():
    s=F(1,4096)
    eps=F(1,256)
    ell=cub=hits=0
    for x,h in product(range(-3,4),repeat=2):
        for u,v in product(range(-2,3),repeat=2):
            score=(x-u)**2+3*(h-v)**2-F(7,2)
            coef=(u*u+3*v*v-F(7,2),-2*u,1,-6*v,3)
            value=lifted_score(x,h,h*h,coef,s)
            assert value*score>0 and abs(value)>s*s/4
            hits+=score<0
            ell+=1
        for a,b,c,g in product((-1,1),repeat=4):
            score=a+F(1,2)+b*x+c*x*x+g*x**3-h
            H=x*x+eps*h
            coef=(eps*(a+F(1,2)),eps*b,1+eps*c,-1,eps*g)
            raw=coef[0]+coef[1]*x+coef[2]*x*x-H+eps*g*x*H
            assert raw==eps*score+eps*eps*g*x*h
            assert (s*x)*(s*s*H)==s*(s*s*x*H)
            value=lifted_score(x,H,x*H,coef,s)
            assert value*score>0 and abs(value)>s*s*eps/4
            hits+=score<0
            cub+=1
    assert 0<hits<ell+cub
    print("ellipse / cubic / negative entries:",ell,cub,hits)


if __name__=="__main__":
    tables()
    balances()
    ortho_blocks()
    lifts()
