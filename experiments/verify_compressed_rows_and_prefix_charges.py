"""逐个预切集、插入集和下一条红接触复算压缩行与未对齐端的费用。"""

from collections import Counter
from itertools import product
from math import prod
from random import Random

from verify_red_insertions_and_variable_extensions import 表面, 状态, 插入, 计数
from verify_symmetric_openings_and_extended_bands import 列表, 行表, 蓝表, 行图, 最高

总 = Counter()


def 子集(项):
    for 掩 in range(1 << len(项)):
        yield frozenset(x for i, x in enumerate(项) if (掩 >> i) & 1)


def 原表(曲面):
    格, 红, 蓝 = 曲面
    行 = 行表(格)
    端 = {}
    for (x, t), (l, r) in 蓝.items():
        if x != l:
            continue
        内 = [红[z, t] for z in range(l+1, r)]
        assert len(内) == len(set(内))
        上, 下 = 行[x, t], 行[x, t-1]
        if 上[1] != l or 下[1] != l:
            端[t, l, 1] = 内
        if 上[2] != r or 下[2] != r:
            端[t, r, -1] = 内[::-1]
    return 端


def 压缩(曲面, 预选, 端):
    格, 红, 蓝 = 曲面
    段 = {}
    for x, y in 格:
        l, r = x, x+1
        while (l, y) in 红 and 红[l, y] not in 预选:
            l -= 1
        while (r, y) in 红 and 红[r, y] not in 预选:
            r += 1
        段[x, y] = (l, r)
    永久 = set()
    用过 = set()
    费用 = {a: next((j for j, e in enumerate(表) if e in 预选), len(表))
          for a, 表 in 端.items()}
    for (x, t), (l, r) in 蓝.items():
        if x != l:
            continue
        切 = [l]+[z for z in range(l+1, r) if 红[z, t] in 预选]+[r]
        for p, q in zip(切, 切[1:]):
            if 段[p, t-1] == 段[p, t] == (p, q):
                永久.update((z, t) for z in range(p, q))
                总["整侧压缩"] += 1
                if p > l and q < r:
                    总["两端均为预切"] += 1
            else:
                候选 = [(t, p, 1), (t, q, -1)]
                合格 = [a for a in 候选 if a in 费用 and 费用[a] == q-p-1]
                assert 合格 and set(合格).isdisjoint(用过)
                用过.add(合格[0])
                总["未对齐余段"] += 1
    总["预切集"] += 1
    return 永久, 费用


def 次序(曲面, 端, 预选, 剩余, 穷举):
    永久, 费 = 压缩(曲面, 预选, 端)
    各态 = {}
    集合 = 子集(剩余) if 穷举 else (frozenset(剩余[:j]) for j in range(len(剩余)+1))
    for 添 in 集合:
        已 = 预选 | 添
        现 = 状态(*曲面, 已, 永久)
        各态[添] = 现
        if not 添:
            assert 现[1] == 永久
        else:
            for e in 添 if 穷举 else (剩余[len(添)-1],):
                插入(曲面, 各态[添-{e}], 现, e, 已-{e}, 永久)
        if len(添) == len(剩余):
            assert all(x in (l, r-1) for (x, t), (l, r) in 曲面[2].items() if (x, t) not in 现[1])
    return 费


def 穷举表(列):
    曲面 = 表面(列)
    端 = 原表(曲面)
    红表 = sorted(set(曲面[1].values()))
    分母 = {e: 2+i % 3 for i, e in enumerate(红表)}
    和 = Counter()
    for 预选 in 子集(红表):
        剩余 = [e for e in 红表 if e not in 预选]
        费 = 次序(曲面, 端, 预选, 剩余, True)
        # 每条缝的漏选概率为其分母的倒数，按共同分母逐项累计。
        倍 = prod(分母[e]-1 for e in 预选)
        for a, 长 in 费.items():
            for j in range(1, 长+1):
                和[a, j] += 倍
    for a, 表 in 端.items():
        for j in range(1, len(表)+1):
            assert 和[a, j] == prod(分母[e] for e in 红表 if e not in 表[:j])
            总["前缀空缺概率"] += 1
    总["全子集阵列"] += 1


def 错位孔(q, d, 收):
    列 = []
    for x in range(2*q+1):
        段 = [(0, 3*q)] if x % 2 == 0 else [(0, q+x//2), (q+x//2+1, 3*q)]
        for a, b in 段:
            列.extend((z, a*d, b*d) for z in range(x*收, (x+1)*收))
    return 列


def 主程序():
    for n in range(1, 5):
        for 类 in product(((), ((0, 4),), ((0, 2), (2, 4)), ((0, 3),), ((1, 4),)), repeat=n):
            穷举表([(x, a, b) for x, 段 in enumerate(类) for a, b in 段])

    随机 = Random(850)
    for q in range(4, 10):
        for d in range(1, 5):
            列 = 错位孔(q, d, d)
            曲面 = 表面(列)
            红表 = sorted(set(曲面[1].values()))
            端 = 原表(曲面)
            assert min(b-a for _, a, b in 红表) == q*d
            for i in range(q-1):
                x = (2*i+1)*d
                a = ((q+i+1)*d, x, -1)
                assert len(端[a]) == x-1
            随机.shuffle(红表)
            k = len(红表)//3
            次序(曲面, 端, frozenset(红表[:k]), 红表[k:], False)
            小 = 错位孔(q, d, 1)
            assert 最高(行图(行表(列表(小)), 蓝表(小), 1)) == 0
            总["放大错位孔与压列"] += 1
    for 项, 数 in sorted((总+计数).items()):
        print(f"{项}通过 {数:,} 项")


if __name__ == "__main__":
    主程序()
