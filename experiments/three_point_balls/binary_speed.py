"""Exact checks for the two-state path recurrence and constant in note 101."""

from collections import Counter
from fractions import Fraction as Q
from functools import cache

from lower import require
from permuted_paths import verify


def log_enclosure(q):
    """Bound ln(q) by the atanh series, using only rational operations."""
    r = (q-1)/(q+1)
    require(0 <= r < 1, "logarithm input")
    lo = 2*sum(r**j/j for j in range(1, 161, 2))
    return lo, lo+2*r**161/(161*(1-r*r))


def check_constant():
    xl, xr = Q("0.78227841912"), Q("0.78227841913")
    pl, pr = Q("0.21099689800"), Q("0.21099689802")
    # ln(P(x)/p) = ln(x/p) - (1-x)/x ln(2/(1-x)) - ln(2).
    log2 = log_enclosure(Q(2))
    jl, _ = log_enclosure(2/(1-xl))
    _, jr = log_enclosure(2/(1-xr))
    require(log_enclosure(xl/pl)[0] > (1-xl)*jr/xl+log2[1], "P left")
    require(log_enclosure(xr/pr)[1] < (1-xr)*jl/xr+log2[0], "P right")
    require((1-xl)*jl > xl*xl*(1-pl), "increasing at left")
    require((1-xr)*jr < xr*xr*(1-pr), "decreasing at right")
    al, ar = pl*(1-xr)/(2*(1-pl)), pr*(1-xl)/(2*(1-pr))
    cl, cr = Q("0.31000279170"), Q("0.31000279172")
    require((Q(1, 2)-cl)**2 > 4*ar*cl, "lower constant")
    require((Q(1, 2)-cr)**2 < 4*al*cr, "upper constant")
    print(f"{float(cl):.11f} < C < {float(cr):.11f}")


def check_tree():
    # One output sees a complete tree with independent coins at the seven nodes.
    a = (-2, 8, 0, 8, 4, 4, 7, -1)
    p = Q(1, 3)
    hist = Counter()
    for mask in range(256):
        weight = 2**(8-mask.bit_count())
        leaves = [(bool(mask >> i & 1), score if mask >> i & 1 else -100)
                  for i, score in enumerate(a)]
        for coins in range(128):
            current = leaves
            while len(current) > 1:
                parents = []
                for (b, u), (c, v) in zip(current[::2], current[1::2], strict=True):
                    if coins & 1:
                        parents.append((c, max(v, u+1) if c else v))
                    else:
                        parents.append((b, max(u, v)))
                    coins >>= 1
                current = parents
            hist[current[0]] += weight

    @cache
    def tails(i, length, t):
        if length == 1:
            return Q(a[i] >= t), Q(0), p*(a[i] >= t)
        m = length // 2
        g, b, u = tails(i, m, t)
        h, c, w = tails(i+m, m, t)
        z = tails(i, m, t-1)[2]
        good = (g+(1-g)*w+h+(1-h)*z)/2
        bad = (b+(1-b)*w+c)/2
        total = (u+w-u*w+w+p*(1-h)*z)/2
        require(good >= bad and p*good+(1-p)*bad == total, "conditional laws")
        return good, bad, total

    for t in range(-4, 14):
        for good in (True, False):
            observed = sum(n for (b, u), n in hist.items() if b == good and u >= t)
            expected = tails(0, 8, t)[int(not good)]
            require(observed == 128*(3**8)*(p if good else 1-p)*expected,
                    "tail mismatch")
    print("32768 weighted trees, 36 exact conditional tails")


if __name__ == "__main__":
    check_constant()
    check_tree()
    for d in (2, 3, 4):
        verify((2,)*d, omit_start=True)
