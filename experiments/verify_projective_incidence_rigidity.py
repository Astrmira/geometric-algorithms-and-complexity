"""用有理数复算笔记 754 至 762 中的微分、标架和指数计算。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product

from verify_one_direction_and_orientation_rays import 内积, 单位, 朝向, 行列式, 行化简


记录 = Counter()


def 秩(行, n):
    return len(行化简(行, n)[1])


def 叉积(u, v):
    return tuple(u[(i+1) % 3]*v[(i+2) % 3]-u[(i+2) % 3]*v[(i+1) % 3]
                 for i in range(3))


def 作用(A, x):
    return tuple(内积(r, x) for r in A)


def 求逆(A):
    原增广 = [tuple(r)+单位(3, j) for j, r in enumerate(A)]
    结果, 列, _ = 行化简(原增广, 6)
    assert 列 == [0, 1, 2]
    return [r[3:] for r in 结果]


def 方程维数():
    for d in range(2, 9):
        幂组 = [(e, i, j) for e in range(2) for i in range(d+1)
              for j in range(d-i+1)]
        n = len(幂组)
        系数 = defaultdict(lambda: [0]*n)
        # 直接展开沿斜率 s 的方向二阶导数，点速度依次为 u 和 v。
        for k, (e, i, j) in enumerate(幂组):
            for a, b in [(2, 0), (1, 1), (0, 2)]:
                if i < a or j < b:
                    continue
                因子 = i*(i-1) if a == 2 else (j*(j-1) if b == 2 else 2*i*j)
                系数[i-a, j-b, b+1-e][k] += (2*e-1)*因子
        assert n-秩(系数.values(), n) == 8
        记录["多项式运动空间"] += 1


def 点线表(n):
    点 = [(F(i+n*j), F(j)) for j in range(n) for i in range(n)]
    线 = defaultdict(set)
    for i, j in combinations(range(len(点)), 2):
        x, y = 点[i]
        u, v = 点[j]
        s = (y-v)/(x-u)
        线[s, y-s*x] |= {i, j}
    return 点, [(s, b, sorted(w)) for (s, b), w in 线.items() if len(w) >= 3]


def 运动(点, 线, 向量):
    u, a, b, v, c, d, h, k = 向量
    速度 = []
    for x, y in 点:
        速度.extend([u+a*x+b*y+x*(h*x+k*y), v+c*x+d*y+y*(h*x+k*y)])
    for s, t, _ in 线:
        速度.extend([c+(d-a)*s-b*s*s+t*(h+s*k), v-s*u+(d-s*b)*t+k*t*t])
    return 速度


def 两类微分(点, 线, 预期):
    n = 2*len(点)
    N = n+2*len(线)
    x = tuple(p[0] for p in 点)
    关联系数, 三点系数 = [], []
    for i, (s, b, w) in enumerate(线):
        for j in w:
            行 = [0]*N
            行[2*j:2*j+2] = [-s, 1]
            行[n+2*i:n+2*i+2] = [-x[j], -1]
            关联系数.append(行)
        for 三点 in combinations(w, 3):
            法向 = 朝向(x, 三点)
            行 = [分量 for t in 法向 for 分量 in (-s*t, t)]
            三点系数.append(行)
            # 直接对三点行列式逐坐标取一次差分，符号由列次序确定。
            P = [点[j]+(1,) for j in 三点]
            assert not 行列式(P)
            for h, j in enumerate(三点):
                for e in range(2):
                    新点 = list(P)
                    新点[h] = tuple(c+(a == e) for a, c in enumerate(P[h]))
                    assert 行列式(新点) == -行[2*j+e]
                    记录["共线式一阶系数"] += 1
    assert N-秩(关联系数, N) == n-秩(三点系数, n) == 预期
    基 = [运动(点, 线, 单位(8, j)) for j in range(8)]
    assert 秩(基, N) == 8
    for 行, v in product(关联系数, 基):
        assert not 内积(行, v)
        记录["射影速度代回"] += 1
    return len(关联系数)


def 变换和固定(点, 线, 预期, 边数):
    P = [p+(1,) for p in 点]
    L = [(-s, F(1), -b) for s, b, _ in 线]
    全部 = list(combinations(range(len(P)), 3))
    面积 = {w: 内积(P[w[0]], 叉积(P[w[1]], P[w[2]])) for w in 全部}
    框 = max(全部, key=lambda v: abs(面积[v]))
    C逆 = 求逆(list(zip(*(P[j] for j in 框))))
    重心 = [作用(C逆, p) for p in P]
    第四 = max(range(len(P)), key=lambda i: min(map(abs, 重心[i])))
    框 += (第四,)
    g = 重心[第四]
    assert all(g) and len(set(框)) == 4
    G = [tuple(c/g[j] for c in row) for j, row in enumerate(C逆)]
    逆转置 = list(zip(*求逆(G)))
    乘子, 点图, 线图 = [], [], []
    for w in 重心:
        j = max(range(3), key=lambda j: abs(w[j]))
        assert F(1, 3) <= abs(w[j]) <= 1
        乘子.append(g[j]/w[j])
        点图.append(j)
    P新 = [tuple(c*a for a in 作用(G, p)) for c, p in zip(乘子, P, strict=True)]
    assert [P新[i] for i in 框] == [单位(3, j) for j in range(3)]+[(1, 1, 1)]
    L新 = []
    for l in L:
        q = 作用(逆转置, l)
        j = max(range(3), key=lambda j: abs(q[j]))
        L新.append(tuple(c/q[j] for c in q))
        线图.append(j)
    因子 = 行列式(G)
    for w in 全部:
        量 = 因子*面积[w]
        for j in w:
            量 *= 乘子[j]
        assert 量 == 行列式([P新[j] for j in w])
        记录["齐次面积换算"] += 1
    变量 = [(i, j) for i, 图 in enumerate(点图+线图) if i not in 框
          for j in range(3) if j != 图]
    d = len(变量)
    M = []
    for i, l in enumerate(L新):
        for j, p in enumerate(P新):
            assert bool(内积(p, l)) == bool(内积(P[j], L[i]))
            if j in 线[i][2]:
                M.append([l[k] if u == j else p[k] if u == len(P)+i else 0
                          for u, k in 变量])
    assert len(M) == 边数 and d-秩(M, d) == 预期-8
    记录["固定标架前后的核维数"] += 1


def 指数检查():
    assert F(2, 3)-F(19, 30) == F(1, 30)
    assert F(19, 30) > F(63, 100) > F(5, 8) > F(3, 5) > F(11, 20) > F(27, 50)
    assert 180*F(19, 30)+4 == 118 and 200-120 == 80
    for j in range(1, 2001):
        d = 24+F(j, 63)
        p = F(2, 3)-1/d
        assert F(1, 5)-1+1/(2*p) < 0 and 1-5*p/3 < 0
        assert d/2*(F(3, 2)-2*p) == d/12+1
        assert d*p+1 == 2*d/3 and 2+d*(2*p-1)+F(1, 2) == d/3+F(1, 2) < d/2
        assert d*(p-F(1, 2))+1 == d/6 < d/4-F(1, 4)
        assert 2/(3*d) < F(1, 36)
        记录["点线密度指数"] += 1


if __name__ == "__main__":
    方程维数()
    指数检查()
    for 边长, 维数 in [(3, 10), (4, 8), (5, 8)]:
        点列, 线列 = 点线表(边长)
        关联数 = 两类微分(点列, 线列, 维数)
        变换和固定(点列, 线列, 维数, 关联数)
        print(f"网格边长 {边长}，点 {len(点列)}，线 {len(线列)}，关联 {关联数}，微分核维数 {维数}")
    for 项目, 次数 in 记录.items():
        print(f"{项目}通过 {次数} 项")
