"""模四截面、字符二次矩与三列费用的有理核验。"""

from fractions import Fraction as Q
from itertools import product
from math import prod


def add(a, b):
    return tuple((x+y) % 4 for x, y in zip(a, b))


def check_sections():
    group = list(product(range(4), repeat=2))
    binary = list(product(range(2), repeat=2))
    phase = {t: {b: sum(x*y for x, y in zip(t, b)) % 4 for b in group}
             for t in group}
    cases = 0
    for high in product(range(4), repeat=4):
        section = [add(x, tuple(2*y for y in binary[j]))
                   for x, j in zip(binary, high)]
        outside = {}
        for b, u in product(section, binary):
            word = add(b, u)
            key = add(word, u)
            assert key not in outside
            outside[key] = b, u
        assert len(outside) == len(group)
        f = {b: i+1 for i, b in enumerate(section)}
        nu = {}
        for t in group:
            count = [0]*4
            for b, val in f.items():
                count[phase[t][b]] += val
            nu[t] = (count[0]-count[2])**2+(count[1]-count[3])**2
        for d in group:
            direct = sum(v*f.get(add(b, d), 0) for b, v in f.items())
            real = sum(v*(1, 0, -1, 0)[phase[t][d]] for t, v in nu.items())
            imag = sum(v*(0, 1, 0, -1)[phase[t][d]] for t, v in nu.items())
            assert real == len(group)*direct and not imag
            if d != (0, 0) and all(x % 2 == 0 for x in d):
                assert direct == 0
            cases += 1
        # 额外核验正负系数的平均平移二范数。
        signs = (1, -1, -1, 1)
        x = sum(sum(v*f.get(add(b, u), 0)
                    for u, v in zip(binary, signs))**2 for b in group)
        y = sum(nu[t]*sum(v*w*(1, 0, -1, 0)[(phase[t][u]-phase[t][z]) % 4]
                          for u, v in zip(binary, signs)
                          for z, w in zip(binary, signs)) for t in group)
        assert len(group)*x == y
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
    factor = mul(ent, inv(log(tau)))
    root = Q("1.732050807568877"), Q("1.732050807568878")
    assert root[0]**2 < 3 < root[1]**2
    s = mul(plus(2, neg(root)), Q(1, 4))
    t = plus(1, neg(s))
    c2 = plus(mul(2, r, log(4)), neg(mul(plus(1, mul(-2, r)), log(t))))
    bounds(c2, "0.99992063277", "0.99992063278")
    bounds(mul(4, r, log(2)), "0.97957", "0.97958")
    bounds(mul(factor, log(plus(mul(2, tau), -1))), "1.0004", "1.0005")
    bounds(mul(factor, log("3.555")), "0.9983", "0.9984")
    assert mul(factor, log(plus(tau, "3.01")))[1]+Q(".1") < mul(6, r, log(2))[0]
    assert mul(factor, Q(3, 2), inv(plus(tau, "3.01")))[1] < Q(".23")
    assert mul(2, r, log(2))[0] > Q(".48")

    # 只用状态锥三个边界上的线性系数，另核验第二处折点。
    assert Q("3.417") < Q("2.1")*Q(".8")*Q("2.179")
    assert Q("1.52")**2 > Q("2.3") and Q("1.90")**2 > Q("3.6")
    assert 4*tau[0]-1-4*Q("1.52") > Q(".4")*Q("1.1")
    assert 1+4*Q("1.90") < 4*Q("3.555")
    for x in (0, Q(".8"), 1):
        lhs = Q(".179")*(1-x)+Q(".3555")*max(0, x-Q(".8"))
        assert lhs >= Q(".0358") > (2*tau[1]-1-Q("3.555"))*Q("3.397")
    return "0.99992063277 至 0.99992063278"


if __name__ == "__main__":
    print(f"模四截面的字符相关 {check_sections()} 组，"
          f"两档费用 {check_cost()}，修正势的系数均通过。")
