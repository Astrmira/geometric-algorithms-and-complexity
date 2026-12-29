"""核验 2062、2063 的两向格、连续分界、窗口及交比系数变换。"""
from collections import defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from math import comb


def grids():
    m, t = 37, 5
    width = F(t, m)
    pieces = defaultdict(set)
    splits = defaultdict(set)
    copies = defaultdict(list)
    flags = 0
    for i, j, b in product(range(-12, 13), range(-9, 10), range(-20, 21)):
        x, s, beta = F(i, m), F(j, m), F(b, m*m)
        y = x*s + beta + F((i+s*m+b) % 5 - 2, m**5)
        x0, s0 = (x//width)*width, (s//width)*width
        xx, ss = (x-x0)/width, (s-s0)/width
        yy, bb = (y-s0*(x-x0))/width**2, (beta+x0*s)/width**2
        shift = yy//1
        assert 0 <= xx < 1 and 0 <= ss < 1
        assert yy-ss*xx-bb == (y-s*x-beta)/width**2
        assert 0 <= yy-shift < 1 and abs(bb-shift) <= 4
        for vertex, a, u in ((("行", j, b), i, xx), (("点", x, y), j, ss)):
            cell = (vertex, x0, s0)
            splits[cell].add((shift, bb//1))
            pieces[vertex].add(cell)
            copies[cell].append((a, u))
        flags += 1
    assert max(map(len, splits.values())) <= 5
    for cell, neighbors in copies.items():
        assert len(neighbors) <= t+1
        neighbors.sort()
        assert all(b[1]-a[1] >= F(1,t) for a,b in zip(neighbors,neighbors[1:]))
    for slots in pieces.values():
        ends = sorted((min(copies[cell])[0],max(copies[cell])[0]) for cell in slots)
        assert all(a[1] < b[0] for a,b in zip(ends,ends[1:]))
    return flags, len(copies)


def windows():
    # 保留项可以有缺口，在恰好一个副本内的分界才收费。
    cases = 0
    for keep in product((0,1),repeat=8):
        ids = [i for i,b in enumerate(keep) if b]
        for mask in range(128):
            stops = [i for i in range(7) if mask >> i & 1]
            groups = defaultdict(set)
            for i in ids:
                groups[i//3].add(sum(j<i for j in stops))
            assert sum(len(g)-1 for g in groups.values()) <= len(stops)
            cases += 1
    for w in range(3,12):
        n = 3*w+2
        boxes = [range(i,min(n,i+2*w)) for i in range(0,n,w)]
        assert all(sum(j in box for box in boxes) <= 2 for j in range(n))
        for a,b,c,d in combinations(range(n),4):
            if d-a <= w:
                assert all(u in boxes[a//w] for u in (a,b,c,d))
    return cases


def change_basis():
    # 在单项式基上检查齐次代入和反代，不依赖符号运算软件。
    for d in range(1,19):
        for j in range(d+1):
            q = [0]*(d+1)
            for a in range(d-j+1):
                t = a+j
                for h in range(d-t+1):
                    q[t+h] += comb(d-j,a)*(-1)**a*2**(d-j-a+t)*comb(d-t,h)
            assert q == [2**d if i==j else 0 for i in range(d+1)]
    return sum(range(2,20))


if __name__ == "__main__":
    a,b = grids()
    print(f"核验两向格中的 {a} 面旗和 {b} 份顶点副本。")
    print(f"核验 {windows()} 种删项分界组合及短窗口覆盖。")
    print(f"核验交比反代的 {change_basis()} 个基向量。")
