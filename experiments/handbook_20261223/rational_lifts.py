"""取整超平面在定次有理提升下的独立整数及分数复算。"""
from fractions import Fraction
from itertools import combinations, combinations_with_replacement, product
from math import comb

from rounded_hyperplanes import rank


def add(one, two):
    return tuple(a+b for a, b in zip(one, two))


def variables(count):
    return [tuple(int(i == j) for i in range(count)) for j in range(count)]


def monomials(count, degree):
    for indices in combinations_with_replacement(range(count), degree):
        yield tuple(indices.count(i) for i in range(count))


def check_products():
    total = 0
    equality = 0
    for count, max_degree in [(2, 6), (3, 4), (4, 3), (5, 2)]:
        var = variables(count)
        for degree in range(max_degree+1):
            for b in range(1, min(count+1, comb(count+degree-1, degree))+1):
                for group in combinations(monomials(count, degree), b):
                    seen = {add(u, v) for u in group for v in var}
                    assert len(seen) >= count*b-comb(b, 2)
                    equality += len(seen) == count*b-comb(b, 2)
                    total += 1
    for t in range(1, 50):
        b = t+1
        assert b+t*b-comb(b, 2) == comb(t+2, 2)
        assert b+(t+1)*b-comb(b, 2) == comb(t+3, 2)-1
        assert t+comb(t+2, 2) == comb(t+3, 2)-2
    print(f"首项乘法的碰撞核验 {total} 组，计数下界取等 {equality} 组。")


def substitute(mono, p, scale):
    """把末变量代入 p 与前面各变量的线性组合加上缩放的新末变量。"""
    base = (*mono[:-1], 0)
    terms = {base: 1}
    options = [(u, value) for u, value in zip(variables(len(mono)), (*p, scale))
               if value]
    for _ in range(mono[-1]):
        result = {}
        for v, mult in terms.items():
            for u, value in options:
                key = add(u, v)
                result[key] = result.get(key, 0)+mult*value
        terms = {key: value for key, value in result.items() if value}
    return terms


def check_composition():
    total = 0
    for k, d in [(2, 7), (3, 5), (4, 4)]:
        p = tuple(range(-1, k-1))
        for q in product(range(-1, 2), repeat=k):
            for mono in monomials(k+1, d):
                actual = {}
                for v, a in substitute(mono, p, 2).items():
                    for w, b in substitute(v, q, 3).items():
                        actual[w] = actual.get(w, 0)+a*b
                expected = substitute(mono, tuple(x+2*y for x, y in zip(p, q)), 6)
                assert {w: b for w, b in actual.items() if b} == expected
                total += 1
    print(f"二次缩放中各系数层的复合恒等式核验 {total} 份。")


def rank_layers(group, p):
    rows = [substitute(mono, p, 1) for mono in group]
    keys = sorted(set().union(*rows))
    assert rank([[row.get(w, 0) for w in keys] for row in rows]) == len(group)
    ranks = [rank([[row.get(w, 0) for w in keys if w[-1] <= j] for row in rows])
             for j in [0, 1]]
    return tuple(len(group)-r for r in ranks)


def check_ranks():
    total = 0
    for t in range(1, 6):
        # t 个水平变量中包括常数坐标，后两个变量分别是缺平方轴与高度。
        for degree in (2, 3, 6):
            common = (degree-2,)+(0,)*(t+1)
            critical = [add(u, common) for u in monomials(t+2, 2)
                        if max(u[-2:]) < 2]
            plane = [add(u, common) for u in monomials(t+2, 2) if u[-2] == 0]
            assert len(critical) == comb(t+3, 2)-2
            for tangential in product(range(-1, 2), repeat=min(t, 3)):
                for c in (-2, 0, 1):
                    p = (*tangential, *([1]*(t-len(tangential))), c)
                    assert rank_layers(critical, p) == (t+(c == 0), 0)
                    assert rank_layers(plane, p) == ((t+1, 1) if c == 0 else (0, 0))
                    if c:
                        # 限制在正常方向上的秩应精确等于临界门槛减去 t。
                        assert len(critical)-rank_layers(critical, p)[0] == comb(t+2, 2)
                    total += 2
    print(f"临界例外、双因子平面及限制后的齐次式秩核验 {total} 份。")


def check_cones():
    total = 0
    for data in combinations(range(-5, 6), 4):
        for sign in (1, -1):
            den = [sign*(1+x*x) for x in data]
            numer = [2+x**3 for x in data]
            for weights in product(range(1, 4), repeat=4):
                for mass in (Fraction(1, 2), Fraction(1), Fraction(3, 2)):
                    coeff = [mass*v/sum(weights) for v in weights]
                    denom = sum(a*b for a, b in zip(coeff, den))
                    num = sum(a*b for a, b in zip(coeff, numer))
                    beta = [a*b/denom for a, b in zip(coeff, den)]
                    assert min(beta) > 0 and sum(beta) == 1
                    assert sum(b*u/v for b, u, v in zip(beta, numer, den)) == num/denom
                    total += 1
    print(f"两种分母符号及截断锥三个质量层的凸组合核验 {total} 份。")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    check_products()
    check_composition()
    check_ranks()
    check_cones()
    print("定次有理提升有限核验通过。")
