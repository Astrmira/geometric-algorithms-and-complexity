"""用整数和分数复核笔记 2098 至 2100 中的路径恒等式及指数分段。"""
from collections import defaultdict
from fractions import Fraction as F
from itertools import combinations, product


def plus(l, p):
    return [(x+p[0], y+p[1]) for x, y in l]


def double(l):
    return [(2*x, 2*y) for x, y in l]


def exact_rates():
    # 直线 (x,y) 表示 x + y ε。按每次平均后的斜率递推。
    aff = [(0, 2)]
    for dim in [(1, -1), (1, 0), (1, -1)]:
        aff = sorted(set(double(aff) + plus(aff, dim)))
    candidates = sorted(set([F(0), F(1, 2)] + [F(c-a, b-d)
                        for (a,b),(c,d) in combinations(aff, 2)
                        if b != d and 0 < F(c-a,b-d) < F(1,2)]))
    simple = [(0,16), (1,7), (2,3), (3,0)]
    def score(seq, e):
        return min(a+b*e for a,b in seq)
    for e in candidates:
        assert score(aff, e) == score(simple, e)
    assert all(pair in aff for pair in simple)
    for k in range(1, 12):
        t = min(F(3, k+2), F(1, 2))
        assert score(aff, t) >= min(k*t, 3-2*t)
        # 右端在 t 之后严格下降，左端的有效斜率非负。
        if t < F(1,2):
            assert score(aff, F(1,2)) > 2
    for k in range(12, 101):
        e = F(3, k+2)
        assert score(aff, e) < k*e
    assert score(aff, F(2,9)) == 3-2*F(2,9)
    assert score(aff, F(3,14)) == F(5,2)
    assert F(12*3,14)-score(aff, F(3,14)) == F(1,14)
    print("分段包围通过。第十二条路在精度指数 3/14 处，原估计相差 1/14。")


def finite_table(m):
    # 整数格构型。横坐标 x/m，纵坐标 y/m²，行参数 s/m 与 b/m²。
    lines = list(product(range(m), range(m*m)))
    flags = {l: [(x,l[0]*x+l[1]) for x in range(m)] for l in lines}
    at = defaultdict(list)
    for i in lines:
        for q in flags[i]:
            at[q].append(i)
    return lines, flags, at


def count_graph():
    lines, flags, at = finite_table(3)
    c = {(i,j):len(set(flags[i]).intersection(flags[j])) for i in lines for j in lines}
    l = {(i,j):sum(c[i,h]*c[h,j] for h in lines) for i in lines for j in lines}
    for k in (1, 2, 3):
        total = 0
        for indices in product(lines, repeat=k):
            s = 0
            for j in lines:
                v = 1
                for i in indices:
                    v *= c[j,i]
                s += v
            total += s*s
        assert total == sum(v**k for v in l.values())
    print("两步路星形记录的二次矩与四步重数的逐项幂和完全相等。")


def cells():
    m = 4
    js, flags, at = finite_table(m)
    # 保留每对起终标号的第一条无回退路径，枚举时不使用浮点坐标。
    reports = {}
    for p in at:
        for i in at[p]:
            for q in flags[i]:
                if q == p:
                    continue
                for j in at[q]:
                    if j != i and j[0] != i[0]:
                        reports.setdefault((p,j), (i,q))
    for step in [1, 2, 4]:
        for mode in (0, 1):
            buckets = defaultdict(dict)
            for (p,j),(i,q) in reports.items():
                key = (p, (i[0] if mode == 0 else q[0])//step,
                       j[0]//step, j[1]//(step*m))
                buckets[key][j] = (i,q)
            equal = defaultdict(int)
            apart = defaultdict(int)
            for (p,_,_,_), bucket in buckets.items():
                for (j,(i,q)),(z,(t,h)) in product(bucket.items(),repeat=2):
                    if q == h:
                        assert i == t
                        equal[j,z] += 1
                    else:
                        apart[j,z] += 1
                    # 两组斜率或两组横坐标同格均可使用三面旗恒等式。
                    assert j[1] == p[1]-i[0]*p[0]+(i[0]-j[0])*q[0]
                    assert z[1] == p[1]-t[0]*p[0]+(t[0]-z[0])*h[0]
            for key in equal:
                assert equal[key] <= (m**3 if key[0]==key[1] else m**2)
            # 独立枚举同一末行的两个起点，核对按末行对先计数的恒等式。
            full = defaultdict(int)
            for j in js:
                ps = [p for p in at if (p,j) in reports]
                for p0,p1 in product(ps,repeat=2):
                    i0,q0 = reports[p0,j]
                    i1,q1 = reports[p1,j]
                    z0 = (i0[0] if mode == 0 else q0[0])//step
                    z1 = (i1[0] if mode == 0 else q1[0])//step
                    full[(j[0]//step,j[1]//(step*m),p0,z0,p1,z1)] += 1
            assert sum(v*v for v in full.values()) == sum(
                (equal[key]+apart[key])**2 for key in set(equal).union(apart))
    print("首步斜率和中间点横坐标两种读法、三档网格的重合数核验通过。")


if __name__ == "__main__":
    exact_rates()
    count_graph()
    cells()
