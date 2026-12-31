"""随机先读、越界名单、整词计数与前缀常数的有理核验。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import comb, prod


def check_bias():
    d = 4
    words = list(range(1 << d))
    cases = 0
    for k, q in product((1, 2, 3), (Q(1, 5), Q(1, 2), Q(3, 4))):
        possible = [s for s in words if s.bit_count() == k]
        for bits in range(1, 1 << len(possible)):
            support = [s for j, s in enumerate(possible) if (bits >> j) & 1]
            wt = {s: Q(j+1, comb(len(support)+1, 2))
                  for j, s in enumerate(support)}
            mass = {s: q**s.bit_count()*(1-q)**(d-s.bit_count()) for s in words}
            combined = {s: Q(0) for s in words}
            for x, y in product(words, support):
                combined[x | y] += mass[x]*wt[y]
            second = sum(combined[s]**2/mass[s] for s in words)
            predicted = sum(wt[x]*wt[y]*q**(-(x & y).bit_count())
                            for x, y in product(support, repeat=2))
            assert second == predicted
            cases += 1
    return cases


def check_classes():
    cases = 0
    for mask in range(1, 1 << 9):
        s = {i for i in range(9) if mask & (1 << i)}
        top = {x for x in s if x+1 not in s}
        before = {x for x in s if x+1 in top}
        assert not top & before
        for w in s:
            b = w-1
            if b in s:
                assert b not in top and ((w in top) == (b in before))
                cases += 1
    return cases


def check_code():
    cases = 0
    for p, k, h, zeros, total in ((3, 3, 2, 6, 4), (3, 2, 2, 3, 4),
                                  (3, 3, 3, 5, 4)):
        d = p*k
        seen = {}
        n = 0
        for f in product(range(p), repeat=h):
            e = {x*p+sum(c*x**i for i, c in enumerate(f)) % p for x in range(k)}
            for j in combinations(e, h):
                assert seen.setdefault(tuple(sorted(j)), f) == f
            for pos in combinations(range(d), d-zeros):
                if len(e.difference(pos)) != h:
                    continue
                for cuts in combinations(range(1, total), d-zeros-1):
                    splits = (0,)+cuts+(total,)
                    w = [0]*d
                    for i, v in enumerate(pos):
                        w[v] = splits[i]-splits[i+1]
                    b = [v-int(i in e) for i, v in enumerate(w)]
                    ext = [v+int(i in e) for i, v in enumerate(w)]
                    key = tuple(i for i, v in enumerate(ext) if v > 0)
                    assert seen[key] == f
                    assert sum(b) == -total-k and b.count(0) == zeros-h
                    n += 1
        assert n == p**h*comb(k, h)*comb(d-k, zeros-h)*comb(total-1, d-zeros-1)
        cases += n
    return cases


def ln_near(x):
    assert 1 <= x <= 2
    z = (x-1)/(x+1)
    low = 2*sum(z**(2*j+1)/(2*j+1) for j in range(20))
    return low, low+2*z**41/(41*(1-z*z))


def ln_interval(x):
    x = Q(x)
    assert x > 0
    k = x.numerator.bit_length()-x.denominator.bit_length()
    if Q(2)**k > x:
        k -= 1
    u, v = ln_near(x/Q(2)**k)
    a, b = ln_near(Q(2))
    t = 10**13
    return Q((u+min(k*a, k*b))*t//1, t), -Q(-(v+max(k*a, k*b))*t//1, t)


def check_cost():
    # 区间只做四则运算，全部端点为有理数。
    def pair(x):
        return x if type(x) is tuple else (Q(x), Q(x))

    def plus(*terms):
        return tuple(sum(a) for a in zip(*(pair(t) for t in terms)))

    def mul(*terms):
        s = [prod(row) for row in product(*(pair(t) for t in terms))]
        return min(s), max(s)

    def neg(a):
        return mul(-1, a)

    def inv(a):
        lo, hi = pair(a)
        assert lo > 0
        return 1/hi, 1/lo

    def log(a):
        lo, hi = pair(a)
        return ln_interval(lo)[0], ln_interval(hi)[1]

    def bounds(a, lower, upper):
        assert Q(lower) < a[0] <= a[1] < Q(upper)

    l = (Q("1.94007526274942999")/3, Q("1.94007526274943000")/3)
    r = plus(1, neg(l))
    tau = Q("2.282177346022373"), Q("2.282177346022376")
    a, b = neg(mul(r, log(r))), neg(mul(l, log(l)))
    ent = plus(a, b)
    bounds(a, "0.367", "0.368")
    bounds(mul(7, ent), "4.54629", "4.54630")
    assert log("0.523")[0] > -ent[0] and log("0.754")[1] < -b[1]
    for h, lo, hi in ((2, "1.06", "1.048"), (3, "1.50", "1.311"),
                      (4, "1.90", "1.507")):
        u, v = Q("0.523"), Q("0.246")
        z = max([(u+v)**8]+[sum(comb(t, j)*u**j*v**(t-j) for j in range(h, t+1))
                             for t in range(h, 8)])
        assert -log(z)[1] > Q(lo)
        assert mul(ent, inv(log(tau)), log(plus(tau, Q(3, 2)*(h-1))))[1] < Q(hi)
        assert Q(lo)-Q(hi) > Q("0.01")
    factor = mul(ent, inv(log(tau)))
    assert mul(factor, log(plus(tau, 6)))[1]+Q(".01") < 5*a[0]
    assert mul(factor, Q(3, 2), inv(plus(tau, 6)))[1] < Q(".15")

    h, k, d, z, total = 7, 64, 8128, 314, 68600
    assert d == 127*k and all(127 % j for j in range(2, 12))
    ratio = Q(comb(d, z)*comb(total-1, d-z-1),
              comb(d, z-h)*comb(total+k-1, d-z+h-1))
    freq = Q(comb(k, h)*comb(d-k, z-h), comb(d, z))
    cost = neg(plus(log(freq), mul(l, log(ratio))))
    bounds(cost, "4.49268", "4.49269")
    x, y = mul(Q(h, k), r), Q(h, k)
    term = plus(log(comb(k, h)), mul(h, r, log(x)), mul(h, l, log(y)),
                mul(k-h, r, log(plus(1, neg(x)))),
                mul(k-h, l, log(plus(1, neg(x), -y))))
    bounds(neg(term), "4.51521", "4.51522")
    return "4.49268 至 4.49269，极限费用 4.51521 至 4.51522"


if __name__ == "__main__":
    print(f"先读二次矩 {check_bias()} 组，三类字母 {check_classes()} 组，"
          f"外推识别 {check_code()} 条。有限费用 {check_cost()}，全部通过。")
