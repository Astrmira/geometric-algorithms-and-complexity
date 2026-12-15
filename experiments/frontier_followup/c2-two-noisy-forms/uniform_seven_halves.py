"""Exact regressions for uniform-seven-halves.md. Standard library only."""
from collections import defaultdict, Counter
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement as multisets, product


def rank(rows):
    a=[list(map(F,row)) for row in rows]
    i=0
    for j in range(len(a[0])):
        pick=next((k for k in range(i,len(a)) if a[k][j]),None)
        if pick is None:
            continue
        a[i],a[pick]=a[pick],a[i]
        a[i]=[x/a[i][j] for x in a[i]]
        for k in range(i+1,len(a)):
            if a[k][j]:
                a[k]=[x-a[k][j]*y for x,y in zip(a[k],a[i])]
        i+=1
    return i


def diff(a,b):
    return tuple(x-y for x,y in zip(a,b))


def grad(pair):
    return tuple(pair.count(i) for i in range(5))


coords=range(5)
pairs=list(multisets(coords,2))
base=diff(grad((0,2)),grad((1,1)))


def normalized(row):
    """Equality coeffs on P,Q,1, excluding distinctness violations."""
    v=(row[3],row[4],row[1]+2*row[2])
    return next((tuple(F(x,y) for x in v) for y in v if y),None)


def classify():
    # A binomial relation gives a line; rank two means a common line.
    bad=set(normalized(diff(grad((a,)),grad((b,)))) for a,b in combinations(coords,2))
    byline=defaultdict(list)
    for a,b in combinations(pairs,2):
        row=diff(grad(a),grad(b))
        line=normalized(row)
        if line and line not in bad and (line[0] or line[1]):
            byline[line].append(row)
    good=set()
    for line,rows in byline.items():
        assert rank([base]+rows)==2
        # For a fixed line, record all ties among the fifteen monomials,
        # not just a spanning list of gradients.
        classes=defaultdict(list)
        a,b,c=line
        for i,j in pairs:
            v=grad((i,j))
            h=(v[3],v[4],v[1]+2*v[2])
            pivot=h[0] if a else h[1]
            classes[tuple(x-pivot*y for x,y in zip(h,line))].append((i,j))
        n=sum(len(val)-1 for val in classes.values())
        if n>=3:
            assert n==3
            good.add(line)
    assert good=={(1,0,-3),(1,0,1),(0,1,-3),(0,1,1),(1,-1,1),(1,-1,-1)}
    print('binomial rank-two lines:',len(good))

    # A triple weight contains the midpoint square and two disjoint pairs.
    symmetric=set()
    for a,b,c in combinations(pairs,3):
        if len(set(a+b+c))!=5:
            continue
        r,s=diff(grad(a),grad(b)),diff(grad(a),grad(c))
        if rank([base,r,s])!=3:
            continue  # triple is the base weight or inconsistent
        A,B,C=normalized(r)
        D,E,G=normalized(s)
        det=A*E-B*D
        if not det:
            continue
        P,Q=(B*G-C*E)/det,(C*D-A*G)/det
        if len({0,1,2,P,Q})==5:
            symmetric.add((P,Q))
    assert symmetric==set((p,q) for x,y in ((3,F(3,2)),(3,4))
                          for a,b in ((x,y),(2-x,2-y)) for p,q in ((a,b),(b,a)))
    genuine=[]
    for P,Q in sorted(symmetric):
        classes=defaultdict(list)
        vals=(0,1,2,P,Q)
        for i,j in pairs:
            classes[vals[i]+vals[j]].append((i,j))
        a,b,c=next(group for group in classes.values() if len(group)==3)
        for w,group in classes.items():
            if len(group)!=2 or w==2:
                continue
            row=diff(*map(grad,group))
            assert rank([base,row])==2
            # A binomial in the triple in the span precludes a genuine
            # trinomial because the entire 2D triple space is not in it.
            rs=[diff(grad(i),grad(j)) for i,j in combinations((a,b,c),2)]
            assert rank([base,row]+rs)>2
            if any(rank([base,row,r])==2 for r in rs):
                continue
            # The middle monomial after sorting by exponents is the
            # second-outer pair, which need not be second lexicographically.
            central=(vals[a[0]]+vals[a[1]])/2
            outer,mid,square=sorted((a,b,c),key=lambda j:abs(vals[j[0]]-central),reverse=True)
            tri=tuple(x-2*y+z for x,y,z in zip(grad(outer),grad(mid),grad(square)))
            assert rank([base,row,tri])==2
            assert sorted((P,Q)) in ([3,4],[-2,-1])
            assert w in (6,-2)
            genuine.append((P,Q))
    assert len(genuine)==4
    print('symmetric pairs:',len(symmetric),'genuine double cases:',len(genuine))


def add(a,b):
    return (a[0]+b[0],a[1]+b[1])


def minors(cone):
    # Differentiate ordered minors as a 45 by 30 linear map.
    M=(0,1,2,1,2,3) if cone else (0,1,3,1,2,4)
    ix=list(combinations(range(3),2))
    step=[]
    for slot,new in product(range(6),coords):
        row=Counter()
        for k,(i,j) in enumerate(ix):
            for a,b,c in ((i,j+3,1),(j,i+3,-1)):
                if slot in (a,b):
                    other=M[b if a==slot else a]
                    row[k,tuple(sorted((new,other)))]+=c
        step.append([row[q] for q in product(range(3),pairs)])
    assert rank(step)==27

    exps=[(0,0),(1,0),(2,0)]+([(3,0),(0,1)] if cone else [(0,1),(1,1)])
    sig=[exps[M[j]] for j in (2,1,0)]
    support=[add(sig[k],add(exps[i],exps[j])) for k in range(3) for i,j in pairs]
    expected={(a,b) for b in range(3 if cone else 4)
              for a in range(1+(8-3*b if cone else 5-b))}
    assert len(expected)==18 and expected==set(support)
    for v in step:
        out=Counter()
        for i,(m,val) in enumerate(zip(support,v)):
            out[m]+=val*(-1 if i//len(pairs)==1 else 1)
        assert not any(out.values())
    # Connectivity of degree-three monomials under minor moves.
    cubics=list(multisets(coords,3))
    edges=[]
    for i,j in ix:
        for k in coords:
            a=tuple(sorted((M[i],M[j+3],k)))
            b=tuple(sorted((M[j],M[i+3],k)))
            edges.append([int(c==a)-int(c==b) for c in cubics])
    assert rank(edges)==13
    print('cone' if cone else 'scroll','minor tangent 27, visible ranks 18 and 13')


def balances():
    for t,z in product(range(-5,6),repeat=2):
        assert t*t*(2*t*z-t**4)-z*z==-(z-t**3)**2
    for d in range(3):  # z^3 leading coefficient t^d
        for q in range(-10,11):
            if 0<=d+3*q<=5:
                assert q in (0,1)
    # m <= gamma^((p-2)/2) sqrt(s*u), with h^2 ~ gamma^p*s/(u*m^2).
    # Exponents on gamma,s,u in m*h^(1/4) after substitution.
    p=F(7,2)
    assert F(3,4)*(p-2)/2+p/8==1
    assert F(3,8)+F(1,8)==F(1,2)
    assert F(3,8)-F(1,8)==F(1,4)
    print('double restriction, triple exclusion and final powers: 1, 1/2, 1/4')


if __name__=='__main__':
    classify()
    minors(True)
    minors(False)
    balances()
