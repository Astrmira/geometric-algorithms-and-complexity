"""Exact finite checks of the interval switches and their path costs (note 108)."""

from itertools import product
from random import Random


def rotate(z, j, m):
    return m - 1 if z == j else z - (z > j)


def table(radices, rng, keep_first):
    words = list(product(*map(range, radices)))
    inp = dict(enumerate(words))
    gates = []
    pos = {h: k for k, h in inp.items()}
    for i, m in enumerate(radices):
        layer, new = {}, {}
        for w in words:
            if w[i]:
                continue
            line = [pos[w[:i] + (z,) + w[i + 1 :]] for z in range(m)]
            j = m - 1 if (keep_first and not i) or rng.randrange(2) else rng.randrange(m)
            pi = [rotate(z, j, m) for z in range(m)]
            layer[w[:i], w[i + 1 :]] = (line, pi)
            for z in range(m):
                new[w[:i] + (pi[z],) + w[i + 1 :]] = line[z]
        assert len(pos) == len(new)
        pos = new
        gates.append(layer)
    return inp, {k: w for w, k in pos.items()}, gates


def all_queries(inp, out, gates):
    for start, a in inp.items():
        for end, t in out.items():
            hits, need, ok = 0, 1 << start, True
            for i, alpha in enumerate(a):
                line, pi = gates[i][t[:i], a[i + 1 :]]
                y = pi.index(t[i])
                got = sum(1 << line[z] for z in range(alpha + 1, len(pi))
                          if pi[z] == t[i] or min(pi[z], t[i]) >= z)
                assert not (hits & got)
                hits |= got
                if pi == sorted(pi):
                    assert got == sum(1 << h for h in line[alpha + 1 : y + 1])
                elif alpha != y:
                    ok = False
                else:
                    assert not got
                need |= 1 << line[y]
            if start == end:
                assert not hits
            yield start, end, hits, (need | hits) if ok else None


def check_geometry(b, radices, inp, out, queries):
    # Write x=1/X, u=1/U, T=Y/Q. Clear positive denominators of
    # the actual unit sphere power and of the double tangent ellipse.
    base = 128 * (b + 1)
    weights, a = [], 1
    for m in radices:
        weights.append(a)
        a *= 16 * 3 ** (m - 1)
    den = 3 * (a // 16)
    q = base ** den

    def digits(w):
        return [r * 3**z for z, r in zip(w, weights)]

    x = {h: base ** (4 * (1 + sum(digits(w)))) for h, w in inp.items()}
    v = {h: sum(base ** (den - 3 * z) for z in digits(w)) for h, w in out.items()}
    assert len(set(x.values())) == len(set(v.values())) == len(inp)
    count = 0
    for start, end, hits, _ in queries:
        u, s = 16 * x[start], v[end]
        c = u * u + b
        assert 4 < c  # common origin
        for h, z in x.items():
            y = v[h]
            power = ((c - 4 * u * z) * (q*q + y*y) * (q*q + s*s)
                     + 8 * (z * (s-y) * q)**2)
            sign = -1 if hits >> h & 1 else 1
            assert sign * power > 0
            count += 1
            if b == 1:
                ellipse = c * (c - 4*u*z) * (q+s)**2 + (2*u*z*(y-s))**2
                assert sign * ellipse > 0
                count += 1
    return count


def dp(gates, good, initial):
    f = {h: x for h, x in enumerate(initial) if good >> h & 1}
    for layer in gates:
        new = f.copy()
        for line, pi in layer.values():
            if pi != sorted(pi):
                continue
            for y, h in enumerate(line):
                if h in f:
                    new[h] = max(f[z] + max(0, y-i)
                                 for i, z in enumerate(line) if z in f
                                 and all(k in f for k in line[i+1 : y+1]))
        f = new
    return f


def check_paths(n, gates, queries):
    for good in range(1 << n):
        cost = [0] * n
        for a, _, hit, _ in queries:
            if not hit & ~good:
                cost[a] = min(cost[a], -hit.bit_count())
        for initial in (cost, [(7*h + 3*good) % 31 - 15 for h in range(n)]):
            f = dp(gates, good, initial)
            brute = {}
            for a, b, hit, need in queries:
                if need is not None and not need & ~good:
                    brute[b] = max(brute.get(b, initial[b]), initial[a] + hit.bit_count())
            assert f == brute
            if initial is cost:
                assert all(v <= 0 for v in f.values())
                assert sum(f[h] - initial[h] for h in f) <= -sum(cost)
    return 1 << n


def main():
    rng = Random(108)
    for m in range(2, 16):
        for j in range(m):
            pi = [rotate(z, j, m) for z in range(m)]
            assert sorted(pi) == list(range(m)) and pi[j] == m - 1
            for z in range(m):
                assert all(min(pi[u], pi[z]) < z for u in range(z))

    signs = sets = 0
    for r, b, prefix in [((5,), 1, False), ((2, 3), 1, True),
                         ((3, 2), 3, False), ((3, 3), 1, False),
                         ((2, 2, 3), None, True), ((4, 3), None, False)]:
        inp, out, gates = table(r, rng, prefix)
        queries = list(all_queries(inp, out, gates))
        if b:
            signs += check_geometry(b, r, inp, out, queries)
        if prefix:
            for a, t, hits, _ in queries:
                if inp[a][0] == out[t][0]:
                    assert all(inp[h][0] == inp[a][0] for h in inp if hits >> h & 1)
        sets += check_paths(len(inp), gates, queries)
    print(f"{signs:,} exact signs, {sets:,} subsets, {2*sets:,} cost vectors OK")


if __name__ == "__main__":
    main()
