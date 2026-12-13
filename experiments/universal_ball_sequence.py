"""Random access to the infinite sequence in note 66. All arithmetic is exact.

point(n) returns five Fractions for a zero-based index. integer_prefix(n)
returns a common dyadic scale and the scaled points for a finite prefix.
The two functions do not enumerate siblings or query families.
"""

from fractions import Fraction as F
from itertools import count
from math import gcd


def turns(tree):
    """Yield (L, k, m) at successive expansions of one of the five trees."""
    p = [0]*5
    L = 4
    for step in count():
        s = step % 5
        k = 1 << (L.bit_length()-3)
        m = L-p[s]-k
        if s == tree:
            yield L, k, m
        p[s] = L+m+k.bit_length()-1
        L += m


def decode(k, m, code):
    """The first digit in the label order comes from the least significant bit."""
    level_bits = k.bit_length()-1
    i = 1 + sum(((code >> h) & 1) << (level_bits-1-h) for h in range(level_bits))
    code >>= level_bits
    a = k+2*m
    low = tuple(range(i+1, i+2*m, 2))
    last = set(low)
    order = [r for r in range(i, a+1) if r not in last] + list(reversed(low))
    w = {r: (code >> (r-1)) & 1 for r in range(1, i)}
    u = {r: (code >> h) & 1 for h, r in enumerate(order, start=i-1)}
    w.update((i+h, u[i+2*h]) for h in range(m+1))
    return i, u, w


def local_displacement(L, k, m, code):
    i, u, w = decode(k, m, code)
    x = sum(8**r for r in u if u[r])
    y = sum((F(1, 8**r) for r in w if w[r]), F(0))
    d = F(1, 8**(2*L))
    # Translate the first child to the center of the parent container.
    return x, d*(8**(2*i)-64), d*(8**(4*i)-4096), d*8**(4*i)*y, d*8**(4*i)*y*y


def point(index):
    if index < 0:
        raise ValueError("index must be nonnegative")
    code, tree = divmod(index, 5)
    p = [F(4*tree), F(0), F(0), F(0), F(0)]
    exponent = 0
    for L, k, m in turns(tree):
        if not code:
            return tuple(p)
        width = k+2*m+k.bit_length()-1
        delta = local_displacement(L, k, m, code & ((1 << width)-1))
        step = F(1, 8**(exponent+10*L))
        p = [x+step*y for x, y in zip(p, delta, strict=True)]
        code >>= width
        exponent += 22*L


def integer_prefix(n):
    pts = [point(i) for i in range(n)]
    scale = max((x.denominator for p in pts for x in p), default=1)
    return scale, [tuple(x.numerator*(scale//x.denominator) for x in p) for p in pts]


def verify():
    from collections import Counter

    from verify_paired_scales import block, check, local_labels

    for k, m in ((1, 3), (2, 2), (4, 2)):
        width = k+2*m+k.bit_length()-1
        for idx, label in enumerate(local_labels(k, m)):
            code = int(format(idx, f"0{width}b")[::-1], 2)
            check(decode(k, m, code) == label, "label order")
        check(not any(local_displacement(max(k+m, 4*k), k, m, 0)), "zero child")
    for start, stride, n in ((0, 1, 1129), (743, 1, 837), (23, 7, 2071),
                             (10**25+3, 99, 1741)):
        check(gcd(10, stride) == 1, "progression")
        for tree in range(5):
            seq = [i//5 for i in range(start, start+stride*n, stride) if i % 5 == tree]
            # For the first tree use all four scales, with and without wrapping.
            if tree == 0:
                L, k, m = next(turns(0))
                for j in range(m+1):
                    hist = Counter()
                    for code in seq:
                        i, u, w = decode(k, m, code)
                        hist[block(i, j, u, w)] += 1
                    first, rem = divmod(len(seq), k*2**(k+2*m-j))
                    check(all(c in (first, first+1) for c in hist.values()), "occupancy")
                    check(sum(c == first+1 for c in hist.values()) == rem, "remainder")
            check(abs(5*len(seq)-n) < 5, "root discrepancy")
    scale, sites = integer_prefix(1025)
    check(len(set(sites)) == len(sites), "duplicate")
    for i, p in enumerate(sites):
        check(tuple(F(x, scale) for x in p) == point(i), "common denominator")
    # A local ball in tree zero has the same incidence on distant descendants.
    L, k, m = next(turns(0))
    d = F(1, 8**(2*L))
    for code in (0, 1, 7, 65, 127):
        i, u, w = decode(k, m, code)
        x = sum(8**r for r in u if u[r])
        y = sum((F(1, 8**r) for r in w if w[r]), F(0))
        v = (F(1, 8*d), -y*y/(2*d), y/d, -F(1, 2*d))
        c = (x, v[0]-64*d, v[1]-4096*d, v[2], v[3])
        r2 = sum(z*z for z in v)
        for other in range(128):
            p = point(5*(other+128*237))
            power = r2-sum((a-b*8**(10*L))**2 for a, b in zip(c, p, strict=True))
            check((power > 0) == (other == code) and power != 0, "ancestor sign")
    print("order, occupancy, zero offsets and 640 ancestor comparisons passed")
    print("distinct sites", len(sites), "scale bits", scale.bit_length(),
          "largest integer bit length", max(abs(x).bit_length() for p in sites for x in p))


if __name__ == "__main__":
    verify()
