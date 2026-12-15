"""Exact checks for prescribed ratios. Standard library only; keep asserts on."""
from fractions import Fraction as Q
from itertools import product
from math import comb, lcm


def bit(n, p):
    return (n >> p) & 1


def profiles(words):
    """Mask of synchronized levels -> nested binary witness, suppress unary nodes."""
    if not words:
        return {}
    if len(words) == 1:
        return {0: words[0]}
    p = (words[0] ^ words[-1]).bit_length() - 1
    cut = next(i for i, w in enumerate(words) if bit(w, p))
    a, b = profiles(words[:cut]), profiles(words[cut:])
    both = {mask | (1 << p): (a[mask], b[mask]) for mask in a.keys() & b.keys()}
    return a | b | both


def check_witness(w, mask):
    if not mask:
        return [w]
    p = mask.bit_length() - 1
    a, b = (check_witness(child, mask ^ (1 << p)) for child in w)
    assert max(a) < min(b) and bit(a[0], p) == 0 and bit(b[0], p) == 1
    assert a[0] >> (p + 1) == b[-1] >> (p + 1)
    return a + b


def check_profiles():
    count = 0
    for h in range(5):
        for subset in range(1, 1 << (1 << h)):
            words = [i for i in range(1 << h) if bit(subset, i)]
            p = profiles(words)
            assert len(words) == len(p)
            b = max(mask.bit_count() for mask in p)
            assert len(words) <= sum(comb(h, j) for j in range(b + 1))
            for mask, w in p.items():
                leaves = check_witness(w, mask)
                assert len(leaves) == 1 << mask.bit_count() and set(leaves) <= set(words)
            count += 1
    for h in range(1, 12):
        for ell in range(1, h+1):
            words = [i for i in range(1 << h) if i.bit_count() <= ell]
            assert max(t.bit_count() for t in profiles(words)) == ell
            assert len(words) == sum(comb(h,j) for j in range(ell+1))
    # Unbuffered top children alone do not give a gap comparable to their width.
    for j in (4, 10, 40, 200):
        u, v = (1 << j) - 1, 1 << j
        assert (1 << j) in profiles([u, v]) and v - u == 1 < (1 << j) // 4
    return count


def irregular_words(depth, variant):
    """Fill skipped digits adaptively; guarantee the requested leveled profile."""
    ws = [0]
    for i in range(depth):
        stride = (1, 2, 4)[variant]
        gap = stride - 1
        ws = [(u << stride) + ((((u * 37 + i * 31 + 7) % (1 << gap)) << 1) | b)
              for u in ws for b in (0, 1)]
    return ws


def buffered(d, variant):
    words = irregular_words(5 * d, variant)
    h = words[-1].bit_length()
    ps = profiles(words)
    assert len(ps) == len(words)
    mask = max(ps, key=int.bit_count)
    bits = [k for k in reversed(range(h)) if bit(mask, k)]
    assert len(bits) == 5 * d
    nodes = [ps[mask]]
    g = [1 << (h + 5)]
    for i in range(d):
        g.append(1 << (bits[5*i + 1] + 1))
        nodes = [node[side][side][0][0][0] for node in nodes for side in (0, 1)]
    g.reverse()
    assert len(set(nodes)) == len(nodes) == 1 << d and nodes == sorted(nodes)
    assert g[0] >= 16 and all(b >= 8*a for a, b in zip(g, g[1:]))
    # Fractional parts in [0,1) cannot spoil these integer clearance checks.
    for j in range(d + 1):
        for start in range(0, len(nodes), 1 << j):
            end = start + (1 << j) - 1
            assert 6*(nodes[end] + 1 - nodes[start]) <= g[j]
            if start:
                assert nodes[start] - nodes[start-1] - 1 >= g[j]
    return nodes, g


def sign(terms):
    """Sign of sum c*2**e with rational c and possibly huge signed exponents."""
    denom = lcm(*(c.denominator for c, _ in terms))
    acc = {}
    for c, e in terms:
        acc[e] = acc.get(e, 0) + c.numerator * (denom // c.denominator)
    total = 0
    remaining = sum(map(abs, acc.values()))
    prev = max(acc)
    for e in sorted(acc, reverse=True):
        # Lower terms have absolute sum <= remaining * 2**e.
        if total and prev - e >= remaining.bit_length():
            return 1 if total > 0 else -1
        total = (total << (prev - e) if total else 0) + acc[e]
        prev = e
        remaining -= abs(acc[e])
    return (total > 0) - (total < 0)


def labels(d, even=False):
    for i in range(d + 1):
        j = d - i
        stride = 2 if even else 1
        for a in range(0, 1 << j, stride):
            for b in range(0, 1 << i, stride):
                yield i, a, b


def expected(d, label, x, y):
    i, a, b = label
    return (x >> i, y >> (d-i)) == (a, b)


def primal(d, variant):
    n = 1 << d
    k, g = buffered(d, variant)
    # B_t is represented by f_t*2**k_t. Any common vertical factor rho0
    # cancels exactly. Include jittered ratios not powers of 4.
    f = [Q(8 + (3*t + variant) % 8, 8) for t in range(n)]
    assert all(1 <= c < 2 for c in f)
    steps = [0] + [-g[d - ((u & -u).bit_length() - 1)] // 4 for u in range(1, n)]
    checks = 0
    for lab in labels(d):
        i, a, b = lab
        j = d-i
        u, w = a << i, b << j
        z = w + (1 << j) - 1
        for x in range(n):
            delta = [(f[w]/(4*f[z]), k[w]-k[z]-g[j]//2)]
            delta += [(1 if x > u else -1, steps[l])
                      for l in range(min(x,u)+1, max(x,u)+1)]
            square = [(c*r, e+h) for c, e in delta for r, h in delta]
            for y in range(n):
                c, e = f[w]/f[y], k[w]-k[y]-g[j]//2
                # Δ² + (h²-1)² - 1, the original normalized ellipse score.
                score = sign(square + [(-2*c*c, 2*e), (c**4, 4*e)])
                assert score == (-1 if expected(d, lab, x, y) else 1)
                checks += 1
    return checks


def dual(d, variant):
    n = 1 << d
    # Common area with nonuniform prescribed ratios r_i=b_i^2.
    b = [Q(3, 5)]
    for i in range(d):
        b.append(b[-1]/(8 if not variant else Q(16 + (7*i + 1) % 11, 2)))
    a = [1/v for v in b]
    assert all(b[i]**2 >= 64*b[i+1]**2 for i in range(d))
    x = [sum(2*a[h]*bit(u, h) for h in range(d)) for u in range(n)]
    y = [sum(2*b[d-h]*bit(w, h) for h in range(d)) for w in range(n)]
    checks = 0
    for lab in labels(d):
        i, l, r = lab
        u, w = l << i, r << (d-i)
        dx = [((v-x[u])/a[i])**2 for v in x]
        dy = [((v-y[w])/b[i])**2 for v in y]
        for s, t in product(range(n), repeat=2):
            score = dx[s]+dy[t]-1
            assert score != 0 and (score < 0) == expected(d, lab, s, t)
            checks += 1
    return checks


def routing(d):
    n = 1 << d
    ll = list(labels(d, True))
    m = len(ll)
    assert 4*m == (d+3)*n
    index = {lab: k for k, lab in enumerate(ll)}
    for chosen in range(1 << m):
        paths = []
        for s in range(n):
            l, r = s, 0
            if (l & 1) != bit(chosen, index[0, l & ~1, 0]):
                continue
            for i in range(1, d+1):
                l >>= 1
                r <<= 1
                r += (l & 1) ^ bit(chosen, index[i, l & ~1, r])
            paths.append((s, r))
        assert len(paths) == n//2
        frequencies = [sum(expected(d, lab, s, t) for s, t in paths) for lab in ll]
        assert frequencies == [1-bit(chosen, k) for k in range(m)]
        if 2*chosen.bit_count() < m:
            assert max(sum(expected(d, lab, s, t) for lab in ll)
                       for s, t in paths)*n > m
    return 1 << m


def rounding():
    count = 0
    for d in range(1, 70):
        n = 1 << d
        m = (d+3)*n//4
        for ratio in (Q(1), Q(101, 100), Q(1999, 1000), Q(2), Q(17, 3), Q(65535)):
            r = ratio*n
            k = r//n
            assert k*m/r <= Q(m, n)
            assert Q(k*m, 2) >= r*(d+3)/16
            count += 1
    return count


if __name__ == "__main__":
    assert __debug__
    print("nonempty leaf sets, heights 0–4:", check_profiles())
    print("sharp Hamming-ball profile examples: 66")
    print("unbuffered adjacent-bin negative controls: 4")
    print("strict primal tests on buffered irregular profiles:",
          sum(primal(d, v) for d in range(1, 4) for v in range(3)))
    print("strict dual tests on exact and nonuniform progressions:",
          sum(dual(d, v) for d in range(1, 6) for v in range(2)))
    print("all even-label purchase subsets through depth 3:",
          sum(routing(d) for d in range(1, 4)))
    print("translated-copy threshold checks:", rounding())
