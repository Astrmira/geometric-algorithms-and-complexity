"""从两岸有序匹配重建格图，以旋转系统、拓扑序及全部整数门槛核对条带森林。"""

from collections import Counter, defaultdict, deque
from itertools import pairwise
from random import Random

统计 = Counter()
随机 = Random(895)


class 并查集:
    def __init__(self, 表):
        self.根 = {x: x for x in 表}

    def 找(self, x):
        while self.根[x] != x:
            self.根[x] = self.根[self.根[x]]
            x = self.根[x]
        return x

    def 合(self, x, y):
        a, b = self.找(x), self.找(y)
        if a == b:
            return False
        self.根[a] = b
        return True


def 面数(旋转):
    """每条有向半边都在恰好一个面界游走中，孤点各自算一面。"""
    邻 = {u: [v for _, v in sorted(l.items())] for u, l in 旋转.items()}
    数 = sum(not l for l in 邻.values())
    余 = {(u, v) for u, l in 邻.items() for v in l}
    while 余:
        首 = 当前 = min(余)
        数 += 1
        while True:
            余.remove(当前)
            u, v = 当前
            当前 = (v, 邻[v][邻[v].index(u) - 1])
            if 当前 == 首:
                break
    return 数


def 复核列图(条, 接, 裂, 方向, 带边, 配对):
    邻 = defaultdict(list)
    for I, g, h in 带边:
        邻[g].append((h, I))
        邻[h].append((g, I))
    统计["有分支的森林"] += int(any(len(邻[g]) >= 3 for g in 条))
    横 = {}
    纵 = {}
    for g in 条:
        if g in 横:
            continue
        横[g] = 纵[g] = 1
        余 = [g]
        while 余:
            u = 余.pop()
            for v, I in 邻[u]:
                x = 横[u] * 方向[u, I] * 方向[v, I]
                y = -纵[u] if 接[u].index(I) == 接[v].index(I) else 纵[u]
                if v in 横:
                    assert (横[v], 纵[v]) == (x, y)
                    continue
                横[v], 纵[v] = x, y
                余.append(v)
    格 = [(g, i) for g in 条 for i in 条[g]]
    列 = 并查集(格)
    块 = 并查集(格)
    转 = {v: {} for v in 格}
    边数 = 0

    def 接边(u, v, a, b):
        nonlocal 边数
        assert a not in 转[u] and b not in 转[v]
        转[u][a], 转[v][b] = v, u
        块.合(u, v)
        边数 += 1

    for I, g, h in 带边:
        侧 = 纵[g] * (2*接[g].index(I) - 1)
        assert 侧 == -纵[h] * (2*接[h].index(I) - 1)
        for a, b in 配对[I, g, h]:
            u, v = (g, a), (h, b)
            assert 列.合(u, v)
            接边(u, v, 侧 % 4, (-侧) % 4)
    # 所有同表相继格都给次序约束，只有同一行的相邻格给红边。
    出, 入 = defaultdict(list), Counter()
    for g, 序 in 条.items():
        assert len({列.找((g, a)) for a in 序}) == len(序)
        for a, b in pairwise(序[::横[g]]):
            u, v = (g, a), (g, b)
            左, 右 = 列.找(u), 列.找(v)
            出[左].append(右)
            入[右] += 1
            if (g, min(a, b)) not in 裂:
                接边(u, v, 0, 2)
    列集 = {列.找(v) for v in 格}
    队 = deque(x for x in 列集 if not 入[x])
    秩 = {}
    while 队:
        x = 队.popleft()
        秩[x] = len(秩)
        for y in 出[x]:
            入[y] -= 1
            if not 入[y]:
                队.append(y)
    assert len(秩) == len(列集)
    for u, l in 转.items():
        for i, v in l.items():
            差 = 秩[列.找(v)] - 秩[列.找(u)]
            assert (差 > 0 if i == 0 else 差 < 0 if i == 2 else 差 == 0)
    分支 = len({块.找(v) for v in 格})
    assert len(格) - 边数 + 面数(转) == 2 * 分支
    统计["列图"] += 1
    统计["实际参与列数"] += len(列集)
    统计["收缩前格图环秩和"] += 边数 - len(格) + 分支


def 生成(m, n):
    """每带接两处不同间隔，每处选岸、端点方向和与同岸其他带的次序。"""
    接 = {g: 随机.sample(range(m), 2) for g in range(n)}
    条 = {g: list(range(随机.randrange(4, 18))) for g in 接}
    裂 = {(g, i) for g in 条 for i in 条[g][:-1] if 随机.randrange(9) == 0}
    直 = {(g, i) for g in 条 for i in 条[g][:-1]
         if (g, i) not in 裂 and 随机.randrange(5)}
    z = Counter(g for g, _ in 直)
    岸 = defaultdict(list)
    方向 = {}
    for g in 条:
        for I in 接[g]:
            岸[I, 随机.randrange(2)].append(g)
            方向[g, I] = 随机.choice((-1, 1))
    首选 = set()
    for I in range(m):
        for j in (0, 1):
            gs = 岸[I, j]
            if gs:
                首选.add((I, max(gs, key=lambda g: (z[g], g))))
    原留 = {g for g in 条 if z[g] and all((I, g) in 首选 for I in 接[g])}
    桥 = 并查集(range(m))
    原留 = {g for g in sorted(原留, key=lambda x: -z[x]) if 桥.合(*接[g])}
    配对 = defaultdict(list)
    D = Counter()
    for I in range(m):
        表 = []
        for j in (0, 1):
            gs = 岸[I, j]
            随机.shuffle(gs)
            表.append([(g, i) for g in gs for i in 条[g][::方向[g, I]]])
        部分 = 并查集(条)
        for (g, a), (h, b) in zip(*表):
            if not 随机.randrange(6):
                continue
            键 = I, g, h
            if not 配对[键]:
                assert 部分.合(g, h)
            配对[键].append((a, b))
            D[键] += 0
        for 键, 对 in 配对.items():
            if 键[0] != I:
                continue
            _, g, h = 键
            for (x, y), (a, b) in pairwise(对):
                if abs(x-a) == abs(y-b) == 1:
                    if (g, min(x, a)) in 直 and (h, min(y, b)) in 直:
                        D[键] += 1
            assert D[键] <= min(z[g], z[h])
    旧树 = 并查集(条)
    旧弃 = []
    for 键 in 配对:
        _, g, h = 键
        if g in 原留 and h in 原留:
            assert 旧树.合(g, h)
        else:
            旧弃.append(键)
    树 = 并查集(条)
    留, 弃 = [], []
    for 键 in sorted(配对, key=lambda k: -D[k]):
        (留 if 树.合(*键[1:]) else 弃).append(键)
    for t in range(1, max(z.values(), default=0) + 1):
        a = sum(min(D[k], t) for k in 弃)
        b = sum(min(D[k], t) for k in 旧弃)
        c = sum(min(z[g], t) for g in 条 if g not in 原留)
        assert a <= b <= 4*c
        统计["截断比较"] += 1
    统计["有带圈的样本"] += int(bool(弃))
    统计["舍弃正权带边"] += sum(D[k] > 0 for k in 弃)
    统计["多个配对片段的带边"] += sum(
        any(abs(x-a) > 1 for (x, _), (a, _) in pairwise(l)) for l in 配对.values()
    )
    复核列图(条, 接, 裂, 方向, 留, 配对)


if __name__ == "__main__":
    for 间隔数 in (3, 6, 12, 20):
        for _ in range(240):
            生成(间隔数, 随机.randrange(间隔数, 3*间隔数))
    print("条带次序、截断费用和列图旋转系统复核通过")
    for 名称, 数量 in 统计.items():
        print(名称, 数量)
