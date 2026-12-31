"""核验曲线坐标的维数、精确限制和基的归一。"""
from fractions import Fraction as Q
from itertools import combinations
from math import comb


def capacity(d, k):
    return sum(max(0, d + 1 - 2*j + j//k) for j in range(d+1))


def rank(rows):
    """对稀疏有理行作精确消元。"""
    pivots = {}
    for row in rows:
        v = {j: Q(x) for j, x in row.items() if x}
        while v:
            j = min(v)
            a = v[j]
            if j not in pivots:
                pivots[j] = {t: b/a for t, b in v.items()}
                break
            for t, b in pivots[j].items():
                h = v.get(t, 0) - a*b
                if h:
                    v[t] = h
                else:
                    v.pop(t, None)
    return len(pivots)


def restrictions(d, centers, powers):
    """逐套代入纵坐标平移，收集超次项与负次项。"""
    mons = [(a, b) for b in range(d+1) for a in range(d-b+1)]
    for c, g in zip(centers, powers):
        rows = {}
        for j, (a, b) in enumerate(mons):
            for l in range(b+1):
                x = a + g*(b-l)
                if x < 0 or x+l > d:
                    rows.setdefault((x, l), {})[j] = comb(b, l) * c**(b-l)
        yield from rows.values()


def check_products(d, k):
    """用系数卷积逐套展开循环乘积，不预设总次数。"""
    for center in range(k):
        h = {(0, 0): 1}
        for j in range(d+1):
            assert h[0, j] == 1
            deg = max((a+b) for (a, b), v in h.items() if v)
            assert deg <= 2*j-j//k
            u = {}
            for (a, b), v in h.items():
                u[a, b+1] = u.get((a, b+1), 0) + v
                u[a+2, b] = u.get((a+2, b), 0) + (center-j % k)*v
            h = u


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def remove(v, e):
    return [x - y*Q(dot(v, e), dot(e, e)) for x, y in zip(v, e)]


def verify_columns():
    """用带分母的直线坐标检查投影只产生共同仿射改动。"""
    checks = 0
    for shift in (0, 1, -2, 10**20):
        data = [(Q(x), Q(a*x+b), Q(b)) for a, b in ((3, 1), (5, 4), (7, -3))
                for x in range(6)]
        denom = [(1+x*x) * (2 + b*b) for x, y, b in data]
        first = [x*u for u, (x, y, b) in zip(denom, data)]
        z = [u*(y+shift*(x+2)) for u, (x, y, b) in zip(denom, data)]
        num = remove(remove(z, denom), remove(first, denom))
        assert dot(num, denom) == dot(num, first) == 0 and dot(num, num) > 0
        for start in (0, 6, 12):
            for i, j, k in combinations(range(start, start+6), 3):
                a, b, c = [num[t]/denom[t] for t in (i, j, k)]
                assert (b-a)*(k-i) == (c-a)*(j-i)
                checks += 1
    return checks


def verify_local():
    """先只用基乘一个字母，再和直接在整条曲线上求值比较。"""
    cases = 0
    for slope in (-3, 0, 2):
        for t in (Q(1, 7), Q(-5, 3), Q(2)):
            v = t, t*t+slope*t+5
            table = {(0, 0): Q(1)}
            for h in range(1, 8):
                new = {}
                for (a, b), value in table.items():
                    for u, (s, r) in enumerate(((0, 0), (1, 0), (0, 1), (2, 0), (1, 1), (0, 2))):
                        assert a+b <= 2*(h-1) and a+b+s+r <= 2*h
                        out = value * (1, v[0], v[1], v[0]**2, v[0]*v[1], v[1]**2)[u]
                        assert out == v[0]**(a+s) * v[1]**(b+r)
                        assert new.setdefault((a+s, b+r), out) == out
                        cases += 1
                assert len(new) == comb(2*h+2, 2)
                table = new
    return cases


def main():
    count = 0
    for d in range(1, 161):
        b = (d+2)**2//4
        vals = [capacity(d, k) for k in range(1, d+3)]
        assert vals[0] == comb(d+2, 2) and vals[-1] == b
        assert all(x >= y for x, y in zip(vals, vals[1:]))
        assert sum(x > b for x in vals) == (d+1)//2
        count += len(vals)
    for d in range(1, 13):
        n = comb(d+2, 2)
        for k in range(1, 2+(d+1)//2):
            centers = list(range(1, k))
            for power in (2, -1):
                dim = n - rank(restrictions(d, centers, [power]*len(centers)))
                assert dim == capacity(d, k)
                count += 1
            check_products(d, k)
        for power in (3, 4, -2, -3):
            assert n - rank(restrictions(d, [1], [power])) <= (d+2)**2//4
            count += 1
    for d, threshold in zip(range(2, 7), [5, 8, 11, 15, 20]):
        assert capacity(d, 2)+1 == threshold
    print("分组与有理限制核验", count, "项通过")
    print("共同乘法与仿射归一核验", verify_local()+verify_columns(), "项通过")


if __name__ == "__main__":
    main()
