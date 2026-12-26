"""核对每一步的两次次模性、位移熵、重数加权与最优整数步数。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from math import log2
from random import Random


def entropy(law):
    return -sum(p*log2(p) for p in law.values() if p)


def project(law, read):
    result = Counter()
    for row, prob in law.items():
        result[read(*row)] += prob
    return result


def near(x, y):
    assert abs(x-y) < 1e-8


def le(x, y):
    assert x <= y+1e-8


def inspect_chain(law, mod):
    b = project(law, lambda x, y: x)
    c = project(law, lambda x, y: y)
    d = project(law, lambda x, y: (y-x) % mod)
    a = project(law, lambda x, y: (2*x-y) % mod)
    J = entropy(law)
    m = max(entropy(b), entropy(c))
    ell = entropy(d)
    cost = m+ell-J
    transitions = [defaultdict(list), defaultdict(list)]
    for (x, y), prob in law.items():
        transitions[0][x].append((y, prob/b[x]))
        transitions[1][y].append((x, prob/c[y]))
    endpoints = Counter(law)
    hj = ell
    for j in range(1, 8):
        sides = j % 2
        triples = Counter()
        for (r, x), prob in endpoints.items():
            for y, ratio in transitions[sides][x]:
                triples[(r, y, x) if sides else (r, x, y)] += prob*ratio
        next_end = project(triples, lambda r, x, y: (r, x if sides else y))
        hj1 = entropy(project(next_end, lambda r, x: (r-x) % mod))
        R = entropy(project(triples, lambda r, x, y: r))
        F = entropy(triples)
        Z = entropy(project(triples, lambda r, x, y: (r+x-y) % mod))
        hb = entropy(project(triples, lambda r, x, y: (r-x) % mod))
        hc = entropy(project(triples, lambda r, x, y: (r-y) % mod))
        le(Z+F, hc+entropy(b)+R+ell)
        le(entropy(a)+F, Z+hb+J)
        near(hb+hc, hj+hj1)
        ej = hj+entropy(c if sides else b)-entropy(endpoints)
        near(F, J+hj-ej)
        le(ej, j*cost)
        le(entropy(a)-m, hj1-hj+(2*j+1)*cost)
        le(entropy(a)*j, j*m + m-ell+(j*j+3*j+1)*cost)
        endpoints, hj = next_end, hj1


def weighted_differences(pairs, mod, n):
    counts = Counter((2*x-y) % mod for x, y in pairs)
    k = n*n+3*n+1
    p = k/(n+k)
    mass = sum(v**p for v in counts.values())
    prob = {(x, y): counts[(2*x-y) % mod]**(p-1)/mass for x, y in pairs}
    near(sum(prob.values()), 1)
    M = max(len({x for x, _ in pairs}), len({y for _, y in pairs}))
    L = len({(y-x) % mod for x, y in pairs})
    A = entropy(project(prob, lambda x, y: (2*x-y) % mod))
    near(n*A + k*entropy(prob), (k+n)*log2(mass))
    le((k+n)*log2(mass), (n+k+1)*log2(M)+(k-1)*log2(L))


def main():
    rng = Random(1721)
    total = 0
    for mod in (2, 3, 4, 5, 6, 7, 8, 9):
        for _ in range(40):
            raw = {(x, y): rng.randrange(1, 1000) for x in range(mod)
                   for y in range(mod) if rng.randrange(4) == 0}
            if not raw:
                raw[0, 0] = 1
            mass = sum(raw.values())
            inspect_chain({key: value/mass for key, value in raw.items()}, mod)
            for n in range(1, 8):
                weighted_differences(raw, mod, n)
            total += 1
    print("有限交换群联合律", total, "组，奇偶步次模性和重数核验各", 7*total, "次")
    for n in range(1, 2501):
        k = n*n+3*n+1
        gap = Q(k+1, 2*k+n) - Q(14, 29)
        assert gap == Q((n-5)*(n-6), 29*(2*k+n))
        assert gap >= 0 and (gap == 0) == (n in (5, 6))
    assert Q(134, 46) == Q(67, 23)
    assert 1/(2*(2+Q(14, 29))) == Q(29, 144)
    print("最优整数步数为 5、6，维数幂 72/29，多项式高度门槛 29/144")


if __name__ == "__main__":
    main()
