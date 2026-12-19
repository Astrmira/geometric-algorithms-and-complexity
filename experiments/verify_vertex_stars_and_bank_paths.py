"""用整数平面、缺孔行列和有断口的环核对三重交与逐岸删组的计数。"""

from collections import Counter, defaultdict, deque
from itertools import combinations
from math import comb
from random import Random

计数 = Counter()


def 交点表(n):
    """第 i 张平面为 i^3 + x i^2 + y i + z = 0。"""
    全 = (1 << n) - 1
    结果 = {}
    for a, b, c in combinations(range(n), 3):
        x, y, z = -a-b-c, a*b+b*c+c*a, -a*b*c
        值 = [i**3 + x*i*i + y*i + z for i in range(n)]
        定义 = sum(1 << i for i in (a, b, c))
        assert 定义 == sum(1 << i for i, v in enumerate(值) if not v)
        正 = sum(1 << i for i, v in enumerate(值) if v > 0)
        扇区 = {正 | s for s in 子集(定义)}
        assert len(扇区) == 8 and all((j & (全 ^ 定义)) == 正 for j in 扇区)
        结果[定义] = 正, 扇区
    return 结果


def 子集(掩码):
    s = 掩码
    while True:
        yield s
        if not s:
            return
        s = (s-1) & 掩码


def 核对腔室():
    n = 8
    全 = (1 << n) - 1
    表 = 交点表(n)
    大格 = sorted(set().union(*(角 for _, 角 in 表.values())))
    for A in range(1 << n):
        if A.bit_count() < 3:
            continue
        格 = set(q & A for q in 大格)
        点 = {I: (v & A, {s & A for s in 角}) for I, (v, 角) in 表.items() if I & A == I}
        assert 格 == set().union(*(角 for _, 角 in 点.values()))
        assert len(格) == sum(comb(A.bit_count(), k) for k in range(4))
        图 = {q: [q ^ (1 << i) for i in range(n) if q ^ (1 << i) in 格] for q in 格}
        for q in 格:
            距 = {q: 0}
            队 = deque([q])
            while 队:
                a = 队.popleft()
                for b in 图[a]:
                    if b not in 距:
                        距[b] = 距[a]+1
                        队.append(b)
            assert len(距) == len(格)
            for I, (v, 角) in 点.items():
                h = ((v ^ q) & ~I).bit_count()
                assert min(距[s] for s in 角) == h
                assert (q in 角) == (h == 0)
                计数["标记到三重交的距离"] += 1
            for a in 格:
                if a == q:
                    continue
                p = next(b for b in 图[a] if 距[b] == 距[a]-1)
                assert any(p in 角 and a in 角 for _, 角 in 点.values())
                计数["相邻层共享顶点"] += 1

    # 每次取三个可能的固定目标，先判断存在，再枚举抽薄后的所有状态。
    for j, q in enumerate(大格):
        目标 = [q, 大格[(j+11) % len(大格)], 大格[(j+23) % len(大格)]]
        for I, (v, 角) in 表.items():
            差 = [(q ^ v) & (全 ^ I) for q in 目标]
            最少 = [min((d & A).bit_count() for d in 差) for A in range(1 << n)]
            for A in range(1 << n):
                assert 最少[A] == 最少[A | I]
            for h in range(4):
                # 首轮每个标号概率二分之一，抽薄率为 1/(2+h)。
                D = 2*(2+h)
                左 = sum(d <= h for d in 最少)
                右 = sum((D-1)**(n-A.bit_count()) for A in range(1 << n)
                        if I & A == I and any((q & A) in {s & A for s in 角} for q in 目标))
                assert 右 * (1 << n) * (2+h)**h >= 左 * D**(n-3) * (1+h)**h
                计数["存在路径的二次抽样"] += 1

    for 掩码 in range(1 << (n-2)):
        # 两张定义面固定为最低两位，其他位任取可见性阻挡者。
        阻挡 = 掩码 << 2
        对 = [A for A in range(1 << n) if not A & 阻挡]
        for 分子, 分母 in [(1, 2), (2, 3), (5, 6), (1, 1)]:
            def 权(A):
                return 分子**A.bit_count() * (分母-分子)**(n-A.bit_count())
            assert 分子**2 * sum(map(权, 对)) == 分母**2 * sum(权(A) for A in 对 if A & 3 == 3)
            计数["带内直接换面的概率恒等式"] += 1


def 连段(位置):
    结果 = []
    for x in sorted(位置):
        if not 结果 or x != 结果[-1][-1]+1:
            结果.append([])
        结果[-1].append(x)
    return 结果


def 删组(组, 岸, 续, 代表):
    大小 = {g: len(条) for g, 条 in 组.items()}
    起组 = {e: g for g, 条 in 组.items() for e in 条}
    assert len(起组) == sum(大小.values())
    assert all(续.get(v) == k and k[1] != v[1] for k, v in 续.items())
    候选 = defaultdict(list)
    for g in 组:
        for 端, 点 in enumerate(岸[g]):
            候选[点, 端].append(g)
    取 = {a: max(L, key=lambda g: (大小[g], g)) for a, L in 候选.items()}
    保留 = {g for g in 组 if all(取[点, i] == g for i, 点 in enumerate(岸[g]))}
    出 = {岸[g][0]: g for g in 保留}
    入 = {岸[g][1]: g for g in 保留}
    assert len(入) == len(出) == len(保留)
    圈 = []
    已见 = set()
    for 起 in sorted(保留):
        if 起 in 已见:
            continue
        当前 = []
        g = 起
        while g is not None and g not in 已见:
            已见.add(g)
            当前.append(g)
            g = 出.get(岸[g][1])
        if g == 起:
            圈.append(当前)
    去圈 = {min(C, key=lambda g: (大小[g], g)) for C in 圈}
    最终 = 保留 - 去圈
    for g in 最终:
        走过 = set()
        while g in 最终:
            assert g not in 走过
            走过.add(g)
            g = 出.get(岸[g][1])
    计数["删组后的路径分解"] += 1
    计数["识别的圈"] += len(圈)

    超额 = sum(max(0, len(set(L) & 代表)-1) for L in 候选.values())
    坏 = sum(大小[g] for g in 组 if g not in 代表)
    未配 = 2*len(起组)-len(续)
    已付 = set()
    for C in 圈:
        if not set(C) <= 代表:
            continue
        if any(len(set(候选[a, j]) & 代表) > 1 for g in C
               for a in 岸[g] for j in (0, 1)):
            continue
        g = next(g for g in C if g in 去圈)
        for e in 组[g]:
            端 = (e, 1)
            路 = set()
            while 端 in 续 and 起组[续[端][0]] in 代表:
                旧点 = 岸[起组[端[0]]][1]
                assert 旧点 not in 路
                路.add(旧点)
                f, j = 续[端]
                assert not j and 起组[f] in C
                端 = f, 1
            票 = 续.get(端, 端)
            assert 票 not in 已付
            已付.add(票)
            计数["直走的不同终止入射"] += 1
    assert len(已付) <= 未配+2*坏
    for t in range(1, max(大小.values(), default=0)+2):
        价 = {g: min(大小[g], t) for g in 组}
        assert sum(价[g] for g in 组.keys()-保留) <= 2*坏+t*超额
        assert sum(价[g] for g in 组.keys()-最终) <= 5*坏+2*t*超额+未配
        计数["逐阈值删组费用"] += 1
    return 最终


def 环形核对():
    随机 = Random(887)
    for n in range(2, 17):
        for j in range(50):
            w = 随机.randint(4, 21)
            组 = {}
            岸 = {}
            续 = {}
            for y in range(n):
                分 = {0, w}
                if j % 3:
                    分.update(x for x in range(1, w) if not 随机.randrange(4))
                界 = sorted(分)
                for a, b in zip(界, 界[1:]):
                    g = (y, a)
                    组[g] = [(y, x) for x in range(a, b)]
                    岸[g] = (y, (y+1) % n)
            for x in range(w):
                # 同一观察直线在环上通过若干次，但不重复任何交线。
                断 = 随机.sample(range(n), 2)
                for y in range(n):
                    if y in 断:
                        continue
                    a, b = ((y-1) % n, x), (y, x)
                    续[a, 1] = b, 0
                    续[b, 0] = a, 1
            删组(组, 岸, 续, set(组))
            删组(组, 岸, 续, {g for g in 组 if 随机.randrange(4)})


def 行核对():
    # 行是梯形，缺失单位格可以装一个真实穿点，也可以只是人工断口。
    w, n = 5, 3
    for mask in range(1 << (w*n)):
        行 = []
        所属 = {}
        组 = defaultdict(list)
        岸 = {}
        续 = {}
        组号 = {}
        for y in range(n):
            存 = {x for x in range(w) if mask >> (w*y+x) & 1}
            孔 = {x for x in range(w) if x not in 存 and (x+y+mask) % 3 == 0}
            for 段 in 连段(存):
                r = len(行)
                行.append(段)
                for x in 段:
                    所属[y, x] = r
                for x in 段[1:]:
                    if (2*x+mask) % 5 == 0:
                        continue
                    g = y, sum(a < x for a in 孔)
                    assert 组号.setdefault(r, g) == g
                    岸[g] = y, y+1
                    组[g].append((y, x))
        蓝 = []
        for y in range(n-1):
            for 段 in 连段(x for x in range(w)
                         if (y, x) in 所属 and (y+1, x) in 所属 and (mask+3*x+y) % 7):
                甲, 乙 = 所属[y, 段[0]], 所属[y+1, 段[0]]
                d = 0
                for x in 段[1:]:
                    if (2*x+mask) % 5 == 0:
                        continue
                    a, b = (y, x), (y+1, x)
                    assert a in 组[组号[甲]] and b in 组[组号[乙]]
                    续[a, 1] = b, 0
                    续[b, 0] = a, 1
                    d += 1
                if d:
                    蓝.append((甲, 乙, d))
        保留 = 删组(组, 岸, 续, set(组))
        已付 = Counter()
        上 = Counter()
        下 = Counter()
        树 = list(range(len(行)))

        def 根(x):
            while 树[x] != x:
                x = 树[x]
            return x

        有圈 = False
        for a, b, d in 蓝:
            if 组号[a] not in 保留 or 组号[b] not in 保留:
                g = next(g for g in (组号[a], 组号[b]) if g not in 保留)
                已付[g] += d
                计数["分给删组的直接横穿"] += d
            else:
                assert 岸[组号[a]][1] == 岸[组号[b]][0]
                上[a] += 1
                下[b] += 1
                if 根(a) == 根(b):
                    有圈 = True
                树[根(a)] = 根(b)
        assert all(k <= 2*len(组[g]) for g, k in 已付.items())
        if 有圈:
            计数["路径上折返成圈"] += 1
            assert max([*上.values(), *下.values()]) >= 2
        计数["原行与分段接触"] += 1


if __name__ == "__main__":
    核对腔室()
    环形核对()
    行核对()
    for 项, 数 in 计数.items():
        print(f"{项}核对通过 {数:,} 项")
