"""手册第二问 1902 至 1906。有限核验双路径、对偶换元、选路重数与消元。"""
from collections import defaultdict
from fractions import Fraction as Q
from itertools import product
from math import comb
from random import Random

import numpy as np


def integer_box(r):
    """横坐标、斜率用同一单位，纵坐标与截距的单位是它的平方。"""
    base = list(product(range(-r, r + 1), range(-r*r, r*r + 1)))
    index = {pair: j for j, pair in enumerate(base)}
    matrix = np.zeros((len(base), len(base)), dtype=np.int64)
    for p, (x, y) in enumerate(base):
        for s in range(-r, r + 1):
            line = s, y-s*x
            if line in index:
                matrix[p, index[line]] = 1
    return base, matrix


def read_walks(labels, matrix):
    """直接枚举所有路径，按两端合并，同时核对两个中间参数的关系。"""
    left = [list(map(int, np.flatnonzero(a))) for a in matrix]
    right = [list(map(int, np.flatnonzero(a))) for a in matrix.T]
    walks = defaultdict(list)
    exceptional = 0
    for p, (x, y) in enumerate(labels):
        for i in left[p]:
            t, b0 = labels[i]
            for q in right[i]:
                u, v = labels[q]
                for j in left[q]:
                    s, b = labels[j]
                    assert b0 == y-t*x == v-t*u
                    assert y-s*x-b == (t-s)*(x-u)
                    assert b == y-t*x+(t-s)*u
                    assert -b == u*s-v
                    if t == s or x == u:
                        exceptional += 1
                        assert i == j or p == q
                    else:
                        assert Q(b-y+t*x, t-s) == u
                        assert Q(b-y+s*u, u-x) == t
                    walks[p, j].append((t, u))
    W = matrix @ matrix.T @ matrix
    assert len(walks) == np.count_nonzero(W)
    assert all(len(a) == W[p, j] for (p, j), a in walks.items())
    B = matrix @ matrix.T
    assert sum(len(a)**2 for a in walks.values()) == int(np.trace(B @ B @ B))
    assert exceptional == int(np.sum(matrix.sum(axis=0)**2)
                              + np.sum(matrix.sum(axis=1)**2)-matrix.sum())
    return walks, W, exceptional


def independent_columns(rows):
    """用有理行消元检查有限求值表的列秩。"""
    echelon = {}
    for row in rows:
        cur = list(map(Q, row))
        for c, a in enumerate(cur):
            if a == 0:
                continue
            if c not in echelon:
                echelon[c] = [z/a for z in cur]
                break
            pivot = echelon[c]
            cur = [u-a*v for u, v in zip(cur, pivot)]
        if len(echelon) == len(row):
            return len(echelon)
    return len(echelon)


def paired_records(labels, walks, W):
    """在共同起点取一条路，另一侧仍逐路计数。"""
    support = (W > 0).astype(np.int64)
    common = support @ support.T
    col = support.sum(axis=0)
    assert int(common.sum()) == sum(int(x)**2 for x in col)
    assert int(common.sum())*len(labels) >= int(support.sum())**2
    assert int(np.sum(common**2)) == int(np.sum((support.T @ support)**2))
    p0 = int(np.argmax(common.sum(axis=1)))
    choices = Random(1904)
    first = {j: choices.choice(a)[0] for (p, j), a in walks.items() if p == p0}
    p = max((v for v in range(len(labels)) if v != p0), key=lambda v: common[p0, v])
    data = [(t, *labels[j], t0) for j, t0 in first.items()
            for t, u in walks.get((p, j), ())]
    assert len(data) == sum(int(W[p, j]) for j in first)
    assert sum((p, j) in walks for j in first) == common[p0, p]
    exponents = [c for c in product(range(4), repeat=4) if sum(c) <= 3]
    assert len(exponents) == comb(7, 4)
    def evaluate(v):
        return [v[0]**a*v[1]**b*v[2]**c*v[3]**d for a, b, c, d in exponents]
    rank = independent_columns(evaluate(v) for v in data)
    assert rank == len(exponents)
    print("双路径核验，共同起点和第二起点", labels[p0], labels[p],
          "四元记录数", len(data), "三次及以下求值秩", rank)


def sign_and_elimination():
    """取平面抛物线和竖切，核对符号区间，同时验证有二值分支的消元。"""
    cuts = list(range(-9, 10))
    signs = set()
    for h in range(-25, 26, 2):
        x = Q(h, 2)
        y = x*x
        signs.add(tuple(x > a for a in cuts))
        assert y == x*x
    assert len(signs) == len(cuts)+1
    for s, b, u in product(range(-5, 6), repeat=3):
        for z, w in product((-1, 1), repeat=2):
            t = z*(u+s)
            v = w*(u-b)
            assert (t*t+v*v-(s+b)**2)**2 == 4*t*t*v*v
    for h in range(4):
        k = h+1
        for d in range(2, 9):
            for L in (2**j for j in range(32)):
                if (L+1)**k > d**k * comb(h+2*k*d*L, h):
                    break
            else:
                raise AssertionError("降幂后的维数比较未通过")
    print("曲线严格符号类", len(signs), "多值读取的四元关系和降幂维数核验通过。")


def check():
    labels, matrix = integer_box(4)
    walks, W, exceptional = read_walks(labels, matrix)
    print("两侧各", len(labels), "个标号，旗数", int(matrix.sum()),
          "三步路数", int(W.sum()), "终点对数", len(walks),
          "六步闭游走数", int(np.sum(W**2)), "换元零分母数", exceptional)
    paired_records(labels, walks, W)
    sign_and_elimination()


if __name__ == "__main__":
    check()
