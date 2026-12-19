"""用有限状态及有理数截面独立复核笔记 763 至 776 的局部计数。"""

from bisect import bisect_left
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from math import prod
from random import Random

计数 = Counter()
无穷 = 10**8


def 子集(母集):
    for k in range(len(母集) + 1):
        for 选择 in combinations(sorted(母集), k):
            yield frozenset(选择)


def 支撑(P):
    return frozenset(i for i, v in enumerate(P) if v)


def 小于等于(P, T):
    return all(a <= b for a, b in zip(P, T))


def 验证证据():
    """从任意非单调名单逐区间求最小删除费用。"""
    随机 = Random(773)
    n = 4
    状态 = list(product(range(3), repeat=n))
    子表 = {T: [V for V in 状态 if 小于等于(V, T)] for T in 状态}
    支 = {P: 支撑(P) for P in 状态}
    概率 = [F(1, 5), F(1, 2), F(4, 7), F(1)]
    for 轮 in range(24):
        表 = {V for V in 状态 if 随机.randrange(100) < 30 + 轮*2}
        for _ in range(4):
            甲, 乙 = 随机.sample(状态, 2)
            下 = tuple(map(min, 甲, 乙))
            上 = tuple(map(max, 甲, 乙))
            表.update(V for V in 子表[上] if 小于等于(下, V))
        # 任意状态不必入表。每个证据区间独立按全称量词检验。
        合格 = defaultdict(set)
        for U in 表:
            for P in 子表[U]:
                if len(支[P]) <= 2 and all(V in 表 for V in 子表[U] if 小于等于(P, V)):
                    合格[U].add(P)
        解 = {}
        for 免费 in (False, True):
            费, 根 = {}, {}
            for T in 状态:
                选项 = [(sum(x != y and (免费 is False or x == 2)
                            for x, y in zip(T, U)), P)
                       for U in 子表[T] for P in 合格[U]]
                费[T] = min((值 for 值, _ in 选项), default=无穷)
                根[T] = {P for 值, P in 选项 if 值 == 费[T]}
                计数["多下端同价"] += len(根[T]) > 1
            for T in 状态:
                for V in 子表[T]:
                    改动 = {i for i in range(n) if V[i] != T[i]}
                    if all(T[i] == 2 for i in 改动):
                        assert 费[T] <= 费[V] + len(改动)
                        if 费[T] < 费[V]:
                            assert all(支[P] & 改动 for P in 根[T])
                            计数["严格降价"] += 1
                    if any(支[P].isdisjoint(改动) for P in 根[T]):
                        assert 费[V] <= 费[T]
                    if 免费 and all(T[i] == 1 for i in 改动):
                        assert 费[T] <= 费[V]
                    计数["状态对"] += 1
            解[免费] = 费
        for S in 子集(range(n)):
            色 = list(子集(S))
            质量 = {B: prod((概率[i] if i in B else 1-概率[i] for i in S), start=F(1))
                  for B in 色}
            assert sum(质量.values()) == 1
            for j in range(3):
                W = defaultdict(set)
                for B in 色:
                    for U, 集 in 合格.items():
                        for P in 集:
                            D = 支[P]
                            if not D <= S or any(P[i] != U[i] for i in D):
                                continue
                            if any(U[i] == 1 or (U[i] == 2 and i not in B)
                                   for i in range(n) if i not in D):
                                continue
                            if sum(U[i] == 0 for i in B-D) <= j:
                                W[B].add(P)
                    T = tuple(int(i in S) + int(i in B) for i in range(n))
                    if 解[True][T] <= j:
                        assert W[B]
                收 = defaultdict(F)
                for X in 色:
                    for P in W[X]:
                        Y = X | 支[P]
                        assert P in W[Y] and W[Y] <= W[X]
                        收[Y] += 质量[X] / len(W[X])
                        计数["均分去向"] += 1
                for Y, 值 in 收.items():
                    只有真 = tuple(2*int(i in Y) for i in range(n))
                    assert 解[False][只有真] <= j + 2
                    assert 值 <= 质量[Y] / min(概率)**2
                assert sum(收.values()) == sum(质量[X] for X in 色 if W[X])
                计数["逐色质量守恒"] += 1


def 取高(面, x, y):
    a, b, c = 面
    return a*x + b*y + c


def 求切换(面, 选, y):
    """直接在一条纵向截线上逐对求半平面交的上界。"""
    结果 = []
    for i in 选:
        a, b, c = 面[i]
        左, 右 = F(0), F(10)
        for j in 选:
            if i == j:
                continue
            d, e, f = 面[j]
            assert a != d
            交点 = ((e-b)*y + f-c)/(a-d)
            if a < d:
                左 = max(左, 交点)
            else:
                右 = min(右, 交点)
        if 左 < 右:
            结果.append((左, 右, i))
    结果.sort()
    assert all(a[1] == b[0] for a, b in zip(结果, 结果[1:]))
    return 结果


def 拼图(面, 选):
    双侧 = [求切换(面, 选, F(y)) for y in (0, 1)]
    同 = []
    for 左, 右 in zip(*双侧):
        if 左[2] != 右[2]:
            break
        同.append(左[2])
    assert 同 and 同[0] == -1
    接线 = [(双侧[0][k][1], 双侧[1][k][1]) for k in range(len(同)-1)]
    末项 = {同[-1]}
    for 图 in 双侧:
        if len(图) > len(同):
            末项.add(图[len(同)][2])
    return 同, 接线, 末项


def 真值(面, 选, x, y):
    return min(取高(面[i], x, y) for i in 选)


def 试验图(随机):
    """两侧共享同一组三维平面，截线位置用分数表示。"""
    量纲 = 100000
    面 = {-i-1: (-2*i*量纲, (随机.randrange(-800, 800) if i else 0), i*i*量纲)
          for i in range(11)}
    for i in range(6):
        j = 随机.randrange(2, 10)
        面[i] = (-2*j*量纲-随机.randrange(1, 5001)*10-i,
                随机.randrange(-115000, 115001), j*j*量纲-随机.randrange(30000, 490000))
        if 面[i][-1] + min(0, 面[i][1]) <= 0:
            a, b, _ = 面[i]
            面[i] = (a, b, 160010)
    return 面


def 试验截点(面, 随机):
    结果 = []
    for k in range(1, 10):
        y = F(随机.randrange(1, 1000), 1001)
        a, b, c = 面[-k]
        d, e, f = 面[-k-1]
        x = ((e-b)*y+f-c)/(a-d)
        if 随机.randrange(2):
            x += F(随机.randrange(-40, 41), 100)
        # 名字有多种来源。可要求某张真面在场并容许删除若干个阻挡者。
        选项 = []
        for _ in range(3):
            需 = 随机.randrange(-1, 6)
            阻 = frozenset(随机.sample(range(6), 随机.randrange(4))) - {需}
            选项.append((需, 阻))
        结果.append((x, y, 取高(面[-k], x, y), 选项))
    return 结果


def 读表(面, 点, 选):
    同, 接线, 末项 = 拼图(面, 选)
    条目 = []
    for 名, (x, y, z, 选项) in enumerate(点):
        位置 = [甲*(1-y)+乙*y for 甲, 乙 in 接线]
        片号 = bisect_left(位置, x)
        if 片号 == len(位置):
            continue
        u = 取高(面[同[片号]], x, y)
        assert u == 真值(面, 选, x, y)
        级 = sum(min(z, u) <= 取高(面[i], x, y) <= max(z, u)
                and 取高(面[i], x, y) != z for i in 选)
        价格, 来源 = min(((len(阻 & 选), 需) for 需, 阻 in 选项 if 需 in 选),
                      default=(无穷, -1))
        条目.append((片号, 名, 级+价格, 来源))
    return 同, 接线, 末项, sorted(条目)


def 弦交集(面, 选, 接线):
    a, b = 接线
    两高 = [真值(面, 选, x, F(y)) for y, x in enumerate((a, b))]
    return {i for i in set(面)-选
            if all(取高(面[i], x, y) < 两高[y] and 取高(面[i], 0, y) > 0
                   for y, x in enumerate((a, b)))}


def 信号(表, 余):
    return next(((片, 名, 源) for 片, 名, 费, 源 in 表[3] if 余[名] >= 费), None)


def 识别(表, 余, 步, 后):
    """只看放回结果和余量，分别施行 765 与 769 的规则。"""
    同, _, 末, _ = 表
    候选 = set(末)
    if 后:
        候选.update(同[-步-4:])
    初 = 信号(表, 余)
    if 初 is not None:
        i, _, 来源 = 初
        候选.add(来源)
        if 后:
            候选.update(同[max(0, i-步-2):i+2])
        else:
            候选.update(同[max(0, i-1):i+步+4])
    return 候选


def 验证截面():
    随机 = Random(776)
    for _ in range(12):
        面 = 试验图(随机)
        常驻 = frozenset(i for i in 面 if i < 0)
        点 = 试验截点(面, 随机)
        表 = {B: 读表(面, 点, 常驻 | B) for B in 子集(range(6))}
        for B, 旧 in 表.items():
            同, 线, _, 条 = 旧
            计数["公共换面"] += len(线)
            交 = [弦交集(面, 常驻 | B, 轴) for 轴 in 线]
            for i, 名, 费, 源 in 条:
                if 费 >= 无穷:
                    continue
                余 = [0]*len(点)
                # 负一仅用于删除其他检测记录的子试验。
                for 模式 in (0, 1, 2):
                    if 模式 == 0:
                        余 = [-1]*len(点)
                    elif 模式 == 1:
                        余 = [0]*len(点)
                    else:
                        余 = [随机.randrange(3) for _ in 点]
                    余[名] = 费
                    if 信号(旧, 余) != (i, 名, 源):
                        continue
                    for 终 in range(max(0, i-2), min(len(线), i+3)):
                        if not 交[终]:
                            continue
                        后 = 终 < i
                        步 = abs(终-i)
                        for J in 子集(交[终]):
                            if not J:
                                continue
                            新 = 表[B | J]
                            加大 = 余.copy()
                            加大[名] += 2*len(J)
                            assert 信号(旧, 加大) == (i, 名, 源)
                            报告 = 识别(新, 加大, 步, 后)
                            assert len(报告) <= (2*步+21 if 后 else 步+17)
                            assert 报告 & J, (旧, 新, 余, 加大, J)
                            计数["内线后置" if 后 else "首点前置"] += 1
                            if len(J) >= 2:
                                计数["同时放回多面"] += 1
                            if not 新[2] & J:
                                计数["仅看末项不足"] += 1
                            现 = 信号(新, 加大)
                            if 现 and 现[2] in J and 现[1] != 名:
                                计数["其他来源提前"] += 1
                            if not 识别(新, 余, 步, 后) & J:
                                计数["原余量不足"] += 1


if __name__ == "__main__":
    验证证据()
    验证截面()
    for 项 in ("多下端同价", "均分去向", "首点前置", "内线后置",
              "仅看末项不足", "其他来源提前", "原余量不足"):
        assert 计数[项] > 0, 项
    for 名称, 次数 in 计数.items():
        print(f"{名称}通过 {次数:,} 项")
