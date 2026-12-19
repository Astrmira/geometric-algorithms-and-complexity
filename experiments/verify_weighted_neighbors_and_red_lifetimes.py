"""用全二染色检查诱导边不等式，再对红接触计数作四种独立计算。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random

计数 = Counter()


def 染色():
    点 = range(4)
    对 = list(combinations(点, 2))
    掩码 = range(16)
    在 = [[(s >> i) & 1 for i in 点] for s in 掩码]
    for 重 in product((0, 1, 3), repeat=6):
        边 = [(i, j, w) for (i, j), w in zip(对, 重) if w]
        总 = sum(重)
        for s in 掩码:
            选 = 在[s]
            邻 = [sum(w for i, j, w in 边 if v in (i, j)) for v in 点]
            入 = [sum(w * 选[i + j - v] for i, j, w in 边 if v in (i, j)) for v in 点]
            大, 样 = max(邻), max(入)
            d = sum(选[v] * 邻[v] for v in 点)
            a = sum(w * 选[i] * 选[j] for i, j, w in 边)
            assert d == sum(入)
            过, 和 = 0, 0
            for t in 掩码:
                左 = 在[t]
                权 = [sum(w * 选[i + j - v] * 左[i + j - v]
                         for i, j, w in 边 if v in (i, j)) for v in 点 if not 左[v]]
                b = sum(权)
                和 += b
                a1 = sum(w * 选[i] * 选[j] for i, j, w in 边 if 左[i] != 左[j])
                assert a1 <= a and b <= d
                小 = max(权, default=0)
                assert 小 <= 样
                if 8 * b >= d:
                    过 += 1
                    assert d == 0 or 小 > 0
                    if d > 256 * a:
                        assert (b - 32 * a1) * 8 * 样 >= (d - 256 * a) * 小
                计数["左右着色"] += 1
            assert 和 == d * 4 and 7 * 过 >= 16
            for p in (F(1, 4), F(3, 4)):
                权 = [p + v for v in 选]
                价 = sum(w * 权[i] * 权[j] for i, j, w in 边)
                峰 = max((p * 邻[i] + 入[i] for i in 点), default=0)
                z1 = max(2 * p * 总 - 8 * d, F(0)) / max(1, 大)
                z2 = max(p * d - 64 * a, F(0)) / max(1, 样)
                assert 价 == p * p * 总 + p * d + a
                assert 价 <= 321 * a + (z1 / 2 + 5 * z2) * 峰
                计数["最大邻居权"] += 1
                if z1 > 0:
                    计数["第一误差非零"] += 1
                if z2 > 0:
                    计数["第二误差非零"] += 1


def 穷举删边(边):
    """逐个子集，用无向关联列的二元消元独立判断森林。"""
    最小 = sum(w for i, j, w in 边)
    for m in range(1 << len(边)):
        基 = {}
        价 = 0
        for k, (i, j, w) in enumerate(边):
            if m >> k & 1:
                价 += w
                if 价 >= 最小:
                    break
                continue
            x = (1 << i) ^ (1 << j)
            while x and x.bit_length() in 基:
                x ^= 基[x.bit_length()]
            if not x:
                break
            基[x.bit_length()] = x
        else:
            最小 = min(最小, 价)
    return 最小


def 分层(高, 边):
    合, 秩 = 0, 0
    for h in range(1, max(高, default=0) + 1):
        剩余 = {i for i, a in enumerate(高) if a >= h}
        邻 = {i: set() for i in 剩余}
        数 = 0
        for i, j, w in 边:
            if w >= h:
                邻[i].add(j)
                邻[j].add(i)
                数 += 1
        根 = 0
        while 剩余:
            根 += 1
            栈 = [剩余.pop()]
            while 栈:
                可走 = 邻[栈.pop()] & 剩余
                栈.extend(可走)
                剩余 -= 可走
        合 += 根
        秩 += 数 + 根 - len(邻)
    return 合, 秩


def 最宽(高, 边, 序):
    点 = range(len(高))
    路 = [[0] * len(高) for _ in 点]
    for i, j, w in 边:
        路[i][j] = 路[j][i] = max(w, 路[i][j])
    for k in 点:
        for i in 点:
            for j in 点:
                路[i][j] = max(路[i][j], min(路[i][k], 路[k][j]))
    return {v: max((路[v][u] for u in 序[:i]), default=0) for i, v in enumerate(序)}


def 合并(高, 边, 序):
    代表 = list(range(len(高)))
    死亡 = dict.fromkeys(代表, 0)
    先 = {v: k for k, v in enumerate(序)}
    for i, j, w in sorted(边, key=lambda e: -e[2]):
        a, b = sorted((代表[i], 代表[j]), key=先.get)
        if a != b:
            死亡[b] = w
            代表 = [a if u == b else u for u in 代表]
    return 死亡


def 核验(高, 边, 行):
    assert 行 == sum(高) - sum(w for _, _, w in 边)
    价 = 穷举删边(边)
    合, 秩 = 分层(高, 边)
    assert 价 == 秩 and 合 == 价 + 行
    if 价 > 0:
        计数["正反馈预算"] += 1
    for 方向 in (-1, 1):
        序 = sorted(range(len(高)), key=lambda i: (-高[i], i * 方向))
        d = 最宽(高, 边, 序)
        assert 合并(高, 边, 序) == d
        寿命 = [高[i] - d[i] for i in 序]
        assert all(a >= 0 for a in 寿命) and sum(寿命) == 合
        档 = sum((1 << a.bit_length()) - 1 for a in 寿命)
        assert 合 <= 档 <= 2 * 合
        计数["最宽路与逐级合并"] += 1


def 方格():
    for m in range(1 << 12):
        格 = {(i, j) for i in range(4) for j in range(3) if m >> (3 * i + j) & 1}
        归属, 高 = {}, []
        for i, j in sorted(格):
            if (i, j - 1) not in 格:
                高.append(0)
            高[-1] += 1
            归属[i, j] = len(高) - 1
        边 = Counter((v, 归属[i + 1, j]) for (i, j), v in 归属.items() if (i + 1, j) in 格)
        行 = sum((i - 1, j) not in 格 for i, j in 格)
        核验(高, [(i, j, w) for (i, j), w in 边.items()], 行)
        计数["方格集合"] += 1


def 多重图():
    随机 = Random(920)
    for _ in range(540):
        高 = [随机.randint(3, 13) for _ in range(随机.randint(3, 7))]
        边 = []
        左, 右 = 高.copy(), 高.copy()
        for _ in range(随机.randint(3, 10)):
            i, j = sorted(随机.sample(range(len(高)), 2))
            空 = min(右[i], 左[j])
            if 空:
                w = 随机.randint(1, 空)
                边.append((i, j, w))
                右[i] -= w
                左[j] -= w
        核验(高, 边, sum(左))
        计数["多重图"] += 1
        if len(边) > len({(i, j) for i, j, _ in 边}):
            计数["含平行边"] += 1


if __name__ == "__main__":
    染色()
    方格()
    多重图()
    for 名, 值 in 计数.items():
        print(名, 值)
