"""Exact checks for the unbudgeted cover SoS rank in note 46."""

from fractions import Fraction as Q
from itertools import product
from math import comb, isqrt, prod

BASE = ((10, 0), (6, 8), (-2, 10), (-9, 4), (-9, -4), (-2, -10), (6, -8))


def require(ok, message):
    if not ok:
        raise ValueError(message)


def check_geometry(m):
    scale = 100*(m+1)
    points = [(scale*x+a, scale*y, i) for i, (x, y) in enumerate(BASE)
              for a in range(1, m+1)]
    require(len({p[:2] for p in points}) == 7*m, "duplicate site")
    for x, y, i in points:
        norm = x*x+y*y
        for u, v, j in points:
            delta = 2*(x*u+y*v)-norm
            require(delta != 0 and (delta > 0) == ((j-i) % 7 in (0, 1, 6)),
                    "incorrect strict comparison")
    for size in (2, 3):
        covers = any(all(any((j-i) % 7 in (0, 1, 6) for i in choice)
                         for j in range(7)) for choice in product(range(7), repeat=size))
        require(covers == (size == 3), "integer optimum")


def lower_certificate(nodes, full=False):
    """Use the seven equal groups with uniform conditional subset sizes."""
    t, m = len(nodes), max(nodes)
    require(3*m > 2*t and len(set(nodes)) == t and min(nodes) > 0, "rank or nodes")
    lam = [prod((Q(x, x-y) for x in nodes if x != y), start=Q(1)) for y in nodes]
    length = sum(map(abs, lam))
    weights = [length*abs(l)/(3*y-1) for l, y in zip(lam, nodes)]
    mass0 = 1/(1+sum(weights))
    require(0 < mass0 < 1 and all(w > 0 for w in weights), "probabilities")
    for i in range(t):
        require(sum(l*x**i for l, x in zip(lam, nodes)) == int(i == 0), "interpolation")

    # Localizing the empty assignment gives -f(0)^2. On positive nodes the
    # covering surplus is exactly 3*q-1. Check the residual Gram matrix as
    # a sum of signed pairwise difference squares after interpolation.
    gram = [[Q(0)]*t for _ in range(t)]
    for i in range(t):
        for j in range(i):
            gram[i][i] += abs(lam[i]*lam[j])
            gram[j][j] += abs(lam[i]*lam[j])
            gram[i][j] = gram[j][i] = -lam[i]*lam[j]
    for i, x in enumerate(nodes):
        for j in range(t):
            want = (weights[i]*(3*x-1) if i == j else 0)-lam[i]*lam[j]
            require(gram[i][j] == want, "localizing matrix")
    cost = 7*mass0*sum(w*x for w, x in zip(weights, nodes))
    require(cost == Q(7, 3)*(1+mass0*(length**2-1)) < 3, "objective gap")
    if full:
        check_geometry(m)
        # All multiplicity patterns of a monomial on the seven groups.
        def check_monomials(parts, left):
            if len(parts) < 7:
                for i in range(left+1):
                    check_monomials(parts+(i,), left-i)
                return
            values = [prod(Q(comb(q, h), comb(m, h)) for h in parts) for q in nodes]
            require(sum(x*y for x, y in zip(values, lam)) == int(not any(parts)),
                    "conditional moment")
        check_monomials((), t-1)
        print(f"degree={2*t}, n={7*m}, exact feasible cost={cost} < 3")
    return cost


# Small polynomial checks for the upper bound. Coefficients are in ascending order.
def add(a, b, sign=1):
    out = list(a) + [Q(0)]*max(0, len(b)-len(a))
    for i, x in enumerate(b):
        out[i] += sign*x
    return out


def mul(a, b):
    out = [Q(0)]*(len(a)+len(b)-1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            out[i+j] += x*y
    return out


def value(a, x):
    out = 0
    for c in reversed(a):
        out = out*x+c
    return out


def divide_root(a, root):
    b = [Q(0)]*(len(a)-1)
    y = a[-1]
    for i in range(len(b)-1, -1, -1):
        b[i] = y
        y = root*y+a[i]
    require(y == 0, "nonzero remainder")
    return b


def upper_certificate(n, k):
    # At powers of two all filter exponents are integers without rounding.
    require(k < n and k.bit_count() == 1, "sample parameters")
    residual = [Q(-k), Q(1)]
    degree = 0
    for j in range(k):
        q = [Q(1)]
        for b in range(1, k-j+1):
            q = mul(q, [Q(j+b, b), Q(-1, b)])
        for i in range(k.bit_length()):
            a = 1 << i
            m = isqrt((4*n-1)//a)+1
            power = 4*a*(k.bit_length()-i)
            z = [Q(n+2*j, n), Q(-2, n)]
            prev, cur = [Q(1)], z
            for _ in range(2, m+1):
                prev, cur = cur, add(mul([2*x for x in z], cur), prev, -1)
            filt = divide_root(add([Q(1)], cur, -1), j)
            filt = [x*Q(n, 2*m*m) for x in filt]
            require(value(filt, j) == 1, "filter at zero")
            for s in range(j+1, n+1):
                require(0 <= value(filt, s) <= min(1, Q(a, 4*(s-j))), "filter bound")
            for _ in range(power):
                q = mul(q, filt)
        degree = max(degree, len(q)-1+j)
        g = [Q(-j-1), Q(1)]
        for i in range(j):
            g = mul(g, [Q(-i, i+1), Q(1, i+1)])
        residual = add(residual, mul([Q(k-j)], mul(mul(q, q), g)), -1)
    quotient = residual
    for i in range(k+1):
        quotient = divide_root(quotient, i)
    for i in range(4*n+1):
        s = k+Q((n-k)*i, 4*n)
        require(value(quotient, s) >= 0, "negative residual quotient")
        require(value(quotient, s)*prod(s-j for j in range(k+1)) == value(residual, s),
                "factorization")
    print(f"n={n}, optimum={k}, maximum multiplier degree={degree}, polynomial checks passed")


if __name__ == "__main__":
    require(lower_certificate((1, 15, 48), True) == Q(419895, 141059), "degree six")
    require(lower_certificate((1, 25, 91, 170, 236, 260), True) < Q(2956, 1000),
            "degree twelve")
    for t in (1, 2, 3, 6, 12, 32):
        lower_certificate(tuple(1+64*j*j for j in range(t)))
    for n, k in ((3, 1), (5, 2), (9, 4)):
        upper_certificate(n, k)
