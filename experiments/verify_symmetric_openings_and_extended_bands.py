"""按整数方格检查横向延长、来源位置、行列图环数和放大孔排。"""

from collections import Counter, defaultdict
from itertools import product
from random import Random

计 = Counter()


def 连段(单位):
    起 = 前 = None
    for t in sorted(单位):
        if 前 is not None and t > 前+1:
            yield 起, 前+1
            起 = None
        if 起 is None:
            起 = t
        前 = t
    if 起 is not None:
        yield 起, 前+1


def 列表(列):
    表 = {}
    for x, a, b in 列:
        for y in range(a, b):
            assert (x, y) not in 表
            表[x, y] = (x, a, b)
    return 表


def 段表(格, 配对):
    """沿横向连续，或按纵向配对构造最大连续列。"""
    序 = defaultdict(set)
    for x, y in 格:
        序[x].add(y)
    结果 = []
    for x in 序:
        for a, b in 连段(序[x]):
            u = a
            for t in range(a+1, b):
                if (x, t) not in 配对:
                    结果.append((x, u, t))
                    u = t
            结果.append((x, u, b))
    return 结果


def 行表(格):
    水平 = defaultdict(set)
    for x, y in 格:
        水平[y].add(x)
    return {(x, y): (y, a, b) for y in 水平 for a, b in 连段(水平[y]) for x in range(a, b)}


def 蓝表(列):
    接触 = defaultdict(set)
    for x, a, b in 列:
        for t in range(a+1, b):
            接触[t].add(x)
    return [(t, a, b) for t in sorted(接触) for a, b in 连段(接触[t])]


def 图(点, 边):
    邻 = defaultdict(list)
    for u, v in 边:
        邻[u].append(v)
        邻[v].append(u)
    剩 = set(点)
    结果 = {}
    while 剩:
        栈 = [剩.pop()]
        组 = set(栈)
        while 栈:
            for v in 邻[栈.pop()]:
                if v in 剩:
                    剩.remove(v)
                    组.add(v)
                    栈.append(v)
        秩 = sum(len(邻[u]) for u in 组)//2-len(组)+1
        assert 秩 >= 0
        for u in 组:
            结果[u] = (min(组), 秩)
    return 结果


def 列图(表):
    边 = {(u, 表[x+1, y]) for (x, y), u in 表.items() if (x+1, y) in 表}
    return 图(表.values(), 边)


def 行图(行, 蓝, s):
    边 = [(行[a, t-1], 行[a, t]) for t, a, b in 蓝 if b-a > 2*s]
    return 图((v for v in set(行.values()) if v[2]-v[1] > 2*s), 边)


def 最高(表):
    return max((秩 for _, 秩 in 表.values()), default=0)


def 核对(原列, s, 详=True):
    原 = 列表(原列)
    assert all(b-a >= 2 for x, a, b in 原列)
    蓝 = 蓝表(原列)
    保留, 来源 = set(), defaultdict(list)
    for t, a, b in 蓝:
        for x in range(a, b):
            if a+s <= x < b-s:
                保留.add((x, t))
                continue
            if x < a+s:
                来源[x, t].append(a-1)
            if x >= b-s:
                来源[x, t].append(b)
    子列 = 段表(原, 保留)
    子 = 列表(子列)
    长表 = 列表([(x, a, b) for x, a, b in 子列 if b-a >= 2])
    for x, a, b in 子列:
        if b-a < 2:
            计["单格"] += 1
            continue
        计["长子列"] += 1
        for z in range(x-s, x+s+1):
            assert 原[z, a] == 原[z, b-1]
            计["共同延长"] += 1
        for t in (a, b):
            for z in 来源.get((x, t), [x]):
                assert abs(z-x) <= s
                assert 原[z, a] == 原[z, b-1] and t in 原[z, a][1:]
                if z != x:
                    计["远处的列端"] += 1
        if not 详:
            continue
        # 单独枚举紧邻见证的两种取向，允许它属于单格。
        for 方向 in (-1, 1):
            邻横 = x+方向
            for t in range(a, b+1):
                for y in (t-1, t):
                    if (邻横, y) not in 子 or t not in 子[邻横, y][1:]:
                        continue
                    for z in 来源.get((邻横, t), [邻横]):
                        if 方向*(z-x) <= s:
                            assert t in 原[z, a][1:]
                        else:
                            assert 方向*(z-x) == s+1
                            # 紧邻来源的一侧可以是早先删掉的单格。
                            assert (z, t-1) not in 原 or (z, t) not in 原 or 原[z, t-1] != 原[z, t]
                            计["延长后仍紧邻"] += 1
                        if 子[邻横, y][2]-子[邻横, y][1] == 1:
                            计["邻单格作证"] += 1
                        计["外见证"] += 1

    旧行 = 行表(原)
    中格 = {p for p, (_, a, b) in 旧行.items() if a+s <= p[0] < b-s}
    assert set(长表) <= 中格
    中列 = 列表(段表(中格, 保留))
    中行 = 行表(中格)
    assert sorted(蓝表(set(中列.values()))) == sorted(
        (t, a+s, b-s) for t, a, b in 蓝 if b-a > 2*s)
    旧行图 = 行图(旧行, 蓝, s)
    中列图 = 列图(中列)
    终列图 = 列图(长表)
    核 = defaultdict(set)
    for x, y in 中格:
        首, 秩 = 旧行图[旧行[x, y]]
        区, 维 = 中列图[中列[x, y]]
        assert 秩 == 维
        核[首].add(区)
        assert 中行[x, y] == (y, 旧行[x, y][1]+s, 旧行[x, y][2]-s)
    assert all(len(v) == 1 for v in 核.values()) and len(核) == len({a for a, _ in 中列图.values()})
    for C, (_, 秩) in 终列图.items():
        assert 秩 <= 中列图[C][1]
    计["行列图与删单格"] += 1
    return 最高(旧行图), 最高(终列图)


def 错位(q, d, k):
    结果 = []
    for x in range(2*q+1):
        if x == 0:
            竖段 = [(0, 2*q), (3*q, 6*q)]
        elif x == 2*q:
            竖段 = [(q, 6*q)]
        elif x % 2 == 1:
            a = 4*q+x//2
            竖段 = [(0, a), (a+1, 6*q)]
        else:
            竖段 = [(0, 6*q)]
        for z in range(x*d, (x+1)*d):
            结果.extend((z, a*d+k, b*d-k) for a, b in 竖段 if (b-a)*d >= 2*k+2)
    return 结果


def 两条路(q, k):
    表 = 列表(错位(q, 1, k))
    边 = {(u, 表[x+1, y]) for (x, y), u in 表.items() if (x+1, y) in 表}
    度 = Counter(v for e in 边 for v in e)
    路 = [{(表[x, y], 表[x+1, y]) for x in range(2*q)}
         for y in (3*q+q//2, 5*q+q//2)]
    assert 路[0].isdisjoint(路[1])
    assert (路[0] | 路[1]) == {e for e in 边 if min(度[t] for t in e) >= 2}
    assert 最高(列图(表)) == q
    计["两条行路径"] += 1


def 主程序():
    for n in range(1, 6):
        for 类型 in product(((), ((0, 4),), ((0, 2), (2, 4)), ((0, 3),), ((1, 4),)), repeat=n):
            列 = [(x, a, b) for x, 段 in enumerate(类型) for a, b in 段]
            for s in (0, 1, 2):
                核对(列, s)
                计["穷举截短"] += 1
    随机 = Random(837)
    for _ in range(500):
        列 = []
        高 = 随机.randrange(5, 19)
        for x in range(随机.randrange(5, 29)):
            a = 随机.randrange(2)
            while a+2 <= 高:
                b = 随机.randint(a+2, 高)
                列.append((x, a, b))
                a = b+随机.choice((0, 0, 1, 2))
        核对(列, 随机.randrange(5))
        计["随机截短"] += 1
    for q in range(4, 30):
        assert 核对(错位(q, 1, 0), 1, False) == (0, 0)
        for k in range(min(3, q//2)):
            两条路(q, k)
    for k in range(2, 10):
        q = 2*k+1
        assert 最高(列图(列表(错位(q, 1, k)))) == q-1
        计["短一格的边界"] += 1
    for q in range(4, 10):
        for k, s in product(range(3), repeat=2):
            d = 2*k+2*s+3
            assert 核对(错位(q, d, k), s, False) == (q, q)
            计["放大孔排"] += 1
    for 项, 数量 in sorted(计.items()):
        print(f"{项}通过 {数量:,} 项")


if __name__ == "__main__":
    主程序()
