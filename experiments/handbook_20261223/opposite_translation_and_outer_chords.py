"""核对七对重抽和、非独立平移、同弦四点和带多见证的区间选点。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import product
from math import log2
from random import Random


PAIRS = [(4, 1), (5, 1), (5, 2), (6, 3), (7, 2), (9, 3), (9, 4)]
K = Q(6611729, 27720)


def cost(j):
    return j*max(1, sum(Q(1, i) for i in range(1, j)))


def coefficients():
    tally = Counter()
    for n, r in PAIRS:
        tally.update((n+r, r+1))
        tally.subtract((n, r))
    assert {i: v for i, v in tally.items() if v} == {1: -2, 12: 1, 13: 1}
    assert sum(cost(n)+1+n for n, _ in PAIRS)+cost(12)+cost(13)+2 == K
    assert (2+K)/(7+2*K) == Q(6667169, 13417498) < Q(497, 1000)
    assert 1/(2*(2+Q(497, 1000))) == Q(500, 2497) > Q(1, 5)


def entropy(p):
    return -sum(x*log2(x) for x in p if x)


def convolution(a, b):
    n = len(a)
    return [sum(a[i]*b[(j-i) % n] for i in range(n)) for j in range(n)]


def verify_law(rows):
    """直接由联合概率做条件卷积，逐步检查正文中的熵差。"""
    n = len(rows)
    total = sum(map(sum, rows))
    law = [[x/total for x in row] for row in rows]
    pb = list(map(sum, law))
    hd = entropy(map(sum, zip(*law, strict=True)))
    hb = entropy(pb)
    hb_d = entropy(x for row in law for x in row)
    plus, minus = [[sum(law[i][s*(j-i) % n] for i in range(n)) for j in range(n)]
                   for s in (1, -1)]
    m = max(hb, entropy(plus))
    c = m+hd-hb_d
    y = entropy(minus)-m
    assert 7*y <= 2*(m-hd)+float(K)*c+1.e-10
    cond = [0.0]*14
    reflected = [0.0]*14
    shifted = [[0.0]*n for _ in range(14)]
    for i, row in enumerate(law):
        if pb[i] == 0:
            continue
        w = [v/pb[i] for v in row]
        rev = [w[-j] for j in range(n)]
        power = [1.0]+[0.0]*(n-1)
        for j in range(1, 14):
            power = convolution(power, w)
            cond[j] += pb[i]*entropy(power)
            reflected[j] += pb[i]*entropy(convolution(power, rev))
            for k in range(n):
                shifted[j][(i+k) % n] += pb[i]*power[k]
    for j in range(1, 14):
        assert cond[j] <= entropy(shifted[j])+1.e-10
        assert entropy(shifted[j]) <= m+float(cost(j))*c+1.e-10
    for k, r in PAIRS:
        gap = cond[k+r]-cond[k]+cond[r+1]-cond[r]
        assert reflected[k]-cond[k] <= gap+1.e-10
        assert y <= float(cost(k)+1+k)*c+gap+1.e-10


def chords():
    """用整数行列式检查弦高和分母组号，按射影分母绝对值计费。"""
    count = 0
    for a, b, c in product((1, 2, 3, 31, 1024), repeat=3):
        width = (a+b+c).bit_length()+2
        for s, t in product((1, 2, 17, 4096), repeat=2):
            # 三段斜率依次为 s、0、-t。
            y1 = a*s
            y2 = a*s
            y3 = a*s-c*t
            area1 = (a+b+c)*y1-a*y3
            area2 = (a+b+c)*y2-(a+b)*y3
            assert area1 == a*(b*s+c*(s+t))
            assert c*area1 <= (b+c)*area2 and a*area2 <= (a+b)*area1
            for j, d in product((-6, 0, 4), (-9, -1, 0, 2, 31)):
                for k, l, r in ((0, width-1, 1), (width-1, 0, width-1), (0, 0, 0)):
                    den = [width*j+k, width*(j+d)+l, width*(j+d)+r]
                    # 分母为带符号的二次幂，取绝对值后的对数只用指数。
                    num1 = area1.bit_length()-1+den[0]+den[2]
                    num2 = area2.bit_length()-1+den[1]+den[2]
                    v = num1//width-2*j
                    assert abs(num2//width-2*j-(v+d)) <= 4
                    h = (area1//a).bit_length()-1
                    assert abs(width*(v-d)-h) <= 3*width
                    count += 1
    return count


def intervals(rng):
    checked = 0
    for w in (1, 3, 9):
        for _ in range(30):
            domain = range(-350, 351)
            dd = set(rng.sample(range(-16, 17), 9))
            bb = set(rng.sample(domain, 145))
            cc = set(rng.sample(domain, 130))
            pairs = [(x, d) for x in bb for d in dd if x+d in cc]
            family = []
            for _ in range(95):
                a = rng.randrange(-360*w, 330*w)
                b = a+rng.randrange(1, 55*w)
                ok = {(x, d) for x, d in pairs if a-8*w <= w*(x-d) <= b+8*w}
                if len({d for _, d in ok}) >= 3:
                    family.append((a, b, ok))
            chosen = []
            for lo, hi, ok in sorted(family, key=lambda x: x[1]):
                if not chosen or chosen[-1][1] < lo:
                    chosen.append((lo, hi, ok))
            assert all(any(lo <= k <= hi for _, k, _ in chosen) for lo, hi, _ in family)
            for t in range(20*w):
                seen = set()
                for _, _, ok in chosen[t::20*w]:
                    codes = {x-d for x, d in ok}
                    assert seen.isdisjoint(codes)
                    seen.update(codes)
            checked += len(family)
    return checked


def main():
    if not __debug__:
        raise RuntimeError("核验要求启用断言")
    coefficients()
    rng = Random(171011)
    count = 0
    for n in (2, 3, 4, 7, 11):
        for _ in range(24):
            rows = [[rng.randrange(8)**3 for _ in range(n)] for _ in range(n)]
            rows[0][0] += 1
            verify_law(rows)
            count += 1
        verify_law([[1]*n for _ in range(n)])
        verify_law([[int(i == j) for j in range(n)] for i in range(n)])
        count += 2
    print("七对重抽和的系数及射影指数已按分数核对，条件卷积检查组数", count)
    print("同弦斜率和分母组号检查数", chords())
    print("多见证区间及按余数去重检查数", intervals(rng))


if __name__ == "__main__":
    main()
