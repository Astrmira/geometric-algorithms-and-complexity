"""枚举集合收缩、透镜整数化、局部换路和端点流量，所有非整数运算均取有理数。"""

from collections import Counter, defaultdict
from fractions import Fraction
from functools import lru_cache
from itertools import combinations, product
from math import ceil, floor
from random import Random

from verify_monotone_lens_deletions import 位序, 六点表, 层流, 样本, 竖条图

统计 = Counter()


def 兼容(a, b):
    x, i = a
    y, j = b
    return x != y and (
        not x & y or ((not x & ~y or x & j) and (not y & ~x or y & i))
    )


def 集合核验(n):
    上限 = 0

    def 扩充(已用, 候选):
        nonlocal 上限
        统计["合法标记集合族"] += 1
        上限 = max(上限, len(已用))
        if 已用:
            m = min(s.bit_count() for s, _ in 已用)
            for a, p in 已用:
                if a.bit_count() != m:
                    continue
                for i in 位序(a):
                    x = 1 << i
                    新 = [(s & ~x, p if q == x else q) for s, q in 已用
                         if s != a and not (q == x and s & p)]
                    assert len(已用) - len(新) in (1, 2)
                    assert all(s and not s & q for s, q in 新)
                    assert all(兼容(u, v) for u, v in combinations(新, 2))
                    统计["最小基数集合收缩"] += 1
        for i, u in enumerate(候选):
            扩充(已用 + [u], [v for v in 候选[i + 1:] if 兼容(u, v)])

    扩充([], [(s, 1 << j) for s in range(1, 1 << n) for j in range(n) if not s >> j & 1])
    assert 上限 == 2 * (n - 1)


def 换路(图):
    投影 = {a: {i for i, 条 in enumerate(图.条) if any(a >> x & 1 for x in 条)}
          for a in 图.盘}
    for a, b in combinations(图.盘, 2):
        if a & b in (0, a, b):
            continue
        j = 投影[a] & 投影[b]
        k = [i for i in sorted(j) if any((a & b) >> x & 1 for x in 图.条[i])]
        # 竖条交界处也要判断是否有正长截段，防止把仅在顶点相触的两支误连。
        相连 = True
        for x, y in zip(k, k[1:]):
            if y != x + 1:
                相连 = False
                break
            端 = [图.边[e][1][1] for e in 图.条[x]]
            下上 = [[端[t] for t, e in enumerate(图.条[x]) if 路 >> e & 1]
                  for 路 in [图.界[a], 图.界[b]]]
            if max(p[0] for p in 下上) >= min(p[-1] for p in 下上):
                相连 = False
                break
        if 相连 and ((min(j) == min(k)) != (max(j) == max(k))):
            统计["单端相交"] += 1
            continue
        s, t = 图.界[a], 图.界[b]
        值 = lambda u, v: (u.bit_count() + v.bit_count(), -u.bit_count() ** 2 - v.bit_count() ** 2)
        assert any(
            not ((图.界[u] | 图.界[v]) & ~(s | t))
            and not ((图.界[u] & 图.界[v]) & ~(s & t))
            and 值(u, v) < 值(a, b)
            for u, v in combinations(图.盘, 2)
        )
        统计["可换路相交"] += 1


def 六点():
    图 = 竖条图(六点表)
    assert len(图.盘) == 4
    最优 = Counter()
    for 分母 in [1, 2, 6]:
        for 数量 in product(range(分母 + 1), repeat=4):
            正 = [a for a, n in zip(图.盘, 数量) if n]
            if all(sum(n for a, n in zip(图.盘, 数量) if 图.界[a] >> e & 1) <= 分母
                   for e in range(len(图.边))):
                for 要求 in (False, True):
                    if not 要求 or 层流(正):
                        键 = (分母, 要求)
                        最优[键] = max(最优[键], Fraction(sum(数量), 分母))
        assert 最优[分母, False] == 2
        assert 最优[分母, True] == (1 if 分母 == 1 else Fraction(3, 2))
        统计["六点例的份数分母"] += 1


def 取整(图, 权, 随机):
    assert 层流(权)
    值 = {a: 随机.randint(1, 8) for a in 权}
    高 = {a: sum(y for b, y in 权.items() if a & b == a) for a in 权}
    边表 = [[a for a in 权 if 图.界[a] >> e & 1] for e in range(len(图.边))]
    容量 = [ceil(sum(权[a] for a in 表)) for 表 in 边表]
    总 = sum(权[a] * 值[a] for a in 权)
    最好 = 0
    for 偏移 in {0, *((-x) % 1 for x in 高.values())}:
        数 = {a: floor(x + 偏移) - floor(x - 权[a] + 偏移) for a, x in 高.items()}
        assert all(n in (floor(权[a]), ceil(权[a])) for a, n in 数.items())
        正 = [a for a, n in 数.items() if n]
        for 表, b in zip(边表, 容量):
            量 = sum(数[a] for a in 表)
            assert 量 <= b + 1
            统计["共边多出一份"] += 量 > b
        组 = defaultdict(list)
        for a in 正:
            父 = min((b for b in 正 if b != a and a & b == a), key=int.bit_count, default=0)
            组[父].append(a)
        留 = set()
        for 兄弟 in 组.values():
            邻 = {a: {b for b in 兄弟 if b != a and 图.界[a] & 图.界[b]} for a in 兄弟}
            余 = set(兄弟)
            栈 = []
            while 余:
                a = min(余, key=lambda a: (len(邻[a] & 余), a))
                assert len(邻[a] & 余) <= 5
                余.remove(a)
                栈.append(a)
            色 = {}
            for a in reversed(栈):
                色[a] = min(set(range(6)) - {色[b] for b in 邻[a] if b in 色})
            最重 = max(range(6), key=lambda i: sum(数[a] * 值[a] for a in 兄弟 if 色[a] == i))
            留.update(a for a in 兄弟 if 色[a] == 最重)
        assert all(sum(数[a] for a in 表 if a in 留) <= b for 表, b in zip(边表, 容量))
        收益 = sum(数[a] * 值[a] for a in 数)
        assert 6 * sum(数[a] * 值[a] for a in 留) >= 收益
        最好 = max(最好, 收益)
        统计["公共偏移分界"] += 1
    assert 最好 >= 总


def 重配(图, 价, 权):
    原额 = Counter()
    余 = dict(enumerate(价))
    临时 = {}
    for e, (u, v) in enumerate(图.边):
        原额[u] += 价[e]
        原额[v] -= 价[e]
    for a, y in 权.items():
        低, 高 = (list(位序(p)) for p in 图.盘[a])
        for e in 低 + 高:
            余[e] -= y
            assert 余[e] >= 0
        起, 止 = 图.边[低[0]][0], 图.边[低[-1]][1]
        assert (起, 止) == (图.边[高[0]][0], 图.边[高[-1]][1])
        临时[a] = 起, 止, 2 * y
    源, 汇 = (-1, 0), (len(图.条) + 1, 0)
    边表 = [(u, v, 余[e], [e]) for e, (u, v) in enumerate(图.边)]
    边表.extend((u, v, z, a) for a, (u, v, z) in 临时.items())
    边表.extend((源, u, z, None) if z > 0 else (u, 汇, -z, None) for u, z in 原额.items() if z)
    邻 = defaultdict(list)
    流 = []
    for i, (u, v, z, _) in enumerate(边表):
        邻[u].append(i)
        流.append(z)
    标 = Counter()
    还原 = Counter()
    while any(流):
        u = 源
        路 = []
        while u != 汇:
            i = next(e for e in 邻[u] if 流[e] > 0)
            路.append(i)
            u = 边表[i][1]
        量 = min(流[i] for i in 路)
        for i in 路:
            流[i] -= 量
        # 同一路的所有临时弧同时选低路或同时选高路，两份各走一半。
        for 岸 in [0, 1]:
            序 = []
            for i in 路[1:-1]:
                项 = 边表[i][3]
                if isinstance(项, int):
                    序.extend(位序(图.盘[项][岸]))
                    标[项, 岸] += Fraction(量, 2)
                else:
                    序.extend(项)
            assert len(序) == len(set(序)) and 序
            assert all(图.边[x][1] == 图.边[y][0] for x, y in zip(序, 序[1:]))
            assert 原额[图.边[序[0]][0]] > 0 > 原额[图.边[序[-1]][1]]
            for e in 序:
                还原[e] += Fraction(量, 2)
            统计["重配路径"] += 1
    assert all(还原[e] == z for e, z in enumerate(价))
    assert all(标[a, i] == z for a, z in 权.items() for i in (0, 1))
    统计["逐边还原"] += 1


def 运输(图, 价, 权):
    # 沿原图从每点独立推进截在二的路径数。
    余额 = Counter()
    出 = defaultdict(list)
    for e, (u, v) in enumerate(图.边):
        余额[u] += 价[e]
        余额[v] -= 价[e]
        出[u].append(v)
    if sum(x for x in 余额.values() if x > 0) > 13:
        return
    增弧 = defaultdict(dict)
    for x in 图.点:
        路 = Counter({x: 1})
        for u in 图.点:
            for v in 出[u]:
                路[v] = min(2, 路[v] + 路[u])
        for y, n in 路.items():
            if n and y != x:
                增弧[x][y] = int(n == 2)

    # 把每一对可达点都连接起来。用零收益的已存在直达边替代原路径不影响最优值。
    起 = [v for v in 图.点 for _ in range(余额[v])]
    终 = [v for v in 图.点 if 余额[v] < 0]
    路值 = {}
    for x in set(起):
        路值[x] = {x: (0, ())}
        for u in 图.点:
            if u not in 路值[x]:
                continue
            d, 表 = 路值[x][u]
            for v, c in 增弧[u].items():
                if v not in 路值[x] or d + c > 路值[x][v][0]:
                    路值[x][v] = d + c, 表 + ((u, v, c),)

    @lru_cache(None)
    def 分派(余):
        if not any(余):
            return 0, ()
        x = 起[len(起) - sum(余)]
        最优 = -1, ()
        for i, y in enumerate(终):
            if 余[i] and y in 路值[x]:
                新 = 余[:i] + (余[i] - 1,) + 余[i + 1:]
                d, 表 = 分派(新)
                if d >= 0:
                    c, 用 = 路值[x][y]
                    最优 = max(最优, (d + c, 表 + 用))
        return 最优

    T, 用 = 分派(tuple(-余额[v] for v in 终))
    assert T >= 2 * sum(权.values())
    弧 = [(u, v, c) for u in 图.点 for v, c in 增弧[u].items()] + [(v, u, -c) for u, v, c in 用]
    势 = Counter()
    for _ in 图.点:
        for u, v, c in 弧:
            势[v] = max(势[v], 势[u] + c)
    assert all(势[v] >= 势[u] + c for u, v, c in 弧)
    assert T == sum(z * (势[v] - 势[u]) for z, (u, v) in zip(价, 图.边))
    统计["端点配对与整数势等值"] += 1
    统计["正输送收益"] += T > 0


def 核验():
    for n in range(1, 5):
        集合核验(n)
    六点()
    随机 = Random(911)
    for 表 in 样本(随机, 1400):
        图 = 竖条图(表)
        换路(图)
        价 = [随机.randrange(4) for _ in 图.边]
        权 = 图.对偶([Fraction(x) for x in 价], 图.击中集())
        重配(图, 价, 权)
        运输(图, 价, 权)
        if 图.盘:
            全盘 = list(图.盘)
            随机.shuffle(全盘)
            新 = {}
            for a in 全盘:
                if 层流([a, *新]):
                    新[a] = Fraction(随机.randrange(1, 10), 随机.randint(2, 8))
            取整(图, 新, 随机)
            取整(图, 权, 随机)
    for 项, 数量 in 统计.items():
        print(f"{项}共 {数量:,} 项")


if __name__ == "__main__":
    核验()
