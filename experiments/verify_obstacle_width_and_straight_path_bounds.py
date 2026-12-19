"""由原格给出链的消环集和反链的两条路径，另验所有小排列的极值。"""

from collections import Counter, defaultdict
from itertools import permutations
from random import Random

from verify_group_trimming_and_distance_order import 组选, 变孔
from verify_full_column_groups_and_cycle_openings import 图, 最高

计 = Counter()


def 分块(p, S):
    断 = [0]+[i for i in range(1, len(p)) if abs(p[i]-p[i-1]) > S]+[len(p)]
    块 = [range(a, b) for a, b in zip(断, 断[1:])]
    区 = [(max(0, 2*min(p[B.start:B.stop])+1-S),
           min(2*len(p)+1, 2*max(p[B.start:B.stop])+2+S)) for B in 块]
    内 = [i for i, (l, r) in enumerate(区) if l > 0 and r < 2*len(p)+1]
    return 块, 区, 内


def 次序(区, 内):
    接 = [[j for j, (u, w) in enumerate(区) if i < j and max(l, u) <= min(r, w)]
         for i, (l, r) in enumerate(区)]
    达 = [set() for _ in 区]
    for i in reversed(range(len(区))):
        for j in 接[i]:
            达[i].add(j)
            达[i].update(达[j])
    可 = {i: sorted(达[i].intersection(内)) for i in 内}
    配 = {}

    def 增广(i, 问):
        for j in 可[i]:
            if j in 问:
                continue
            问.add(j)
            if j not in 配 or 增广(配[j], 问):
                配[j] = i
                return True
        return False

    for i in 内:
        增广(i, set())
    后 = {i: j for j, i in 配.items()}
    链表 = []
    for i in 内:
        if i not in 配:
            链 = [i]
            while 链[-1] in 后:
                链.append(后[链[-1]])
            链表.append(链)
    左 = set(内)-set(后)
    右 = set()
    栈 = list(左)
    while 栈:
        i = 栈.pop()
        for j in 可[i]:
            if j == 后.get(i) or j in 右:
                continue
            右.add(j)
            assert j in 配
            if 配[j] not in 左:
                左.add(配[j])
                栈.append(配[j])
    反 = 左-右
    assert not any(达[i] & 反 for i in 反)
    assert sorted(i for 链 in 链表 for i in 链) == 内
    assert len(反) == len(链表)
    return 接, 达, 链表, 反


def 最长(边, 开):
    费 = defaultdict(int)
    for u, v in sorted(边):
        费[v] = max(费[v], 费[u]+int((u, v) in 开))
    return max(费.values(), default=0)


def 复核(p, S, 宽, 高):
    q = len(p)
    块, 区, 内 = 分块(p, S)
    接, 达, 链表, 反 = 次序(区, 内)
    料, X, Y = 变孔(p, 宽, 高)
    选, _, 段, 位, _ = 组选(料, S)
    条号 = {x: i for i, x in enumerate(X)}
    所属 = {j: i for i, B in enumerate(块) for j in B}
    阻 = [defaultdict(list) for _ in 宽]
    源 = {}
    for j, h in enumerate(p):
        阻[2*h+1][所属[j]].extend([Y[j], Y[j+1]])
        for 墙 in X[2*h+1:2*h+3]:
            for t in Y[j:j+2]:
                源[墙, t] = 所属[j]
    for (l, r, a, b), 表 in 选.items():
        assert 条号[r] == 条号[l]+1
        for t, (_, 墙, _, _, _) in 表.items():
            阻[条号[l]][源[墙, t]].append(t)
    墙表 = [defaultdict(list) for _ in X]
    for j, 壁 in enumerate(阻):
        for i, 端点 in 壁.items():
            墙表[j][i].extend(端点)
            墙表[j+1][i].extend(端点)
    for i, (l, r) in enumerate(区):
        assert [j for j, 壁 in enumerate(墙表) if i in 壁] == list(range(l, r+1))
    for 壁 in 墙表:
        编 = sorted(壁)
        assert all(max(壁[i]) < min(壁[j]) for i, j in zip(编, 编[1:]))
    边 = {(D, 位[x+1, y]) for (x, y), D in 位.items()
          if x+1 == D[1] and (x+1, y) in 位}
    按墙 = defaultdict(list)
    for u, v in 边:
        assert u[1] == v[0]
        按墙[条号[u[1]]].append((u, v))
    总开 = set()
    for 链 in 链表:
        展 = 链[:1]
        for 目标 in 链[1:]:
            while 展[-1] != 目标:
                展.append(next(j for j in 接[展[-1]] if j == 目标 or 目标 in 达[j]))
        开 = set()
        for i, j in zip([None]+展, 展+[None]):
            k = max(区[i][0] if i is not None else 0, 区[j][0] if j is not None else 0)
            a = max(墙表[k][i]) if i is not None else 0
            b = min(墙表[k][j]) if j is not None else sum(高)
            assert a < b
            for u, v in 按墙[k]:
                l, r = max(u[2], v[2]), min(u[3], v[3])
                if max(l, a) < min(r, b):
                    assert a <= l < r <= b
                    开.add((u, v))
        assert 最长(边, 开) <= 1
        总开.update(开)
        计["逐链最长路"] += 1
        计["经过其他块接力"] += len(展) > len(链)
    assert 最高(图(段, 边-总开)) == 0
    assert 最长(边, 总开) <= len(反)
    长 = {D for D in 段 if D[3]-D[2] > 1}
    长边 = {(u, v) for u, v in 边 if u in 长 and v in 长}
    assert 最高(图(长, 长边-总开)) == 0 and 最长(长边, 总开) <= len(反)
    计["有单行段的阵列"] += len(长) < len(段)
    点 = set(段)

    def 横路(下):
        路 = []
        for j, 壁 in enumerate(阻):
            a = max((max(位置) for i, 位置 in 壁.items() if i in 下), default=0)
            b = min((min(位置) for i, 位置 in 壁.items() if i not in 下), default=sum(高))
            D = (X[j], X[j+1], a, b)
            assert a < b and D in 点
            路.append(D)
        路边 = set(zip(路, 路[1:]))
        assert 路边 <= 边
        return set(路), 路边

    前 = {i for i, 后 in enumerate(达) if 后 & 反}
    A, B = 横路(前)
    C, D = 横路(前 | 反)
    assert 最高(图(A | C, B | D)) >= len(反)
    计["两路下界和森林上界"] += 1
    return len(反)


def 极值(q, S):
    c = (S+1)//2
    return 0 if q <= S+c+1 else (q-2*c+S)//(S+1)


def 主程序():
    for q in range(2, 8):
        for S in range(1, q+1):
            最多 = 0
            for p in permutations(range(q)):
                if q <= 6 or S <= 2:
                    w = 复核(p, S, [1]*(2*q+1), [2]*(q+2))
                else:
                    _, 区, 内 = 分块(p, S)
                    w = len(次序(区, 内)[-1])
                最多 = max(最多, w)
                计["小排列宽度"] += 1
            assert 最多 == 极值(q, S)
            计["最大宽度"] += 1
    随机 = Random(878)
    for _ in range(320):
        q = 随机.randint(8, 28)
        p = list(range(q))
        随机.shuffle(p)
        w = [随机.randint(1, 4) for _ in range(2*q+1)]
        h = [2]+[随机.randint(1, 4) for _ in range(q)]+[3]
        S = 随机.randint(1, min(6, q//2))
        assert 复核(p, S, w, h) <= 极值(q, S)
    for t in range(3, 9):
        q = 2**t
        p = [int(f"{i:0{t}b}"[::-1], 2) for i in range(q)]
        for S in range(1, q//8+1):
            _, 区, 内 = 分块(p, S)
            w = len(次序(区, 内)[-1])
            assert 4*S*w >= q
            计["数位倒序的尺度"] += 1
    for h in range(3, 18):
        先偶 = list(range(0, 2*h, 2))+list(range(1, 2*h, 2))
        p = [k for i in 先偶 for k in (i, 2*h+i)]
        assert 复核(p, 2, [1]*(8*h+1), [2]*(4*h+2)) <= 4
        计["四条链的例子"] += 1
    for 项, 数 in sorted(计.items()):
        print(f"{项}通过 {数:,} 项")


if __name__ == "__main__":
    主程序()
