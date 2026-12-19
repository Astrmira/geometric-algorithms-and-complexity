"""用整数与有理数复核外墙回弦、轻段二分、图的交接及实际降面。"""

from collections import Counter
from fractions import Fraction as F
from functools import lru_cache
from itertools import product
from random import Random

计数 = Counter()


def 根(左, 右, 左差, 右差):
    assert 左差 * 右差 < 0
    return 左 + F(左差, 左差-右差) * (右-左)


def 墙上检查():
    """在不等距折点间接有限截段，同时检查正向和反向截停。"""
    for 位置 in ((0, 1, 2, 3, 4, 5, 6), (0, 1, 4, 6, 7, 9, 14),
                 (0, 3, 4, 10, 12, 15, 19)):
        for 斜率 in ((9, 6, 3, 0, -3, -6), (8, 7, 6, 2, 0, -8)):
            高 = {0: 0}
            for a, b, s in zip(位置, 位置[1:], 斜率):
                高[b] = 高[a] + s*(b-a)

            def 弦(a, b, x):
                return 高[a]+F(高[b]-高[a], b-a)*(x-a)

            def 屋面(x):
                return min(高[a]+s*(x-a) for a, s in zip(位置, 斜率))

            for j in range(2, 5):
                v = 位置[j]
                for 首 in 位置[1:j+1]:
                    for w in 位置[j+2:]:
                        for 斜, 偏 in product(range(-17, 22, 2), range(1, 41, 3)):
                            def 面(x):
                                return F(斜*(x-v)-偏, 2)+高[v]

                            if 面(w) <= 高[w] or any(面(x) == 高[x] for x in 位置):
                                continue
                            c = 根(v, w, 面(v)-高[v], 面(w)-高[w])
                            交 = [根(a, b, 面(a)-高[a], 面(b)-高[b])
                                 for a, b in zip(位置, 位置[1:]) if v <= a < w
                                 and 面(a) < 高[a] and 面(b) > 高[b]]
                            assert len(交) == 1 and c < 交[0] < w
                            出 = 交[0]
                            assert 面(c) == 弦(v, w, c) and 面(出) == 屋面(出)
                            反 = 面(首) > 高[首]
                            if 反:
                                退 = 根(首, v, 面(首)-高[首], 面(v)-高[v])
                                assert 首 < 退 < v and 面(退) == 弦(首, v, 退)
                                计数["前弦回退"] += 1
                            else:
                                退 = c
                                计数["首端为负"] += 1
                            for x in (退, c, 出, *(t for t in 位置 if 退 < t < 出)):
                                assert 弦(0, w, x) <= 面(x) <= 屋面(x)
                            左选 = [F(0), (首+退)/2, (v+c)/2]
                            if 反:
                                左选.append((退+v)/2)
                            for 左, 右 in product(左选, ((出+c)/2, (出+w)/2, w+1)):
                                assert 左 < c < 右

                                def 截停(x, a):
                                    return a <= x <= w and 弦(a, w, x) <= 面(x) <= 屋面(x)

                                大层 = 截停(左, 0) or 截停(右, 0)
                                小层 = 截停(左, v) or 截停(右, v)
                                应达 = 左 <= 退 and 出 <= 右
                                assert 应达 or 大层
                                if not 应达 and not 小层:
                                    assert 反 and 退 < 左 < c and 右 > 出
                                    计数["只查新行层会漏"] += 1
                                if not 大层:
                                    计数["无原边截停"] += 1
                                计数["有限截段"] += 1


def 分段(费):
    起 = 0
    while 起 < len(费):
        止 = 起+1
        if 费[起] <= 1:
            和 = 费[起]
            while 止 < len(费) and 和+费[止] <= 1:
                和 += 费[止]
                止 += 1
        yield 起, 止
        起 = 止


def 有向面积倍数(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])


def 造高度(n, 顶, 种):
    """构造蓝线不全平行、斜率递减的连续凹屋面。"""
    随机 = Random(种)
    左距 = [随机.randrange(1, 8) for _ in range(顶)]
    右距 = [随机.randrange(1, 8) for _ in range(顶)]
    点 = {}
    for x in range(n+1):
        y = z = 0
        点[x, 0] = (x, y, z)
        for j, (a, b) in enumerate(zip(左距, 右距)):
            跨度 = (n-x)*a+x*b
            y += 跨度
            z += (3-2*j)*跨度
            点[x, j+1] = (x, y, z)

    @lru_cache(None)
    def 取值(图, 列, 行):
        l, r, a, b = 图
        角 = (点[l, a], 点[r, a], 点[r, b], 点[l, b])
        格 = (点[列, 行], 点[列+1, 行], 点[列+1, 行+1], 点[列, 行+1])
        p = tuple(F(sum(t), 4) for t in zip(*格))
        值 = []
        for i in range(4):
            u, v, w = 角[:i]+角[i+1:]
            面积 = 有向面积倍数(u, v, w)
            权 = 有向面积倍数(p, v, w), 有向面积倍数(p, w, u), 有向面积倍数(p, u, v)
            assert 面积 > 0 and sum(权) == 面积
            if min(权) >= 0:
                值.append((权[0]*u[2]+权[1]*v[2]+权[2]*w[2])/面积)
        if len(set(值)) > 1:
            计数["非共面角点"] += 1
        assert max(值) <= p[2]
        return max(值)

    return 取值


def 走一遍(增, 费, 种=None):
    """半开区间以零为首，逐次消费旧图，保留每一张暂存图。"""
    n = len(增)
    d = [6]
    for h in 增:
        d.append(d[-1]+h)
    f = 4
    下 = [(i*7+费[i]+增[i]) % f for i in range(n)]
    取值 = None if 种 is None else 造高度(n, d[n], 种)
    在场 = set()
    次数 = Counter()
    计数["外链"] += 1
    if not any(增):
        计数["整链并列"] += 1

    def 图(l, r, a, b):
        if l == r or a == b:
            return None
        assert 0 <= l < r <= n and 0 <= a < b and d[l+1] >= b
        assert all(下[j] <= a for j in range(l, r))
        return l, r, a, b

    def 前(l):
        return 图(l, n, max(下[l:]), d[l]) if l < n else None

    def 新(i):
        return 图(i, n, d[i], d[i+1])

    def 入(l, r):
        return 图(l, r, max(下[l:r]), d[l])

    def 出(l, r):
        return 图(r, n, d[l], d[r])

    def 终(i):
        return 图(i, i+1, 下[i], d[i+1])

    def 格值(组):
        表 = {}
        for g in 组:
            l, r, a, b = g
            for x, y in product(range(l, r), range(max(f, a), b)):
                assert (x, y) not in 表
                表[x, y] = 取值(g, x, y)
        return 表

    def 换(旧, 后):
        旧 = [g for g in 旧 if g]
        后 = [g for g in 后 if g]
        for g in 旧:
            assert g in 在场
            在场.remove(g)
        for g in 后:
            assert g not in 在场
            在场.add(g)
        if 取值:
            原表, 现表 = 格值(旧), 格值(后)
            assert 原表.keys() == 现表.keys()
            for 格, z in 现表.items():
                assert z <= 原表[格]
                计数["有理高度比较"] += 1
                if z < 原表[格]:
                    计数["严格下降"] += 1
        计数["图交接"] += 1

    def 递归(l, r, 先取首项=False):
        assert 入(l, r) in 在场 and sum(费[l:r]) <= 1
        总 = r-l+d[r]-d[l]
        档 = 总.bit_length()-1
        assert d[r]-d[l] < (1 << (档+1))
        for i in range(l, r):
            次数[i, 档] += 1
            assert 次数[i, 档] <= 3
        计数["二叉节点"] += 1
        if l+1 == r:
            增量 = 图(l, r, d[l], d[r])
            换([新(l)], [增量, 出(l, r)])
            换([入(l, r), 增量], [终(l)])
            return
        中 = next(i for i in range(l, r) if 2*(i+1-l+d[i+1]-d[l]) >= 总)
        m = l+1 if 先取首项 or 中 == l else 中
        旧右 = 图(m, r, max(下[l:r]), d[l])
        换([入(l, r)], [入(l, m), 旧右])
        递归(l, m)
        增量 = 图(m, r, d[l], d[m])
        右存 = 图(r, n, d[l], d[m])
        换([出(l, m)], [增量, 右存])
        换([旧右, 增量], [入(m, r)])
        递归(m, r, not 先取首项 and 中 > l)
        换([右存, 出(m, r)], [出(l, r)])

    在场.add(前(0))
    在场.update(g for i in range(n) if (g := 新(i)))
    段 = list(分段(费))
    assert len(段) <= 1+3*sum(费)
    for l, r in 段:
        assert 前(l) in 在场
        if 费[l] > 1:
            assert r == l+1
            合 = 图(l, n, max(下[l:]), d[r])
            换([前(l), 新(l)], [合])
            换([合], [终(l), 前(r)])
            计数["重段"] += 1
        else:
            右存 = 图(r, n, max(下[l:]), d[l])
            换([前(l)], [入(l, r), 右存])
            递归(l, r)
            换([右存, 出(l, r)], [前(r)])
            计数["轻段"] += 1
    assert 在场 == {终(i) for i in range(n)}


def 主程序():
    墙上检查()
    for n in range(1, 6):
        for 增 in product((0, 1, 3), repeat=n):
            for 费 in product(*[(0, 1, 2) if h else (0,) for h in 增]):
                走一遍(增, 费)
    随机 = Random(791)
    for i in range(72):
        n = 随机.randrange(3, 13)
        增 = tuple(随机.choice((0, 0, 1, 2, 4, 8)) for _ in range(n))
        费 = tuple(随机.choice((0, 0, 0, 1, 2)) if h else 0 for h in 增)
        走一遍(增, 费, i)
    for 键 in ("前弦回退", "只查新行层会漏", "无原边截停", "重段", "轻段", "严格下降"):
        assert 计数[键] > 0
    for 键, 值 in 计数.items():
        print(f"{键}通过 {值:,} 项")


if __name__ == "__main__":
    主程序()
