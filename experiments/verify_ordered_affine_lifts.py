"""笔记 432–437 的有理数复算。有限实例只检验局部恒等式及构造。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import comb


def rank(rows):
    """逐行消元，忽略全零行。"""
    basis = {}
    for row in rows:
        current = list(map(Q, row))
        for i in range(len(current)):
            v = current[i]
            if not v:
                continue
            if i not in basis:
                basis[i] = [a/v for a in current]
                break
            current = [a-v*b for a, b in zip(current, basis[i])]
    return len(basis)


def square(v):
    return [a*b for i, a in enumerate(v) for b in v[i:]]


def check_directions():
    """各步只见到前缀，后一坐标尚未给当前行赋方向。"""
    total = 0
    for k in range(1, 6):
        for entries in product((0, 1), repeat=comb(k, 2)):
            it = iter(entries)
            dirs = [(1,)+tuple(next(it) for _ in range(i)) for i in range(k)]
            charged = 0
            for i in range(k):
                later = dirs[i+1:]
                prefix = [v[:i+1] for v in later]
                lifted = [v[:i+2] for v in later]
                old = [square(v) for v in prefix]
                vertical = rank(lifted) > rank(prefix)
                depends = rank(old+[square(dirs[i])]) == rank(old)
                if not vertical:
                    assert rank([square(v) for v in lifted]) == rank(old)
                charged += int(vertical or depends)
            assert k-charged <= comb(charged+2, 2)
            total += 1
    return total


def check_construction():
    """先核对素数余数曲线，再核对对称平方的基和每一层的竖直方向。"""
    triples = 0
    for p in [17, 29, 43, 73, 101]:
        q = p//4
        f = [(x+q)**2 % p for x in range(q)]
        for x, y in combinations(range(q), 2):
            slope = Q(f[y]-f[x], y-x)
            assert slope not in (0, 1, 2)
            assert (f[y]-f[x]-(y-x)*(x+y+2*q)) % p == 0
        for x, y, z in combinations(range(q), 3):
            a = (y-x)*(f[z]-f[x])-(z-x)*(f[y]-f[x])
            assert a % p == (y-x)*(z-x)*(z-y) % p != 0
            triples += 1
    for s in range(1, 9):
        e = [tuple(int(i == j) for i in range(s)) for j in range(s)]
        directions = [(0,)*s]+e+[tuple(2*x for x in v) for v in e]
        directions.extend(tuple(x+y for x, y in zip(u, v))
                          for u, v in combinations(e, 2))
        dirs = [(1,)+v for v in directions]
        assert rank([square(v) for v in dirs]) == len(dirs) == comb(s+2, 2)
        for i in range(s):
            assert rank([v[:i+2] for v in dirs]) == i+2
    return triples


def form(points, triple):
    """各标号不随横坐标排序而改名，返回有符号内插残差。"""
    u, z, v = sorted(triple, key=lambda i: points[i][0])
    x, y = points[u]
    a, b = points[z]
    c, d = points[v]
    assert x < a < c
    f = [Q(0)]*len(points)
    f[u] = -(c-a)/(c-x)
    f[v] = -(a-x)/(c-x)
    f[z] = Q(1)
    return f, b+f[u]*y+f[v]*d


def check_amplification():
    """同一组三个目标标号的三次独立推导，内部标号每次重新编号。"""
    q, copies = 5, 3
    rho, bound, factor = Q(1, 2**100), 2**80, 100
    height = 200*rho
    targets = [Q(j, q+1) for j in range(1, q+1)]
    count = 0
    all_slopes = set()
    for triple in combinations(targets, 3):
        for _ in range(copies):
            slopes = [Q(10**9*(count+1)*1000**i) for i in range(4)]
            assert not all_slopes.intersection(slopes)
            all_slopes.update(slopes)
            count += 1
            anchors = [(x, -(1-rho)*x*x) for x in triple]+[(Q(1, 11), Q(0))]
            intercepts = [y-m*x for (x, y), m in zip(anchors, slopes)]
            points = [(x, y-rho*x*x) for x, y in anchors]
            rows = [[i] for i in range(4)]
            for i, j in combinations(range(4), 2):
                x = (intercepts[j]-intercepts[i])/(slopes[i]-slopes[j])
                assert 0 < x < 1
                rows[i].append(len(points))
                rows[j].append(len(points))
                points.append((x, slopes[i]*x+intercepts[i]-rho*x*x))
            assert len(set(x for x, _ in points)) == 10
            for i, row in enumerate(rows):
                x = Q(6+i, 13)
                row.append(len(points))
                points.append((x, slopes[i]*x+intercepts[i]-rho*x*x))

            def matrix():
                return [form(points, t)[0] for row in rows
                        for t in combinations(row[:4], 3)]

            target, residual = form(points, [0, 1, 2])
            assert rank(matrix()+[target]) == rank(matrix())+1
            x, y = points[9]
            points[9] = (x+rho**4, y)
            assert rank(matrix()+[target]) == rank(matrix()) == 8
            assert abs(residual) > bound*height/50
            for i, row in enumerate(rows):
                for j in row:
                    x, y = points[j]
                    assert abs(y-slopes[i]*x-intercepts[i]) < height/100
                for u, v in combinations(row, 2):
                    x, y = points[u]
                    a, b = points[v]
                    assert abs((b-y)/(a-x)-slopes[i]) < 10*height
                for t in combinations(row, 3):
                    assert 0 < form(points, t)[1] <= height/50
    assert min(all_slopes) > factor*200
    assert min(abs(a-b) for a, b in combinations(all_slopes, 2)) > factor*height
    return count


if __name__ == "__main__":
    print(f"前缀方向表 {check_directions()} 份，秩变化成立")
    print(f"余数曲线 {check_construction()} 个三元组，另核对八组对称平方基")
    print(f"四行推导 {check_amplification()} 份，均由不可推导变为精确可推导，放大超过 2 的 80 次方")
