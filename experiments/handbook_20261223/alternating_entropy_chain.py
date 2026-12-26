"""用有理转移概率核对反读链，另用熵检验各步增量与最终系数。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import product
from math import log2
from random import Random


def entropy(law):
    return -sum(float(p)*log2(float(p)) for p in law.values() if p)


def project(law, func):
    out = Counter()
    for (x, y), value in law.items():
        out[func(x, y)] += value
    return out


def kernel(joint):
    rows = defaultdict(dict)
    for (x, y), v in joint.items():
        rows[x][y] = v
    return {x: {y: p/sum(row.values()) for y, p in row.items()} for x, row in rows.items()}


def extend(joint, transition):
    out = Counter()
    for (x0, old), mass in joint.items():
        for new, p in transition[old].items():
            out[x0, new] += mass*p
    return out


def verify(law, mod):
    def reduce_value(x):
        return x % mod if mod else x

    def diff(x, y):
        return reduce_value(y-x)

    def opposite(x, y):
        return reduce_value(2*x-y)

    eps = 1.e-10
    rev = {(c, b): p for (b, c), p in law.items()}
    b0 = project(law, lambda x, y: x)
    c0 = project(law, lambda x, y: y)
    d0 = project(law, diff)
    target = entropy(project(law, opposite))
    hb, hc, hd, hbc = map(entropy, (b0, c0, d0, law))
    a, b = hb+hd-hbc, hc+hd-hbc
    first, second = kernel(law), kernel(rev)
    even = {(x, x): p for x, p in b0.items()}
    odd = rev
    hs = [0.]
    for j in range(1, 14):
        transition = first if j % 2 else second
        even = extend(even, transition)
        odd = extend(odd, transition)
        assert sum(even.values()) == sum(odd.values()) == 1
        assert project(even, lambda x, y: y) == (c0 if j % 2 else b0)
        sj = project(even, diff)
        h = entropy(sj)
        hs.append(h)
        info = hb+h-entropy(even)
        assert info <= ((j+1)//2)*a+(j//2)*b+eps
        if j % 2 == 0:
            reversed_path = extend(even, first)
            assert project(odd, diff) == project(reversed_path, lambda x, y: diff(y, x))
            hnext = entropy(project(odd, diff))
            assert target-hb <= a+2*info+hnext-h+eps
            assert h >= hs[j-1]-b-eps
        elif j > 1:
            n = (j-1)//2
            assert n*(target-hb) <= hc-hd+(n*n+3*n+1)*a+(n*n+3*n)*b+eps
            for slack in (0, .125, 2.5):
                m = max(hb, hc)+slack/2
                l = hd+slack
                assert n*(target-m) <= m-l+(2*n*n+6*n+1)*(m+l-hbc)+eps


def constants():
    alpha = Q(82, 167)
    for n in range(1, 1001):
        cost = 2*n*n+6*n+1
        gap = Q(1+cost, n+2*cost)-alpha
        assert gap == Q(2*(n-5)*(3*n-17), 167*(n+2*cost))
        assert gap >= 0 and (gap == 0) == (n == 5)
    assert 2+alpha == Q(416, 167)
    assert Q(1, 2)/(2+alpha) == Q(167, 832) > Q(500, 2497)
    assert Q(41, 100)*alpha < Q(21, 100)
    assert Q(41, 100)*(2+alpha) > 1


def main():
    constants()
    rng = Random(1716)
    cases = 0
    for mod in (0, 5, 6):
        for counts in product(range(3), repeat=4):
            if not sum(counts):
                continue
            law = {(2*(i//2), 3*(i % 2)): Q(v, sum(counts))
                   for i, v in enumerate(counts) if v}
            verify(law, mod)
            cases += 1
        for _ in range(20):
            weights = {(x, y): rng.randint(0, 6) for x in range(4) for y in range(5)}
            law = {key: Q(v, sum(weights.values())) for key, v in weights.items() if v}
            verify(law, mod)
            cases += 1
    print("整数、模五与模六的联合分布", cases)
    print("有理反读等式和偶步熵增量", 6*cases)
    print("链长参数一至一千的系数、最小门槛 82/167 和维数指数 167/832 核验通过。")


if __name__ == "__main__":
    main()
