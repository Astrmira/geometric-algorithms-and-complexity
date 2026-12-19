"""用含孔方格、分段仿射凹屋面和有理直线核对切口、交接与实际负担。"""

from collections import Counter, defaultdict
from fractions import Fraction as 分数
from itertools import combinations, product
from random import Random

from verify_extremal_splits_and_branching_row_sweeps import 公共, 核验行片, 计


def 区间恒等式():
    """切点本身的接触属于两边。精确检查所有有序对及所有切法。"""
    for n in range(1, 7):
        选项 = [(a, b) for a in range(2*n+1) for b in range(a, 2*n+1)]
        for 位 in product((0, 1), repeat=n-1):
            界 = [0]+[2*i for i, v in enumerate(位, 1) if v]+[2*n]
            项 = []
            for a, b in 选项:
                行 = sum(1 << i for i, (s, t) in enumerate(zip(界, 界[1:])) if a <= t and b >= s)
                缝 = sum(1 << i for i, w in enumerate(界[1:-1]) if a <= w <= b)
                项.append((行, 缝))
            for 行, 缝 in 项:
                for 行二, 缝二 in 项:
                    公 = 行 & 行二
                    assert 公.bit_count() == int(bool(公))+(缝 & 缝二).bit_count()
            计["行上有序对"] += len(项)**2


def 成图(行列):
    表, 横, 编 = [], [], {}
    for x, 区间 in enumerate(行列):
        for a, b in 区间:
            assert b-a >= 2
            for y in range(a, b):
                assert (x, y) not in 编
                编[x, y] = len(表)
            横.append(x)
            表.append((a, b))
    边 = sorted({(u, 编[x+1, y]) for (x, y), u in 编.items() if (x+1, y) in 编})
    return 表, 横, 编, 边


def 选取(点数, 序):
    头 = list(range(点数))

    def 代表(i):
        while i != 头[i]:
            头[i] = 头[头[i]]
            i = 头[i]
        return i

    打开 = set()
    for u, v in 序:
        a, b = 代表(u), 代表(v)
        if a == b:
            打开.add((u, v))
        else:
            头[a] = b
    return 打开


def 计费(点数, 费用, 穷举=False):
    """独立地按费用阈值和按生成森林计算，不同边允许同价。"""
    序 = sorted(费用, key=费用.get, reverse=True)
    F = 选取(点数, 序)
    收费 = sum(费用[e] for e in F)
    累计 = 旧 = 0
    for t in sorted(set(费用.values())):
        活 = [e for e in 费用 if 费用[e] >= t]
        邻 = defaultdict(set)
        for u, v in 活:
            邻[u].add(v)
            邻[v].add(u)
        余, 分支 = set(range(点数)), 0
        while 余:
            分支 += 1
            栈 = [余.pop()]
            while 栈:
                for v in 邻[栈.pop()]:
                    if v in 余:
                        余.remove(v)
                        栈.append(v)
        秩 = len(活)-点数+分支
        assert 秩 == len(F.intersection(活))
        累计 += (t-旧)*秩
        旧 = t
    assert 累计 == 收费
    if 穷举:
        # 非负费用下，最优解可以只开独立环数那么多条边。
        assert 收费 == min(sum(费用[e] for e in S) for S in combinations(序, len(F))
                         if not 选取(点数, set(序).difference(S)))
        计["全枚举对照"] += 1
    计["积分与生成森林"] += 1
    return F


def 森林(图, F, 随机):
    表, 横, 编, 边 = 图
    邻, 切口, 终止 = defaultdict(dict), {}, []
    for e in 边:
        u, v = e
        for y in range(*公共(表, e)):
            for a, b, 朝 in ((u, v, 1), (v, u, -1)):
                if e in F:
                    切口[a, 朝, y] = b
                else:
                    邻[a, 朝][y] = b
    已取, 分类 = set(), {}
    for 根 in 随机.sample(range(len(表)), len(表)):
        if 根 in 已取:
            continue
        已取.add(根)
        分类.update({(根, y): (根, "根", 0) for y in range(*表[根])})
        栈 = [根]
        while 栈:
            d = 栈.pop()
            for 朝 in (-1, 1):
                for e in sorted(set(邻[d, 朝].values())):
                    if e not in 已取:
                        原 = 已取.copy()
                        核验行片(表, 邻, d, e, 朝, 已取, 分类, 计["行片"]+1, 切口, 终止)
                        栈.extend(sorted(已取-原))
    assert len(已取) == len(表) and len(分类) == len(编)
    缝端 = set()
    for 串, a, b, 朝, 对岸 in 终止:
        d = 串[0]
        assert (d, 对岸) not in 缝端
        缝端.add((d, 对岸))
        assert all(分类[u, y][1] == "行" for u in 串 for y in range(a, b))
        assert all(切口[d, 朝, y] == 对岸 for y in range(a, b))
    assert len(缝端) <= 2*len(F)
    for (_, y), d in 编.items():
        if y in 邻[d, -1]:
            continue
        色 = []
        while d is not None:
            if not 色 or 色[-1] != 分类[d, y]:
                色.append(分类[d, y])
            d = 邻[d, 1].get(y)
        assert len(色) <= 3 and sum(类 != "行" for _, 类, _ in 色) <= 1
        计["森林行"] += 1
    计["切开后的图"] += 1
    return 终止


def 方孔(k, 随机):
    位置 = 随机.sample(range(k), k)
    行列 = [[(0, 3*k)]]
    for y in 位置:
        行列.extend([[(0, k+y), (k+y+1, 3*k)], [(0, 3*k)]])
    图 = 成图(行列)
    表, _, 编, 边 = 图
    周长 = sum((x+s, y+t) not in 编 for x, y in 编
             for s, t in ((-1, 0), (1, 0), (0, -1), (0, 1)))
    assert 周长 == 14*k+2 and len(边) == 4*k and len(表) == 3*k+1
    费用 = {e: len(range(*公共(表, e))) for e in 边}
    F = 计费(len(表), 费用, k <= 4)
    assert len(F) == k and sum(费用[e] for e in F) >= k*k
    路 = [{(编[x, y], 编[x+1, y]) for x in range(2*k)} for y in (0, 3*k-1)]
    assert 路[0].isdisjoint(路[1]) and 路[0] | 路[1] == set(边)
    assert sum(len(S & F) for S in 路) == k
    森林(图, F, 随机)
    计["错位方孔"] += 1
    return 图


def 直线(图, F, 终止, 随机):
    """屋面按整行折成折线，各列下界是自身两端的弦，直线以横坐标作参数。"""
    表, 横, 编, 边 = 图
    轴, 高 = 随机.choice(sorted(编))
    y = 分数(高)+分数(随机.randrange(1, 17), 17)
    k = 分数(随机.randint(-3, 3), 13)
    h = y-k*轴
    t = -2*y*k+分数(随机.randint(-4, 4), 31)
    g = -y*y-分数(随机.randint(2, 22), 5)-t*轴

    def 在层(x, a, b):
        Y, Z = h+k*x, g+t*x
        j = Y//1
        return a < Y < b and a*b-(a+b)*Y < Z < j*(j+1)-(2*j+1)*Y

    def 截取(l, r, a, b):
        # 直接求直线同时满足全部严格半空间约束的开区间。
        不等式 = [(h-a, k), (b-h, -k), (g-a*b+(a+b)*h, t+(a+b)*k)]
        for j in range(a, b):
            不等式.append((j*(j+1)-(2*j+1)*h-g, -(2*j+1)*k-t))
        for w, v in 不等式:
            if v == 0:
                if w <= 0:
                    return None
            elif v > 0:
                l = max(l, -w/v)
            else:
                r = min(r, -w/v)
        if l < r:
            assert 在层(分数(l+r, 2), a, b)
            return l, r
        return None

    遇 = {}
    for u, v in 边:
        x = 横[v]
        if 在层(x, *表[u]) and 在层(x, *表[v]):
            assert x not in 遇
            遇[x] = (u, v)
    片 = sorted((段[0], 段[1], d) for d, (a, b) in enumerate(表)
               if (段 := 截取(横[d], 横[d]+1, a, b)) is not None)
    上段, 所用, 已核 = None, [], set()
    for l, r, d in 片:
        if 上段 is not None:
            assert 上段 <= l
        if 上段 == l and l in 遇:
            assert (所用[-1], d) == 遇[l] and d not in 所用
            已核.add(l)
            计["严格过墙"] += 1
        else:
            所用 = []
        所用.append(d)
        assert sum(e in F for e in zip(所用, 所用[1:])) <= len(F)
        上段 = r
    assert 已核 == 遇.keys()
    for 串, a, b, 朝, 对岸 in 终止:
        l = min(横[d] for d in 串)
        r = max(横[d] for d in 串)+1
        基, 外 = (l, r) if 朝 == 1 else (r, l)
        段 = 截取(l, r, a, b)
        if 段 is None:
            continue
        计["终止带到访"] += 1
        assert any(x != 基 for x in 段)
        for x in 段:
            if x == 基:
                continue
            if 在层(x, a, b):
                assert x == 外
                # 对岸完整覆盖这个终止区间，其整列弦不会高于终止图。
                assert 表[对岸][0] <= a < b <= 表[对岸][1]
                assert x in 遇 and 遇[x] in F and set(遇[x]) == {串[0], 对岸}
                计["以切口付费"] += 1
            else:
                Y, Z = h+k*x, g+t*x
                j = Y//1
                assert Z in (a*b-(a+b)*Y, j*(j+1)-(2*j+1)*Y)
                计["以图或屋面付费"] += 1
    计["有理直线"] += 1


def 主程序():
    随机 = Random(829)
    区间恒等式()
    for k in range(2, 31):
        方孔(k, 随机)
    for i in range(560):
        n = 随机.randint(4, 9 if i < 180 else 26)
        h = 随机.randint(6, 9 if i < 180 else 19)
        行列 = []
        for _ in range(n):
            a = 随机.randint(0, 2)
            列 = []
            while a+2 <= h:
                b = 随机.randint(a+2, h) if 随机.randrange(5) else h
                列.append((a, b))
                a = b+随机.randint(1, 2)
            行列.append(列)
        图 = 成图(行列)
        表, _, _, 边 = 图
        费用 = {e: 分数(随机.randint(0, 15), 随机.randint(1, 5)) for e in 边}
        F = 计费(len(表), 费用, len(边) <= 15)
        if i % 3 == 1:
            F.update(e for e in 边 if 随机.randrange(4) == 0)
        终止 = 森林(图, F, 随机)
        for _ in range(4 if i < 180 else 2):
            直线(图, F, 终止, 随机)
    for 键 in ("行上有序对", "错位方孔", "积分与生成森林", "全枚举对照", "切开后的图",
              "森林行", "终止带", "多行终止带", "占满首项", "部分首项", "有理直线",
              "严格过墙", "终止带到访", "以切口付费", "以图或屋面付费"):
        assert 计[键] > 0, 键
        print(f"{键}通过 {计[键]:,} 项")


if __name__ == "__main__":
    主程序()
