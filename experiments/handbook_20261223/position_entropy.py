"""用整数频数和有理区间验证四列平移的熵不等式，另逐项核对辅助块。"""

from collections import Counter
from fractions import Fraction as Q
from functools import cache
from itertools import product


HALF = (
    (1, 4, 0, 0, 0),
    (15, 124, 16, 0, 0),
    (54, 1249, 446, 2, 0),
    (65, 4185, 4173, 59, 0),
    (28, 5764, 16415, 738, 0),
    (4, 3347, 26624, 3347, 4),
)
TABLE = HALF + tuple(row[::-1] for row in HALF[-2::-1])
SCALE = 10**12


def ln_bounds(x):
    """在一至二上用反双曲正切的正项级数夹住自然对数。"""
    assert 1 <= x <= 2
    u = (x - 1) / (x + 1)
    s = sum(2 * u**(2*i+1) / (2*i+1) for i in range(16))
    return s, s + 2 * u**33 / (33 * (1-u*u))


@cache
def log_bounds(m):
    assert m > 0
    k = m.bit_length() - 1
    lo, hi = ln_bounds(Q(m, 2**k))
    a, b = ln_bounds(Q(2))
    return (k*SCALE + (lo*SCALE)//b, k*SCALE - ((-hi*SCALE)//a))


def entropy(counts):
    n = sum(counts.values())
    assert all(u > 0 for u in counts.values())
    a, b = log_bounds(n)
    left = a*n - sum(m * log_bounds(m)[1] for m in counts.values())
    right = b*n - sum(m * log_bounds(m)[0] for m in counts.values())
    return Q(left, n*SCALE), Q(right, n*SCALE)


def linear(*terms):
    return tuple(sum(c * v[i if c >= 0 else 1-i] for c, v in terms) for i in range(2))


def shown(v):
    x = 10**9
    return (v[0]*x//1, -((-v[1]*x)//1))


def audit_entropy():
    counts = [Counter() for _ in range(12)]
    for j, row in enumerate(TABLE, -5):
        xs = tuple((j+i)//3 for i in range(3))
        assert sum(xs) == j
        for u, weight in enumerate(row, -2):
            if weight == 0:
                continue
            for bit in (0, 1):
                obs = (j, u, (j, u), *xs, *(x-u for x in xs),
                       *(2*x+bit-u for x in xs))
                for ctr, y in zip(counts, obs, strict=True):
                    ctr[y] += weight
    assert set(sum(t.values()) for t in counts) == {200004}
    values = [entropy(c) for c in counts]
    j, p, ju = values[:3]
    h = linear((1, ju), (-1, j))
    e, y, q = (linear(*[(1, v) for v in values[i:i+3]]) for i in (3, 6, 9))
    d = linear((Q(1, 3), y), (Q(-1, 3), e))
    v0 = linear((Q(2, 3), p), (-1, d))
    ell = linear((1, h), (1, v0))
    numerator = linear((1, e), (-1, j), (2, p))
    beta = (numerator[0]/ell[1], numerator[1]/ell[0])
    assert p[0] > 0 and v0[0] > 0 and h[0] > 0
    assert q[1] < 3 + y[0] and beta[1] < Q(7869, 4000)
    for tag, pair in (("行熵", j), ("平移熵", p), ("条件熵", h), ("原位和", e),
                      ("移后和", y), ("加比特后和", q), ("补入量", v0),
                      ("总时刻", ell), ("分子", numerator), ("指数", beta)):
        assert 0 <= pair[1] - pair[0] < Q(1, 10**9)
        print(tag, "乘十亿后向外取整", *shown(pair))


def audit_words():
    total = 0
    for m in range(1, 7):
        seen = set()
        for r in range(m):
            unit = tuple(int(j == r) for j in range(m))
            for w in product(range(4), repeat=m):
                if w[r] < 2:
                    continue
                out = tuple(a+2*b for a, b in zip(w, unit))
                assert out not in seen
                seen.add(out)
                for s in (1, 2):
                    assert all(0 <= a-s*b < 4 for a, b in zip(w, unit))
        assert len(seen) == m*4**m//2
        total += len(seen)
    print("四字母辅助块核验通过，记录数", total)


if __name__ == "__main__":
    audit_entropy()
    audit_words()
