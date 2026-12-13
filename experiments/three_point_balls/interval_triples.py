"""Three-point nets from intervals of cluster indices, note 70.

Only rational arithmetic is used.  The series threshold is enclosed by
finite products and a geometric tail.  For the geometric check we construct
spheres from the two prescribed tangential derivatives, then test the
rounded sites directly by integer squared distances.
"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import ceil, floor, lcm

from lower import dot, require, trace
from tree_triples import curve, tangent


def log_bounds(x, n=18):
    """Bounds for log(x) for 1 < x <= 2 by the series for 2 atanh(z)."""
    z = (x-1)/(x+1)
    require(0 < z <= Q(1, 3), "bad logarithm argument")
    lo = sum(2*z**r/r for r in range(1, 2*n, 2))
    return lo, lo + 2*z**(2*n+1)/((2*n+1)*(1-z*z))


def enclose_root():
    left, right = Q("1.7764777566"), Q("1.7764777568")
    for b in (left, right):
        prod = Q(1)
        for r in range(1, 60, 2):
            prod *= 1+(b-1)/(b*(b**r-1))
        tail = b**(-61)/(1-b**(-2))
        if b == left:
            require(prod > b, "wrong lower bound on root")
        else:
            require(prod/(1-tail) < b, "wrong upper bound on root")
    l2, u2 = log_bounds(Q(2))
    require(log_bounds(left)[0] > Q(".82901962")*u2, "lower coefficient")
    require(log_bounds(right)[1] < Q(".82901963")*l2, "upper coefficient")
    print("0.82901962 < log2(b*) < 0.82901963")


def dyadic(m):
    """Entries (t, lower root, upper root, inner endpoints) at each i."""
    rows = []
    for i in range(m):
        entries = []
        t = 1
        while i+2*t <= m:
            entries.append((t, t-Q(1, 2), 2*t-Q(1, 2), t, 2*t-1))
            t *= 2
        rows.append(entries)
    return rows


def count_dyadic():
    for m in range(1, 513):
        k = m.bit_length()-1
        n = sum(2+len(row) for row in dyadic(m))
        require(n == (m+1)*(k+2)-2**(k+1), "sample size")
    for g in range(1, 4097):
        require(sum(min(t, g-t+1) for t in (1 << h for h in range(g.bit_length())))
                == g, "gap charge")
    for m in range(1, 14):
        rows = dyadic(m)
        for mask in range(1 << m):
            cost = mask.bit_count()
            for i, row in enumerate(rows):
                if (mask >> i) & 1:
                    cost += sum(not ((mask >> (i+t)) & ((1 << t)-1))
                                for t, *_ in row)
            require(cost <= m, "dyadic support bound")
    n = sum(2+len(row) for row in dyadic(139))
    require(n == 1004, "thousand-site bound")
    print("dyadic counts: 512 sizes, 4096 gaps, 16382 supports, H_1000 >= 860")


def gap_check():
    """Count runs directly and by the odd-length start inequalities.

    Small parameters test the identities only.  They need not satisfy
    the large-period and large-initial-scale hypotheses of the theorem.
    """
    p, d = 3, Q(49, 40)
    b = d**p
    a, c = 1+Q(1, 100), b-Q(1, 100)
    grid = [[4*d**u*b**h for h in range(8)] for u in range(p)]
    checks = 0
    for u in range(p):
        for length in range(2, 90):
            direct = 0
            for x in range(ceil(a*length/(c-a))):
                row = grid[(u-x) % p]
                count = sum(x < a*t and c*t < x+length for t in row)
                direct += (count+1)//2
            by_runs = 0
            for v, row in enumerate(grid):
                for h, t in enumerate(row):
                    for last in row[h::2]:
                        lo = max(0 if h == 0 else ceil(a*t/b), floor(c*last-length)+1)
                        hi = ceil(a*t)
                        start = lo+(u-v-lo) % p
                        by_runs += max(0, (hi-start+p-1)//p)
            require(direct == by_runs, "mismatched run count")
            checks += 1
    print(f"shifted scales: {checks} exact gap counts")


def polymul(p, q):
    out = [0]*(len(p)+len(q)-1)
    for h, v in enumerate(p):
        for k, w in enumerate(q):
            out[h+k] += v*w
    return out


def base(i, j):
    s = i+j
    g = [i*j, -s, 1]
    poly = polymul(polymul(g, g), [1+3*s*s-2*i*j, 2*s, 1])
    require(poly[4:] == [1, 0, 1], "bad support coefficients")
    poly[2] -= 1
    return poly[:4]


def sphere(i, j, first, second, T):
    f = base(i, j)
    sig, th = first
    tau, ph = second
    h = polymul([i*j, -i-j, 1], [sig*j+tau*i, -sig-tau])
    g = [th*j-ph*i, ph-th, 0, 0]
    scale = 1/((j-i)*T**10)
    a = [z+v*scale/(j-i)-w*scale/T**10 for z, v, w in zip(f, h, g)]
    den = lcm(*(z.denominator for z in a))
    v = tuple(-int(z*den)*T**24 for z in a[1:])
    return 2*den, *v, dot(v, v)-4*den*int(a[0]*den)*T**48


def verify(rows, gamma, far=None):
    m = len(rows)
    D = ceil(1000*m/gamma)
    R = ceil(10000/gamma)
    levels = max(map(len, rows))
    T = D*D*R**(levels+1)
    x = {-1: 0, 0: 1, **{h: D*D*R**h for h in range(1, levels+1)}}
    par = [Q(i, D) for i in range(m)]
    labels = [range(-1, len(row)+1) for row in rows]
    index, points, vec = {}, [], {}
    for i, z in enumerate(par):
        o, u = curve(z), tangent(z)
        for h in labels[i]:
            v = (0, 0, 0)
            if h > 0:
                _, A, B, _, _ = rows[i][h-1]
                mid = z+Q(A+B, 2*D)
                w = Q(B-A, 2*D)
                r = tuple(a-b for a, b in zip(curve(mid), o))
                v = tuple(t*(1+w*w)*dot(u, u)/dot(r, r) for t in r)
            index[i, h] = len(points)
            vec[i, h] = v
            q = Q(x[h], T**10)
            points.append(tuple(floor(T**24*(a+q*b+q*q*c))
                                for a, b, c in zip(o, u, v)))
    require(len(set(points)) == len(points), "coincident sites")
    total = 0
    for i, j in combinations(range(m), 2):
        d = j-i
        special = [h for h, (*_, lo, hi) in enumerate(rows[i], 1) if lo <= d <= hi]
        distant = far is not None and d > far
        require(len(special) <= 1 and not (special and distant), "conflicting roles")
        f = base(par[i], par[j])
        slopes = {}
        for w in (i, j):
            u = tangent(par[w])
            grad = tuple(2*t+v for t, v in zip(curve(par[w]), f[1:]))
            prev = Q(0)
            for h in labels[w]:
                if h < 0:
                    continue
                s = x[h]*(dot(u, u)+dot(grad, vec[w, h]))
                slopes[w, h] = s
                if w == i and h in special:
                    require(s < 0, "exceptional slope")
                elif w == j or special or distant:
                    require(s > 16*prev, "ordinary slopes")
                    prev = s

        def one(w, h):
            if h < 0:
                return Q(1, 2), Q(1, 4)
            s = slopes[w, h]
            return 2*s, -3*x[h]*s/4

        def two(w, h):
            v = x[h]*slopes.get((w, h), 0)
            s = (x[h+1]*slopes[w, h+1]-v)/(x[h+1]-x[h])
            return s, v-x[h]*s+Q(1, 4)

        def check(first, second, left, right):
            nonlocal total
            expected = sorted([index[i, a] for a in left]+[index[j, b] for b in right])
            cert = sphere(par[i], par[j], first, second, T)
            require(trace(cert, points) == tuple(expected), f"bad trace {i,j,left,right}")
            total += 1

        check((-8*T, Q(1, 2)), two(j, -1), [-1], [-1, 0])
        if special:
            h, = special
            for a, b in product(range(-1, h), labels[j]):
                check(one(i, a), one(j, b), [a, h], [b])
        if distant:
            for a, b in product(labels[i][:-1], labels[j]):
                check(two(i, a), one(j, b), [a, a+1], [b])
            for a, b in product(labels[i], labels[j][:-1]):
                check(one(i, a), two(j, b), [a], [b, b+1])
    print(f"{m} clusters, {len(points)} sites, {total} strict traces, "
          f"{total*len(points)} integer comparisons")


if __name__ == "__main__":
    enclose_root()
    count_dyadic()
    gap_check()
    for m in (4, 8, 12):
        verify(dyadic(m), Q(1, 100*m*m))
    # Two slots in each cluster, with trimmed targets and distant pairs.
    b, eta = Q(9, 5), Q(1, 20)
    row = [(t, t, b*t, (1+eta)*t, (b-eta)*t) for t in (Q(2), 2*b)]
    verify([row]*9, eta/100, far=6)
