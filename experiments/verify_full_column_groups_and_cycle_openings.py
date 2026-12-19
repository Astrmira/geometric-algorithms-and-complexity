"""从原格重建列组，复核两端记录、分支秩、最小费用开缝与孔排。"""

from collections import Counter, defaultdict
from itertools import product
from random import Random

from verify_symmetric_openings_and_extended_bands import 图, 最高, 列表, 蓝表, 行表, 行图, 连段
from verify_compressed_rows_and_prefix_charges import 子集

总 = Counter()


def 分组(列):
    分 = defaultdict(set)
    for x, a, b in 列:
        分[a, b].add(x)
    return {(l, r, a, b) for (a, b), 横 in 分.items() for l, r in 连段(横)}


def 段位(组):
    return {(x, y): (l, r, a, b) for l, r, a, b in 组
            for x in range(l, r) for y in range(a, b)}


def 资料(列):
    格 = 列表(列)
    行 = 行表(格)
    蓝 = set(蓝表(列))
    组 = 分组(列)
    位 = 段位(组)
    assert set(位) == set(格)
    可选 = {(t, l, r) for t, l, r in 蓝 if 位[l, t][:2] == (l, r)}
    return 格, 行, 蓝, 组, 位, 可选


def 余图(表):
    边 = {(u, 表[x+1, y]) for (x, y), u in 表.items() if (x+1, y) in 表 and 表[x+1, y] != u}
    return 图(表.values(), 边)


def 核对(料, 开):
    格, 行, 蓝, 组, 位, 可选 = 料
    assert 开 <= 可选
    新 = []
    for l, r, a, b in 组:
        点 = [a]+[t for t in range(a+1, b) if (t, l, r) in 开]+[b]
        for v, w in zip(点, 点[1:]):
            新.append((l, r, v, w))
            for x in (l-1, r):
                for z, y in ((v, v), (w, w-1)):
                    if z not in (a, b):
                        assert (x, y) not in 格 or z in 格[x, y][1:]
                        assert (x, z) not in 格 or (x, z-1) not in 格 or 格[x, z] != 格[x, z-1]
                        总["新端角的原见证"] += 1
            if w-v == 1:
                总["删除的单行段"] += 1
    assert len(新) == len(组)+len(开)
    新位 = 段位(新)
    assert set(新位) == set(格)
    assert sum(r-l for l, r, _, _ in 新) == sum(r-l for l, r, _, _ in 组)+sum(r-l for _, l, r in 开)
    for (x, y), (l, r, a, b) in 新位.items():
        if x == l and (x-1, y) in 新位:
            _, _, c, d = 新位[x-1, y]
            _, _, u, v = 位[x, y]
            _, _, m, n = 位[x-1, y]
            assert (max(a, c), min(b, d)) == (max(u, m), min(v, n))
            总["组间接触未断"] += 1
    行分 = 行图(行, 蓝-开, 0)
    段分 = 余图(新位)
    配 = defaultdict(set)
    for p, D in 新位.items():
        f, k = 行分[行[p]]
        g, j = 段分[D]
        assert k == j
        配[f].add(g)
    assert all(len(v) == 1 for v in 配.values()) and len(配) == len({a for a, k in 段分.values()})
    长 = 余图({p: D for p, D in 新位.items() if D[3]-D[2] > 1})
    assert all(k <= 段分[D][1] for D, (_, k) in 长.items())
    总["开缝集合"] += 1
    return 最高(行分)


def 最优(料):
    _, 行, 蓝, _, _, 可选 = 料
    留 = 蓝-可选
    if 最高(行图(行, 留, 0)):
        return None
    for 边 in sorted(可选, key=lambda z: (z[2]-z[1], z), reverse=True):
        if not 最高(行图(行, 留 | {边}, 0)):
            留.add(边)
    return 蓝-留


def 全试(列):
    料 = 资料(列)
    最 = 最优(料)
    有解 = False
    for 开 in 子集(sorted(料[-1])):
        if 核对(料, 开) == 0:
            assert 最 is not None
            有解 = True
            # 每个宽度阈值都比较，因而涵盖一切随宽度非降的非负费用。
            for _, a, b in 最:
                assert sum(r-l >= b-a for _, l, r in 最) <= sum(r-l >= b-a for _, l, r in 开)
            总["森林逐阈值比较"] += 1
    assert 有解 == (最 is not None)
    总["所有开缝的阵列"] += 1


def 孔排(p, d):
    q = len(p)
    行号 = {x: i for i, x in enumerate(p)}
    列 = []
    for j in range(2*q+1):
        if j % 2 == 0:
            区 = [(0, 3*q)]
        else:
            a = q+行号[j//2]
            区 = [(0, a), (a+1, 3*q)]
        for x in range(j*d, (j+1)*d):
            列.extend((x, a*d, b*d) for a, b in 区)
    return 资料(列)


def 主程序():
    for n in range(1, 5):
        for 类 in product(((), ((0, 4),), ((0, 2), (2, 4)), ((0, 3),), ((1, 4),)), repeat=n):
            全试([(x, a, b) for x, 段 in enumerate(类) for a, b in 段])
    随机 = Random(859)
    for _ in range(160):
        列 = []
        原点 = 0
        for j in range(随机.randrange(3, 12)):
            d = 随机.randrange(1, 9)
            a = 随机.randrange(2)
            while a <= 10:
                b = 随机.randint(a+2, 13)
                列.extend((x, a, b) for x in range(原点, 原点+d))
                a = b+随机.randrange(3)
            原点 += d
        料 = 资料(列)
        核对(料, {x for x in sorted(料[-1]) if 随机.randrange(2)})
        总["随机不等宽"] += 1
    for q, d in product(range(2, 19), range(1, 5)):
        料 = 孔排(list(range(q)), d)
        assert 核对(料, set()) == q
        开 = {((q+i+1)*d, (2*i+2)*d, (2*i+3)*d) for i in range(q-1)}
        开.add((q*d, 0, d))
        assert 核对(料, 开) == 0
        assert len(最优(料)) == len(开) == q
        总["顺序孔排"] += 1
        if q >= 6 and q % 2 == 0:
            交替 = [i//2+(i % 2)*(q//2) for i in range(q)]
            料 = 孔排(交替, d)
            assert 核对(料, 料[-1]) >= q-2
            assert 最优(料) is None
            总["交替孔排"] += 1
    for 项, 数 in sorted(总.items()):
        print(f"{项}通过 {数:,} 项")


if __name__ == "__main__":
    主程序()
