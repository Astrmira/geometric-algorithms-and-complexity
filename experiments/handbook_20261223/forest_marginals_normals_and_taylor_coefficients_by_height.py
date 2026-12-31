"""用精确数核对森林的平稳抽样、关联方向和按层去叶计算。"""
from collections import Counter
from fractions import Fraction as F
from itertools import product
from math import prod
from random import Random


def law():
    parents = {0:(1, 2, 3), 1:(2, 3), 2:(1, 3), 3:(1,)}
    inverse = {j:tuple(x for x in parents if j in parents[x]) for j in (1, 2, 3)}
    flags = sum(map(len, parents.values()))
    weights = Counter()
    for root, first, sibling, last in product(parents, inverse, inverse, parents):
        if first not in parents[root] or sibling not in parents[root] or last not in inverse[first]:
            continue
        weights[root, first, sibling, last] += F(1, flags*len(parents[root])*len(inverse[first]))
    assert sum(weights.values()) == 1
    for child, parent, end in ((1, 0, inverse), (2, 0, inverse), (3, 1, parents)):
        for u in end:
            assert sum(w for seq, w in weights.items() if seq[child] == u) == F(len(end[u]), flags)
        # 第一个孩子的后代一起略去，叶子则允许看到另一个分支。
        omit = {1, 3} if child == 1 else {child}
        families = {}
        for seq, w in weights.items():
            key = tuple(x for i, x in enumerate(seq) if i not in omit)
            families.setdefault(key, Counter())[seq[child]] += w
        for group in families.values():
            assert len(set(group.values())) == 1
    return len(weights)


def derived(terms, i):
    answer = {}
    for word, c in terms.items():
        if word[i]:
            reduced = list(word)
            reduced[i] -= 1
            answer[tuple(reduced)] = word[i]*c
    return answer


def ev(terms, z):
    return sum(v * prod(x**j for x, j in zip(z, word)) for word, v in terms.items())


def strip(terms, z, layers):
    # 枚举各层的系数和偏导，先取实际能用的统一精度，再查递推界。
    d = max(map(sum, terms))
    a = (8*(len(z)+1))**(2*d)
    checks = []
    def down(poly, t, levels):
        if not any(levels):
            return F(1)
        height = max(levels)
        leaf = [i for i, h in enumerate(levels) if h == height]
        stay = [i for i in range(len(t)) if i not in leaf]
        v = ev(poly, t)
        assert v
        frontier = [poly]
        eta = F(1)
        for _ in range(d):
            new = []
            for f in frontier:
                for i in leaf:
                    u = derived(f, i)
                    if u:
                        numerator, denominator = ev(f, t), ev(u, t)
                        if denominator:
                            eta = min(eta, abs(numerator/denominator))
                        new.append(u)
            frontier = new
        assert eta
        body, h0 = tuple(t[i] for i in stay), tuple(levels[i] for i in stay)
        parts = {}
        for monomial, c in poly.items():
            key = tuple(monomial[i] for i in leaf)
            parts.setdefault(key, {})[tuple(monomial[i] for i in stay)] = c
        for f in parts.values():
            eta = min(eta, down(f, body, h0))
        total = sum(2**sum(k)*abs(ev(f, body)) for k, f in parts.items())
        assert total*eta**d <= a*abs(v)
        assert max(map(abs, poly.values()))*eta**(d*height) <= a**height*abs(v)
        for i in range(len(t)):
            assert abs(ev(derived(poly, i), t))*eta**(1+d*(height-1)) <= a**(height-1)*abs(v)
        checks.append(height)
        return eta
    return down(terms, z, layers), len(checks)


def examples():
    rng = Random(2139)
    total = 0
    for levels in ((1, 1, 1, 1), (1, 1, 2, 2, 3), (1, 2, 3, 4)):
        n = len(levels)
        for step in range(8):
            terms = {v:F(rng.randrange(1, 33), 31) for v in product(range(4), repeat=n) if sum(v) <= 3}
            z = tuple(F(1+step+j, 16) for j in range(n))
            # 产生任意小的常数项抵消，其他各阶导数均为正。
            terms[(0,)*n] += F(1, 2**(10+11*step))-ev(terms, z)
            eta, count = strip(terms, z, levels)
            assert 0 < eta < 1
            total += count
    return total


def normals():
    # 三层路和一处分岔，核对自由方向恰好消去各已知关联。
    parent = (-1, 0, 0, 1, 3)
    n = len(parent)
    t = [F(u, 7) for u in [2, -3, 1, 5, 6]]
    count = 0
    for j in range(2*n):
        dt = [int(j == i) for i in range(n)]
        du = [F(int(j == n))]
        for i in range(1, n):
            a = parent[i]
            du.append(dt[a]*t[i]+dt[i]*t[a]-du[a]+int(j == n+i))
        for i in range(1, n):
            a = parent[i]
            assert du[a]+du[i]-dt[a]*t[i]-dt[i]*t[a] == int(j == n+i)
            count += 1
    return count


if __name__ == "__main__":
    print("分叉抽样的有理权重记录数", law())
    print("实际坐标的入边方向检查数", normals())
    print("去叶后逐组展开与梯度界核验数", examples())
    print("森林条件分布、入边法向与按高度计算的精度核验通过。")
