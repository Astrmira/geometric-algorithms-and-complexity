"""用全路枚举、双路状态和极小击中集三种计算核对单调图删边。"""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, product
from random import Random

计数 = Counter()


def 位序(集合):
    while 集合:
        yield (集合 & -集合).bit_length() - 1
        集合 &= 集合 - 1


def 极小(候选):
    已取 = []
    for x in sorted(set(候选), key=lambda i: (i.bit_count(), i)):
        if not any(y & x == y for y in 已取):
            已取.append(x)
    return 已取


def 层流(盘):
    return all(a & b in (0, a, b) for a, b in combinations(盘, 2))


class 竖条图:
    """每条弧只跨一条竖条，平行弧按输入顺序在开竖条内微分离。"""

    def __init__(self, 表):
        self.条 = []
        self.边 = []
        for i, 列 in enumerate(表):
            列 = sorted(列)
            assert all(a[1] <= b[1] for a, b in zip(列, 列[1:]))
            self.条.append(tuple(range(len(self.边), len(self.边) + len(列))))
            self.边.extend(((i, x), (i + 1, y)) for x, y in 列)
        self.全 = (1 << len(self.边)) - 1
        self.点 = sorted(set(v for e in self.边 for v in e))
        self.盘 = self.全路()
        self.界 = {k: a | b for k, (a, b) in self.盘.items()}
        self.缓存 = {}

    def 全路(self):
        出 = defaultdict(list)
        for i, (x, _) in enumerate(self.边):
            出[x].append(i)
        表 = defaultdict(list)

        def 走(起, v, 路, 内点):
            for e in 出[v]:
                w = self.边[e][1]
                新路 = 路 + (e,)
                表[起, w].append((新路, 内点))
                走(起, w, 新路, 内点 | {w})

        for v in self.点:
            走(v, v, (), set())
        盘 = {}
        for 同端 in 表.values():
            for (a, p), (b, q) in combinations(同端, 2):
                if p & q:
                    continue
                if a[0] > b[0]:
                    a, b = b, a
                assert all(i < j for i, j in zip(a, b))
                # 位 i 表示本竖条内编号 i 的弧正上方到下一条弧的间隙。
                k = sum((1 << j) - (1 << i) for i, j in zip(a, b))
                assert k and k not in 盘
                盘[k] = (sum(1 << i for i in a), sum(1 << i for i in b))
        return 盘

    def 状态(self, 活):
        """经各双弧状态的最小间隙数。分别由左右扫到该状态。"""
        if 活 in self.缓存:
            return self.缓存[活]
        层 = [list(combinations([i for i in t if 活 >> i & 1], 2)) for t in self.条]

        def 扫(方向):
            表 = {}
            上层 = {}
            for 当前 in (层 if 方向 == 0 else reversed(层)):
                下层 = {}
                for i, j in 当前:
                    x, y = self.边[i][方向], self.边[j][方向]
                    旧 = 0 if x == y else 上层.get((x, y))
                    if 旧 is None:
                        continue
                    新 = 旧 | ((1 << j) - (1 << i))
                    表[i, j] = 新
                    u, v = self.边[i][1 - 方向], self.边[j][1 - 方向]
                    if u != v and ((u, v) not in 下层 or 新.bit_count() < 下层[u, v].bit_count()):
                        下层[u, v] = 新
                上层 = 下层
            return 表

        左, 右 = 扫(0), 扫(1)
        候选 = {左[k] | 右[k] for k in 左.keys() & 右.keys()}
        原盘 = {a for a, 边 in self.界.items() if not 边 & ~活}
        assert 候选 <= 原盘
        结果 = 极小(候选)
        assert 结果 == 极小(原盘)
        self.缓存[活] = 结果
        计数["双路状态与全路一致"] += 1
        return 结果

    def 击中集(self):
        """逐条加入约束，保留所有按包含极小的击中集。"""
        族 = [0]
        for 边 in sorted(self.界.values(), key=int.bit_count):
            族 = 极小(q | 1 << i for q in 族 for i in 位序((边 & q) or 边))
        return 族

    def 入射(self, 族):
        极小盘 = self.状态(self.全)
        q = len(极小盘)
        for a, b in combinations(self.盘, 2):
            if a & b:
                assert any(k & (a & b) == k for k in 极小盘)
                if a in 极小盘 or b in 极小盘:
                    assert a & b in (a, b)
            if a & b not in (0, a, b):
                计数["相互穿插的盘对"] += 1
        for F in 族:
            内侧 = Counter()
            外表 = {}
            for e in 位序(F):
                见证 = 极小(k for k, 边 in self.界.items() if 边 & F == 1 << e)
                assert 见证
                w = 见证[-1]
                集合 = frozenset(k for k in 极小盘 if k & w == k)
                assert 集合
                for m in 极小盘:
                    if self.界[m] >> e & 1:
                        if m in 集合:
                            内侧[m, int(bool(self.盘[m][1] >> e & 1))] += 1
                        else:
                            assert not m & w and 集合 not in 外表
                            外表[集合] = m
            for a, b in product(外表, repeat=2):
                assert not a & b or a <= b or 外表[b] in a
            assert len(外表) <= 2 * max(0, q - 1)
            assert max(内侧.values(), default=0) <= 2
            assert sum((F & self.界[m]).bit_count() for m in 极小盘) == sum(内侧.values()) + len(外表)
            计数["极小击中集"] += 1
            计数["外侧入射"] += len(外表)
            计数["同侧双入射"] += sum(x == 2 for x in 内侧.values())

    def 森林费(self, 价):
        根 = {u: u for u in self.点}

        def 找(u):
            while 根[u] != u:
                u = 根[u]
            return u

        费 = 0
        for e in sorted(range(len(价)), key=lambda i: -价[i]):
            x, y = map(找, self.边[e])
            if x != y:
                根[x] = y
            else:
                费 += 价[e]
        return 费

    def 对偶(self, 价, 族):
        余价 = list(价)
        选 = []
        活 = self.全
        权 = Counter()
        while 盘 := self.状态(活):
            次数 = Counter(i for a in 盘 for i in 位序(self.界[a]))
            assert max(次数.values()) <= 2
            步长, e = min((余价[i] / n, i) for i, n in 次数.items())
            assert 步长 >= 0
            计数["零步长"] += 步长 == 0
            for a in 盘:
                if 步长:
                    权[a] += 步长
            for i, n in 次数.items():
                余价[i] -= 步长 * n
            选.append(e)
            活 ^= 1 << e
        assert 层流(权)
        for e in reversed(选):
            if all(边 & ~(活 | 1 << e) for 边 in self.界.values()):
                活 |= 1 << e
        F = self.全 ^ 活
        assert F in 族
        for e, c in enumerate(价):
            载 = sum(y for a, y in 权.items() if self.界[a] >> e & 1)
            assert 载 <= c and (not (F >> e & 1) or 载 == c)
        总权 = sum(权.values())
        费用 = sum(价[i] for i in 位序(F))
        最优 = min(sum(价[i] for i in 位序(f)) for f in 族)
        assert 总权 <= 最优 <= 费用 <= 6 * 总权
        计数["删边费超过精确最优"] += 费用 > 最优
        return 权

    def 最便宜墙(self, 价, 随机):
        活 = self.全
        表 = {}
        while 盘 := self.状态(活):
            a = 随机.choice(盘)
            i = min(位序(self.界[a]), key=lambda e: 价[e])
            活 ^= 1 << i
            表[a] = 价[i]
        assert 层流(表)
        for a in 表:
            剩 = a
            for b in 表:
                if b != a and a & b == b:
                    剩 &= ~b
            assert 剩
        余额 = Counter()
        for e, (u, v) in enumerate(self.边):
            余额[u] += 价[e]
            余额[v] -= 价[e]
        W = sum(x for x in 余额.values() if x > 0)
        H = sum(表.values())
        B = self.森林费(价)
        assert H <= B <= 6 * H + 5 * W
        计数["私有面"] += len(表)
        计数["最低价和小于最优消环费用"] += B > H
        计数["层流装填与最低价"] += 1


双入射表 = [
    [(0, 0), (0, 2)],
    [(0, 0), (1, 1), (1, 2), (2, 2)],
    [(0, 0), (1, 1), (2, 1), (2, 2)],
    [(0, 0), (1, 0), (1, 1), (2, 1)],
]
六点表 = [
    [(0, 0), (0, 1)],
    [(0, 0), (1, 1), (2, 1), (2, 2)],
    [(0, 0), (1, 1), (1, 2), (2, 2)],
    [(0, 0), (1, 1), (2, 1), (2, 2)],
    [(0, 0), (2, 0)],
]


def 样本(随机, 次数):
    yield 双入射表
    yield 六点表
    for n in range(2, 11):
        yield [[(0, 0)] * n]
    for _ in range(次数):
        表 = []
        长 = 随机.randint(1, 5)
        高 = [随机.randint(1, 3) for _ in range(长 + 1)]
        for m, n in zip(高, 高[1:]):
            a = b = 0
            列 = []
            while True:
                列 += [(a, b)] * 随机.choice([0, 1, 1, 1, 2])
                if a == m - 1 and b == n - 1:
                    break
                if a == m - 1 or (b < n - 1 and 随机.randrange(2)):
                    b += 1
                else:
                    a += 1
            表.append(列)
        if 2 <= sum(map(len, 表)) <= 14:
            yield 表


def 核验():
    随机 = Random(910)
    for 表 in 样本(随机, 2400):
        图 = 竖条图(表)
        计数["竖条图"] += 1
        计数["全路透镜"] += len(图.盘)
        族 = 图.击中集()
        图.入射(族)
        for _ in range(3):
            价 = [Fraction(随机.randrange(19), 随机.randint(1, 6)) for _ in 图.边]
            图.对偶(价, 族)
            图.最便宜墙(价, 随机)
    assert 计数["同侧双入射"] > 0
    for 项, 数量 in 计数.items():
        print(f"{项}共 {数量:,} 项")


if __name__ == "__main__":
    核验()
