"""逐格检查从未对齐端截短、按距离归并和原行图消环。"""

from collections import Counter, defaultdict
from itertools import product
from random import Random

from verify_full_column_groups_and_cycle_openings import 资料, 段位, 行图, 最高, 余图

计 = Counter()


def 组选(料, S):
    格, 行, 蓝, 组, 位, _ = 料
    选 = {G: {} for G in 组}
    留 = set()
    费用 = 外露 = 0
    for t, l, r in 蓝:
        列组 = []
        x = l
        while x < r:
            G = 位[x, t]
            assert G[0] == x and G[1] <= r and 位[x, t-1] == G
            列组.append(G)
            x = G[1]
        活 = 0
        for 从左 in (True, False):
            外, 内, 墙 = (l-1, l, l) if 从左 else (r, r-1, r)
            if (外, t-1) not in 格 and (外, t) not in 格:
                continue
            活 += 1
            半径 = 0
            for y, 步 in ((t-1, -1), (t, 1)):
                while 位.get((内, y)) == 位[内, t] and (外, y) not in 格:
                    半径 += 1
                    y += 步
            外露 += 半径
            宽 = 0
            for k, G in enumerate((列组 if 从左 else 列组[::-1])[:S], 1):
                宽 += G[1]-G[0]
                项 = (k, 墙, 外, 半径, 宽)
                if t not in 选[G] or 项 < 选[G][t]:
                    选[G][t] = 项
        if len(列组) > 活*S:
            留.add((t, l, r))
        assert ((t, l, r) in 留) == any(t not in 选[G] for G in 列组)
    assert 外露 <= 2*sum((x+i, y) not in 格 for x, y in 格 for i in (-1, 1))
    新 = []
    for (l, r, a, b), 名单 in 选.items():
        端 = [a]+sorted(名单)+[b]
        新.extend((l, r, u, w) for u, w in zip(端, 端[1:]))
        费用 += sum(z[-1] for z in 名单.values())
    新位 = 段位(新)
    assert set(新位) == set(格)
    return 选, 留, 新, 新位, 费用


def 伸到(位, l, r, u, w, 墙):
    """只在原表中检查每列是否同时容纳整个行区间。"""
    for x in range(min(l, 墙), max(r, 墙)):
        G = 位[x, u]
        assert G[2] <= u < w <= G[3]


def 试树(位, G, 表):
    l, r, a, b = G
    距离 = {a: 0, b: 0, **{t: z[0] for t, z in 表.items()}}
    档 = defaultdict(set)

    def 递归(u, w, 其余):
        for t in (u, w):
            if t in 表:
                伸到(位, l, r, u, w, 表[t][1])
        计["归并树节点"] += 1
        if not 其余:
            return
        k = min(距离[t] for t in 其余)
        assert max(距离[u], 距离[w]) <= k
        并列 = [t for t in 其余 if 距离[t] == k]
        桶 = 档[k, len(并列).bit_length()]
        assert 桶.isdisjoint(range(u, w))
        桶.update(range(u, w))
        z = 并列[len(并列)//2]
        递归(u, z, [t for t in 其余 if t < z])
        递归(z, w, [t for t in 其余 if t > z])

    递归(a, b, sorted(表))


def 复算(料, S):
    格, 行, 蓝, 组, 位, _ = 料
    选, 留, 新, 新位, 费用 = 组选(料, S)
    for G in 组:
        试树(位, G, 选[G])
    for l, r, a, b in 新:
        G = 位[l, a]
        for t, v in ((a, b), (b, a)):
            if t in 选[G]:
                k, 墙, 外, 半径, 宽 = 选[G][t]
                邻 = [格.get((外, y)) for y in range(a, b)]
                if 邻[0] is None:
                    assert not any(邻) and abs(v-t) <= 半径
                    计["外露段读回"] += 1
                else:
                    assert len(set(邻)) == 1 and t in 邻[0][1:]
                    计["对岸原端读回"] += 1
                assert max(r, 墙)-min(l, 墙) == 宽
                计["跨多组读回"] += k > 1
            # 分别用两面紧邻组的角试作端线见证，允许邻组是单行段。
            y = a if t == a else b-1
            for x in (l-1, r):
                邻组 = 位.get((x, y))
                if 邻组 is None or t not in 选[邻组] or t in G[2:]:
                    continue
                墙 = 选[邻组][t][1]
                伸到(位, l, r, a, b, 墙)
                计["外借角整段延长"] += 1
    原行 = 行图(行, 留, 0)
    段图 = 余图(新位)
    映射 = defaultdict(set)
    for z in 格:
        i, a = 原行[行[z]]
        j, b = 段图[新位[z]]
        assert a == b
        映射[i].add(j)
    assert all(len(v) == 1 for v in 映射.values())
    assert len(映射) == len(set(段图.values()))
    长图 = 余图({z: D for z, D in 新位.items() if D[3]-D[2] > 1})
    assert all(k <= 段图[D][1] for D, (_, k) in 长图.items())
    计["行列分支核对"] += 1
    return 最高(原行), 费用


def 变孔(p, 宽, 高):
    q = len(p)
    水平 = [0]
    for w in 宽:
        水平.append(水平[-1]+w)
    竖直 = [高[0]]
    for h in 高[1:-1]:
        竖直.append(竖直[-1]+h)
    反 = {j: i for i, j in enumerate(p)}
    列 = []
    for j in range(2*q+1):
        if j % 2:
            i = 反[j//2]
            区 = [(0, 竖直[i]), (竖直[i+1], sum(高))]
        else:
            区 = [(0, sum(高))]
        for x in range(水平[j], 水平[j+1]):
            列.extend((x, a, b) for a, b in 区)
    return 资料(列), 水平, 竖直


def 主程序():
    模式 = ((), ((0, 6),), ((0, 2), (2, 6)), ((0, 3), (4, 6)), ((1, 5),), ((2, 6),))
    for 排列 in product(模式, repeat=4):
        料 = 资料([(x, a, b) for x, 组 in enumerate(排列) for a, b in 组])
        for S in (1, 2, 3):
            复算(料, S)
    随机 = Random(874)
    for _ in range(240):
        列 = []
        x = 0
        for j in range(随机.randint(3, 16)):
            d = 随机.randint(1, 6)
            a = 随机.randint(0, 3)
            while a < 16:
                b = a+随机.randint(2, 10)
                列.extend((y, a, b) for y in range(x, x+d))
                a = b+随机.randint(0, 2)
            x += d
        复算(资料(列), 随机.randint(1, 6))
    for q in range(2, 22):
        for 次 in range(6):
            p = list(range(q))
            if 次 < 5:
                随机.shuffle(p)
            else:
                p = p[::2]+p[1::2]
            宽 = [随机.randint(1, 5) for _ in range(2*q+1)]
            高 = [3]+[随机.randint(1, 5) for _ in range(q)]+[2]
            料, _, _ = 变孔(p, 宽, 高)
            for S in (1, 2, 4):
                秩, 费 = 复算(料, S)
                assert 秩 <= 1+sum(abs(v-u) > S for u, v in zip(p, p[1:]))
                assert 费 <= 8*S*S*sum(r-l for l, r, _, _ in 料[3])
                计["宽高独立的孔排"] += 1
    for 项, 数 in sorted(计.items()):
        print(f"{项}通过 {数:,} 项")


if __name__ == "__main__":
    主程序()
