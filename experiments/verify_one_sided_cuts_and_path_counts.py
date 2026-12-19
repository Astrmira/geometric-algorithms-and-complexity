"""按实际单位重建单侧开缝和直通路径，复算换路界的两个方向。"""

from collections import Counter, defaultdict
from itertools import permutations, product

from verify_full_column_groups_and_cycle_openings import 图, 孔排, 段位, 最高, 行图

计 = Counter()


def 核端(格, 蓝, l, r, t, a, b, d):
    左, 右 = [(x, y) for z, x, y in 蓝 if z == t and x <= l < r <= y][0]
    assert l == 左 or r == 右
    for x in (l-1, r):
        for y in (t-1, t):
            if (x, y) in 格:
                _, u, w = 格[x, y]
                assert a <= u < w <= b
    if (l == 左) != (r == 右):
        计["仅有一端停止"] += 1
    计["组内选线"] += 1


def 读回(格, l, r, v, t, d):
    计["全部起步"] += 1
    if abs(t-v) <= d:
        return
    y = v if v < t else v-1
    for x in (l-1, r):
        if (x, y) not in 格:
            continue
        _, a, b = 格[x, y]
        assert b-a >= 2
        u = b if v < t else a
        if min(t, v) <= u <= max(t, v) and abs(t-u) <= d:
            计["借助邻列"] += 1
            return
    raise AssertionError((l, r, v, t, d))


def 复算(顺序, d):
    q = len(顺序)
    p = sorted(range(q), key=顺序.__getitem__)
    格, 行, 蓝, 组, _, 可选 = 孔排(p, d)
    高 = 3*q*d
    assert len(组) == 3*q+1
    长 = set()
    中 = {}
    for l, r, a, b in 组:
        assert r-l == d
        i = l//(2*d)
        切 = set()
        if l % (2*d) == 0 and 0 < i < q:
            x, y = sorted(顺序[i-1:i+1])
            切 = {(q+x+1)*d, (q+y)*d}
        for t in 切:
            核端(格, 蓝, l, r, t, a, b, d)
        端 = [a]+sorted(切)+[b]
        for u, w in zip(端, 端[1:]):
            if u in 切:
                for v in range(u+1, w+1):
                    读回(格, l, r, v, u, d)
            if w in 切:
                for v in range(u, w):
                    读回(格, l, r, v, w, d)
            if w-u == 1:
                计["跳过单行中段"] += 1
                continue
            D = (l, r, u, w)
            长.add(D)
            if u in 切 and w in 切:
                中[i] = D
    位 = 段位(长)
    边 = Counter((D, 位[x+1, y]) for (x, y), D in 位.items()
                if x+1 == D[1] and (x+1, y) in 位)
    首 = (0, d, 0, 高)
    末 = (2*q*d, (2*q+1)*d, 0, 高)
    assert len(set(图(长, 边).values())) == 1
    assert len(边)-len(长)+1 == len(中)+1
    代表 = {}
    前 = None
    for i in range(1, q):
        assert (i in 中) == ((abs(顺序[i]-顺序[i-1])-1)*d >= 2)
        if i in 中:
            正 = 顺序[i] > 顺序[i-1]
            if 正 != 前:
                代表[i] = 正
            前 = 正
    s = len(代表)

    # 从逐行单位汇总的接触建图，用最长路递推允许任意端点。
    起上 = next(iter(代表.values()), True)
    开 = {(x, y) for x, y in 边 if y in 中.values() or (x == 首 and (y[3] == 高) == 起上)}
    assert set(图(长, set(边)-开).values()) == {(首, 0)}
    费 = defaultdict(int)
    for x, y in sorted(边):
        费[y] = max(费[y], 费[x]+int((x, y) in 开))
    assert 费[末] == max(费.values()) == s+1
    子 = 长-{段 for i, 段 in 中.items() if i not in 代表}
    子边 = {(x, y) for x, y in 边 if x in 子 and y in 子}
    assert set(图(子, 子边).values()) == {(首, s+1)}

    # 生成两条边路与一条每次都换路的路径，逐边核实覆盖。
    def 走(上, 换):
        路 = [首]
        for j in range(1, 2*q):
            i = j//2
            if 换 and j % 2 == 0 and i in 代表:
                assert 代表[i] == 上
                路.append(中[i])
                上 = not 上
            else:
                路.append(位[j*d, 高-1 if 上 else 0])
        路.append(末)
        return set(zip(路, 路[1:]))

    assert 走(True, False) | 走(False, False) | 走(起上, True) == 子边
    计["最长路和三路覆盖"] += 1
    return s, min(边.values()), 最高(行图(行, 蓝-可选, 0))


def 主程序():
    for q in range(2, 7):
        for 顺序, d in product(permutations(range(q)), (1, 2)):
            复算(顺序, d)
            计["穷举排列和宽度"] += 1
    for q, d in product(range(8, 25, 2), range(1, 5)):
        交替 = [j//2+(j % 2)*(q//2) for j in range(q)]
        逆 = sorted(range(q), key=交替.__getitem__)
        s, _, 秩 = 复算(逆, d)
        assert s <= 3 and 秩 >= q-2
        s, 最短, 秩 = 复算(交替, d)
        assert s == q-1 and 最短 >= (q//2-2)*d and 秩 >= q-2
        计["两种方向逐对检查"] += 1
    for 项, 数 in sorted(计.items()):
        print(f"{项}通过 {数:,} 项")


if __name__ == "__main__":
    主程序()
