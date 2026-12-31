"""有限核验路径拼接、精确传递、闭路和的分母及整数相位平均。"""
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import product
from math import lcm, pi
from cmath import exp
from random import Random


def steps(table, v, a, length):
    counts = Counter({(v, a): 1})
    for _ in range(length):
        nxt = Counter()
        for z, ways in counts.items():
            for y in table[z]:
                nxt[y] += ways
        counts = nxt
    return counts


def split_test():
    rng = Random(2250)
    left, right = range(3), range(3, 6)
    for _ in range(12):
        table = defaultdict(list)
        for p in left:
            for i in right:
                if rng.randrange(5) == 0:
                    continue
                switch = rng.randrange(2)
                for a in range(2):
                    if rng.randrange(5):
                        z, y = (p, a), (i, a ^ switch)
                        table[z].append(y)
                        table[y].append(z)
        for length in (7, 8, 9):
            for s, t in product(range(2), repeat=2):
                v, w = 0, 5 if length % 2 else 0
                a = steps(table, v, s, 3)
                b = steps(table, w, t, length-4)
                expected = steps(table, v, s, length)[w, t]
                # 逐个中间顶点按到达重数抽一份状态，枚举联合分布。
                masses = [sum(k[z, x] for x in (0, 1)) for z, k in
                          ((z, a if z in right else b) for z in range(6))]
                average = Q()
                total = Q()
                largest = 0
                for xs in product((0, 1), repeat=6):
                    weight = Q(1)
                    for z, x in enumerate(xs):
                        k = a if z in right else b
                        weight *= Q(k[z, x], masses[z]) if masses[z] else Q(1, 2)
                    value = sum(masses[p]*masses[i] for p in left for i in right
                                if (i, xs[i]) in table[p, xs[p]])
                    average += weight*value
                    largest = max(largest, value)
                    total += weight
                assert total == 1 and expected == average <= largest


def transport_test():
    rng = Random(2249)
    for _ in range(300):
        x, s, a, c, d, e = [Q(rng.randrange(-11, 12), 11) for _ in range(6)]
        if abs(c-s*a) < Q(1, 8) or abs(d*x+e) < Q(1, 8):
            continue
        b, t, residual = Q(5), Q(1, 10**8), Q(rng.randrange(-17, 18), 10**12)
        y = b+s*x+residual
        u = (residual+(c-s*a)*t)/(d*x+e+d*a*t)
        assert y+c*t == (s+d*u)*(x+a*t)+b+e*u
        back = ((d*x+e)*u-residual)/(c-s*a-d*a*u)
        assert back == t and abs(u) <= 32*(abs(t)+abs(residual))


def denominator_test():
    rng = Random(2251)
    for _ in range(2000):
        x, s = [[Q(rng.randrange(-13, 14), rng.randrange(1, 19)) for _ in range(4)]
                for j in range(2)]
        a, b, h, k = Q(17, 5), Q(31, 7), Q(-19, 8), Q(11, 9)
        scaled = sum(h*(x[j]-x[(j+1) % 4])*(b+k*s[j]) for j in range(4))
        direct = sum(((a+h*x[j])-(a+h*x[(j+1) % 4]))*s[j]*k for j in range(4))
        terms = [sign*x[(j+offset) % 4]*s[j]
                 for j in range(4) for offset, sign in ((0, 1), (1, -1))]
        den = lcm(*(t.denominator for t in terms))
        whole = lcm(*(t.denominator for t in x))*lcm(*(t.denominator for t in s))
        z = sum(terms)
        assert scaled == direct == h*k*z and whole % den == 0
        assert den % z.denominator == 0
        assert not z or abs(scaled)*den >= abs(h*k)


def phase_test():
    # 先用整数统计八步零和，再用完整的单位根平均比较迹。
    x, s = [-1, 0, 2], [0, 1, 3]
    edges = [(p, i) for p in range(3) for i in range(3) if (p, i) != (2, 0)]
    hist = Counter()
    for start in range(3):
        state = Counter({(start, 0): 1})
        for _ in range(4):
            nxt = Counter()
            for (p, val), k in state.items():
                for h, i in edges:
                    if h == p:
                        for q, j in edges:
                            if j == i:
                                nxt[q, val+(x[p]-x[q])*s[i]] += k
            state = nxt
        for (p, val), k in state.items():
            if start == p:
                hist[val] += k
    modulus = 2*max(map(abs, hist))+1
    trace_sum = 0j
    for f in range(modulus):
        z = {(p, i): exp(2j*pi*f*x[p]*s[i]/modulus) for p, i in edges}
        g = [[sum(z.get((p, i), 0)*z.get((q, i), 0).conjugate() for i in range(3))
              for q in range(3)] for p in range(3)]
        trace_sum += sum(abs(sum(g[p][j]*g[j][q] for j in range(3)))**2
                         for p in range(3) for q in range(3))
    assert abs(trace_sum/modulus-hist[0]) < 1e-8
    assert 0 < hist[0] < sum(hist.values())


if __name__ == "__main__":
    split_test()
    transport_test()
    denominator_test()
    phase_test()
    print("路径按态拼接、局部求交、八步分母与相位平均核验通过。")
