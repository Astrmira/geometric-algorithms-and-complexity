"""复算分母分组的关联计数、过滤后的远端组数以及和差矩的整数步数。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from random import Random


def bins(m, d, rng):
    # 长方格点用斜率与截距均为整数的直线，每行恰有 m 项。
    # 分格只用来指定颜色，不假设格点列本身严格凹。
    groups = Counter((x*d//m, y*d//(m*m))
                     for x in range(m) for y in range(2*m*m))
    table = defaultdict(list)
    for slope in range(m):
        for intercept in range(m*m):
            colors = [(x*d//m, (intercept+x*slope)*d//(m*m))
                      for x in range(m)]
            for g, size in Counter(colors).items():
                key = (groups[g].bit_length()-1, size.bit_length()-1)
                table[key].append((g, slope*m*m+intercept, size))
    assert sum(n for triples in table.values() for _, _, n in triples) == m**4
    filters = absorbed = 0
    for (a, h), triples in table.items():
        P, s = 1 << a, 1 << h
        L = Counter(g for g, _, _ in triples)
        I = sum(size for _, _, size in triples)
        b = len(L)
        assert b*P <= 2*m**3
        assert s*sum(L.values()) <= I and sum(L.values()) <= b*m**3
        assert all(P <= groups[g] < 2*P and s <= size < 2*s
                   for g, _, size in triples)
        # 检查混合项的求和及吸收线性项后的代数变形。
        mixed = sum(v**(2/3) for v in L.values())
        assert float(mixed)**3 <= b*(I/s)**2*(1+1e-10)
        assert I <= 2*(P**(2/3)*mixed+b*P+sum(L.values()))
        if I >= 4*(b*P+sum(L.values())):
            absorbed += 1
            assert s*s*I <= 4**3*P*P*b
        retained = defaultdict(Counter)
        for g, line, size in triples:
            w = rng.randrange(size+1)
            if w:
                retained[line][g] += w
        for hits in retained.values():
            assert sum(hits.values()) <= 2*s*len(hits)
            remaining = [x for x in hits.values() if x > 1]
            assert sum(remaining) >= sum(hits.values())-b
            assert sum(remaining) <= 2*s*len(remaining)
            filters += 1
    return len(table), filters, absorbed


def moments():
    # 在同一块中容许多种差，检查按差重数的贡献和六步费用。
    rng = Random(61301)
    for _ in range(400):
        t = rng.randint(1, 20)
        b = rng.randint(t, 30)
        n = rng.randint(1, 15)
        shifts = rng.sample(range(-60, 61), b)
        pairs = set()
        for j in range(n):
            for d in rng.sample(shifts, t):
                diff = 1000*j+rng.randrange(3)
                pairs.add((diff+d, d))
        r = Counter(x-d for x, d in pairs)
        M = max(len({x for x, _ in pairs}), len({x+d for x, d in pairs}))
        assert len(pairs) == n*t
        assert sum(v**(55/61) for v in r.values())+1e-9 >= n*t**(55/61)
        assert n**61*t**55 <= M**62*b**54


def exponents():
    for n in range(1, 2001):
        k = n*n+3*n+1
        base = Q(2*(k+n+1), k+n)
        group = Q(2*(k-1)-k, 2*(k+n))
        loss = base+group-2
        assert loss == Q(k+2, 2*(k+n))
        assert loss-Q(57, 122) == Q((n-6)*(4*n-21), 122*(k+n)) >= 0
        if n == 6:
            assert (base, group) == (Q(124, 61), Q(53, 122))
            assert base+group == Q(301, 122)
            assert 1/(2*(base+group)) == Q(61, 301)
    assert Q(61, 301)-Q(29, 144) == Q(55, 43344)


def main():
    rng = Random(1722)
    cases = [bins(m, d, rng) for m in (4, 6, 8, 12, 16, 24)
             for d in (1, 2, 3, 4, 5, 7)]
    counts, checks, absorbed = map(sum, zip(*cases))
    assert absorbed > 0
    print("整点表分格", len(cases), "组，非空档对", counts,
          "组，其中直接吸收线性项", absorbed, "组，删项后的行", checks, "条。")
    moments()
    exponents()
    print("不同差值的块内重数核对 400 组，整数步数核对 2000 个。")
    print("六步所得两项幂为 124/61、53/122，维数门槛为 61/301。")


if __name__ == "__main__":
    main()
