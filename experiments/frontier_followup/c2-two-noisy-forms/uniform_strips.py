"""Exact regressions for uniform-strips.md and exceptional-strips.md.

Run with Python 3 (standard library). Not a formal verification.
"""
from fractions import Fraction as Q
from itertools import combinations, product
from math import prod


def solve(rows):
    """Solve a square affine system; rows encode c.x + d = 0."""
    rows = [list(map(Q, row)) for row in rows]
    n = len(rows)
    for i in range(n):
        j = next((j for j in range(i, n) if rows[j][i]), None)
        if j is None:
            return None
        rows[i], rows[j] = rows[j], rows[i]
        rows[i] = [x / rows[i][i] for x in rows[i]]
        for j in range(n):
            if i != j:
                rows[j] = [x - rows[j][i]*y for x, y in zip(rows[j], rows[i])]
    return tuple(-r[-1] for r in rows)


def vertices(ineqs):
    """All vertices of a bounded polytope with inequalities c.x + d >= 0."""
    n = len(ineqs[0]) - 1
    vs = set()
    for subset in combinations(ineqs, n):
        x = solve(subset)
        if x is not None and all(sum(a*b for a, b in zip(row, x+(1,))) >= 0
                                 for row in ineqs):
            vs.add(x)
    return sorted(vs)


def powers():
    # Ordered coordinates (a,b,c,f,eps). Use relaxations: q=b-a is
    # its smallest allowed value in every lower bound where used.
    common = [
        (1,0,0,0,0,0), (-2,0,0,0,0,1), (0,-1,0,0,0,1),
        (0,1,-1,0,0,0), (-1,0,1,-1,0,0), (0,0,0,1,0,0),
        (0,0,0,0,1,0), (0,0,0,0,-14,1),
        (0,0,0,4,2,-1), (0,0,2,0,2,-1)
    ]
    Drows = [(4,0,0,0), (2,1,0,0), (0,2,0,-1)]
    counts = []
    for i, Drow in enumerate(Drows):
        base = common + [tuple(a-b for a,b in zip(Drow, row))+(0,0)
                         for row in Drows if row != Drow]
        da,db,dc,df = Drow
        base += [(2*da,2*db,2*dc-2,2*df+2,2,-3),
                 (2*da-8,2*db,2*dc,2*df+4,2,-1),
                 (2*da,2*db-4,2*dc,2*df+4,2,-1)]
        early = vertices(base)
        assert early
        for a,b,c,f,e in early:
            D = max(4*a, 2*a+b, 2*b-f)
            assert c + Q(5,2) - e - D > 1
            if i < 2:
                assert a >= Q(1,2)-e and c >= Q(3,4)-3*e/2
            else:
                assert b >= 1-e and f >= Q(1,2)-e
        # Only now impose c+f <= 1, using the cheap first move.
        late = vertices(base + [(0,0,-1,-1,0,1)])
        assert late
        for a,b,c,f,e in late:
            z = (e+(Q(1,4)-e/2)/3)/2
            if i < 2:
                j = z
                gaps = [f-3*j, 2*a+2*j-1, 2*a+f-1]
            else:
                j = 2*z
                q = b-a
                assert q >= 1-2*e and a <= 2*e
                gaps = [f-3*j, q+j-1, q+f-1]
                # Check each affine piece (the larger g is the worse).
                for g in (Q(0), 1-c-f):
                    assert g <= 2*e and 1-q+g <= 3*e
                    gaps.extend((q-g+2*j-1, q-g+f-1, f-g))
                assert c+2*f > 1 and q+f > 1
            # A linear functional is nonnegative on a polytope iff it
            # is so at all vertices. Check zeros occur only at endpoint.
            assert min(gaps) >= 0
            if min(gaps) == 0:
                assert e == Q(1,14)
        counts.append((len(early),len(late)))
    print("exact power polytopes, vertices before/after cheap move:", counts)


def jet(t, order, p):
    return Q(prod(p-r for r in range(order))) * t**(p-order)


def frames():
    n = 0
    for t in (Q(1,4),Q(2,3),Q(1),Q(5,4),Q(7)):
        for reverse in (False,True):
            for cone in (False,True):
                exps = [0,1,2]+([-1 if reverse else 3] if cone else [])
                frame = [[jet(t,i,p) for p in exps]+[Q(0)]*(5-len(exps))
                         for i in range(len(exps))]
                if cone:
                    frame.append([0,0,0,0,1])
                else:
                    frame.extend([[0,0,0,jet(t,i,-1 if reverse else 1),int(i==0)]
                                  for i in (0,1)])
                assert solve([row+[0] for row in frame]) == (Q(0),)*5
                n += 1
    print("five-dimensional limiting jet frames:", n)


def mixed():
    # First column (A,B), third (C,D): mixed coefficients of AD-BC
    # recover both entries of the w column, up to small errors.
    def det(x,y):
        return x[0]*y[1]-x[1]*y[0]
    n = 0
    for level in (2,4,8,16):
        e = Q(1,2**level)
        for a,b,c,d in product((-1,0,1),repeat=4):
            v = (e*a,e*b)
            y = (Q(c,4),Q(d,4))
            m = [(1,e/2),(e/3,1)]
            mixed = [det(x,y)+det(v,z)+e**2*s
                     for x,z,s in zip(m,[(1,-1),(-1,0)],(a,b))]
            G = max(map(abs,mixed))
            assert max(map(abs,y)) <= 6*(G+e)
            assert abs(det(v,y)+e**2) <= 13*e*(G+e)
            n += 1
    print("mixed determinant inequalities:", n)


def strip_thinning():
    # All choices of one bad tile per column on four tiles; give a
    # column one private mark on each non-bad tile. In the permutation
    # cases deletion of the union destroys every mark.
    n = wipeout = 0
    for bad in product(range(4),repeat=4):
        marks = [(i,t) for i in range(4) for t in range(4) if t != bad[i]]
        if all(t in bad for i,t in marks):
            wipeout += 1
        sizes = []
        for bits in product((0,1),repeat=4):
            kept = [(i,t) for i,t in marks if bits[t] and not bits[bad[i]]]
            assert all(t != bad[j] for i,t in kept for j,s in kept)
            sizes.append(len(kept))
        assert Q(sum(sizes),len(sizes)) == Q(len(marks),4)
        n += len(sizes)
    assert wipeout == 24
    print("strip masks:",n,"union-deletion wipeouts:",wipeout)


if __name__ == "__main__":
    powers()
    frames()
    mixed()
    strip_thinning()
