"""Exact finite regressions for slope-strips.md; needs uniform_strips.py."""
from fractions import Fraction as Q
from itertools import combinations_with_replacement as combinations, product
from uniform_strips import solve, vertices


def powers():
    # a,b,c,f,rho with p=2+rho. Each row is an affine form >= 0.
    common = [
        (1,0,0,0,0,0), (-2,0,0,0,0,1), (0,-1,0,0,0,1),
        (0,1,-1,0,0,0), (-1,0,1,-1,0,0), (0,0,0,1,0,0),
        (0,0,0,0,3,-1), (0,0,0,0,-2,1),
    ]
    Drows = [(4,0,0,0), (2,1,0,0), (0,2,0,-1)]
    for i, Drow in enumerate(Drows):
        base = common + [tuple(a-b for a,b in zip(Drow, row))+(0,0)
                         for row in Drows if row != Drow]
        da,db,dc,df = Drow
        base += [(da,db,dc-1,df+1,-1,-1),
                 (da-4,db,dc,df+2,-1,0),
                 (da,db-2,dc,df+2,-1,0)]
        early = vertices(base)
        assert early
        for a,b,c,f,rho in early:
            D = max(4*a, 2*a+b, 2*b-f)
            cost = c + 2 + rho - D
            assert cost >= (Q(1,2)+3*rho/2 if i<2 else 3*rho)
            assert cost > 1 or rho == Q(1,3)
        late = vertices(base + [(0,0,-1,-1,0,1)])
        assert late
        tight = 0
        for a,b,c,f,rho in late:
            if i < 2:
                j = (Q(1,2)-a+2*f/3)/2
                gaps = [j, 2*f-3*j, 2*a+2*j-1, 2*a+f-1]
            else:
                j = (Q(1,2)-rho+2*f/3)/2
                g = 1-c-f
                assert b-a >= 2*rho and 0 <= g <= 1-2*rho
                gaps = [j, 2*f-3*j, f-g, c+2*f-1, b-a+f-1,
                        b-c-a, b-g+3*j-1, b+j-1, b-g+2*f-1,
                        b-g-2*a, b-g-c-a]
            assert min(gaps) >= 0
            if min(gaps) == 0:
                assert rho == Q(1,3)
                tight += 1
        print("D =",Drow,"vertices:",len(early),len(late),
              "late equalities confined to rho=1/3:",tight)


def pivots(A):
    # Row indices of a maximal independent submatrix.
    work = {}
    picks = []
    for i,row in enumerate(A):
        v = list(map(Q,row))
        for j,p in work.items():
            v = [x-v[j]*y for x,y in zip(v,p)]
        j = next((j for j,x in enumerate(v) if x),None)
        if j is not None:
            work[j] = [x/v[j] for x in v]
            picks.append(i)
    return picks


def equations(M):
    # M is [A1,A2,A3,B1,B2,B3]. Build 35 by 15 syzygy matrix
    # (L1,L2,L3) -> L1 Q23 - L2 Q13 + L3 Q12.
    tri = list(combinations(range(5),3))
    A = [[Q(0)]*15 for _ in tri]
    for h,(a,b) in enumerate([(1,2),(2,0),(0,1)]):
        for i,j,k in product(range(5),repeat=3):
            row = tri.index(tuple(sorted((i,j,k))))
            A[row][h*5+k] += M[a][i]*M[3+b][j] - M[b][i]*M[3+a][j]
    return A


def syzygy():
    basis = [[int(i==j) for j in range(5)] for i in range(5)]
    count = 0
    for cone,rev in product(range(2),repeat=2):
        z,t,l = (2,1,0) if rev else (0,1,2)
        # Coordinates 0,T,D,d,w; first-column anchors z,t.
        M = [basis[i] for i in [z,t,l if cone else 4,t,l,3]]
        A = equations(M)
        cols = [i for i in range(15) if i not in (z,t)]
        picks = pivots([[row[i] for i in cols] for row in A])
        assert len(picks) == len(pivots(A)) == 13
        for shift in (0,1,2):
            # An exact perturbed system; the pivot solutions must
            # recover the rows normalized by their two anchors.
            B = [[x+Q(shift*((7*i+3*j+i*j)%11-5),1000)
                  for j,x in enumerate(row)] for i,row in enumerate(M)]
            AB = equations(B)
            for h in (0,1):
                anchors = {z:1-h,t:h}
                V = [[AB[r][i] for i in cols] +
                     [sum(AB[r][i]*v for i,v in anchors.items())] for r in picks]
                ans = solve(V)
                assert ans is not None
                L = anchors | dict(zip(cols,ans))
                assert all(not sum(x*L[i] for i,x in enumerate(row)) for row in AB)
                # Diagonal changes of variables and unrelated quadric
                # normalizations give the same unscaled first form.
                weights = [Q(1), Q(3), Q(9), Q(5), Q(7)]
                scalars = [Q(11),Q(13),Q(17)]
                tri = list(combinations(range(5),3))
                W = [[x*weights[i]*weights[j]*weights[k]*scalars[m//5]/weights[m%5]
                      for m,x in enumerate(row)] for (i,j,k),row in zip(tri,AB)]
                vv = [[W[r][i] for i in cols] +
                      [sum(W[r][i]*v for i,v in anchors.items())] for r in picks]
                re = anchors | dict(zip(cols,solve(vv)))
                assert all(re[i] == L[i]*weights[i]/weights[(z,t)[h]] for i in range(5))
                count += 1
        print("cone",cone,"reversed",rev,"pivot rows (0-based):",picks)
    print("anchored syzygies, exact diagonal transport:",count)


def curvature():
    # Scaled model: A1=1, B1=T+e w, A2=T-e w, B2=D,
    # A3=w, B3=d. True chart D=T^2+e^2 w^2, F1=d-(T+e w)w.
    # At fixed T the d-curvature is 2e, at fixed slope r it is 0.
    # At fixed slope the chart still contributes 4e^2 curvature.
    n = 0
    for e,t,w,h in product((Q(1,8),Q(1,128)),(Q(1),Q(5,4)),
                           (Q(2),Q(-1)),(Q(1,8),Q(1,2))):
        def diff(F):
            return (F(w+h)-2*F(w)+F(w-h))/h**2
        assert diff(lambda z:(t+e*z)*z)==2*e
        assert diff(lambda z:t*z)==0
        assert diff(lambda z:(t-e*z)**2+e**2*z**2)==4*e**2
        n += 1
    print("fixed-coordinate versus fixed-slope second differences:",n)


if __name__ == "__main__":
    powers()
    syzygy()
    curvature()
