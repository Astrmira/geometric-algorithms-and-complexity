"""以平面子图和整数路径权核对唯一有向路、层间割与带权反馈集。"""

from collections import Counter
from itertools import combinations
from random import Random

计数 = Counter()


def 分支(点集, 无向邻接):
    while 点集:
        新 = 点集 & -点集
        连通 = 新
        while 新:
            v = (新 & -新).bit_length() - 1
            新 &= 新 - 1
            加入 = 点集 & 无向邻接[v] & ~连通
            新 |= 加入
            连通 |= 加入
        yield 连通
        点集 &= ~连通


def 位序(集合):
    while 集合:
        yield (集合 & -集合).bit_length() - 1
        集合 &= 集合 - 1


def 关系(n, 边):
    """输入顶点按拓扑序编号。二路表包括重边，路径数截在二。"""
    后 = [1 << v for v in range(n)]
    双 = [0] * n
    邻 = [0] * n
    出 = [[] for _ in range(n)]
    for i, j in 边:
        assert i < j
        邻[i] |= 1 << j
        邻[j] |= 1 << i
        出[i].append(j)
    前 = [0] * n
    for i in reversed(range(n)):
        for j in 出[i]:
            双[i] |= 双[j] | (后[i] & 后[j])
            后[i] |= 后[j]
        for j in 位序(后[i]):
            前[j] |= 1 << i
    return 后, 前, 双, 邻


def 各层(分量, 后, 前):
    起 = (分量 & -分量).bit_length() - 1
    层 = 后[起] & 分量
    奇 = False
    while 层:
        yield 层, 奇
        分量 &= ~层
        达 = 前 if not 奇 else 后
        下一 = 0
        for i in 位序(层):
            下一 |= 达[i]
        层 = 下一 & 分量
        奇 = not 奇
    assert not 分量


def 外接标号(点, 后, 前, 邻, 逆):
    """反向后统一用汇点条件，直接搜索可覆盖当前余分支的至多两个点。"""
    if 逆:
        后, 前 = 前, 后
    号 = {}
    for 分量 in 分支(点, 邻):
        余 = 分量
        for 层, 奇 in 各层(分量, 后, 前):
            余 &= ~层
            if 奇:
                continue
            for i in 位序(层):
                号[i] = 2
            for 分 in 分支(余, 邻):
                终 = 0
                for i in 位序(分):
                    终 |= 邻[i] & 层
                if not 终:
                    continue
                源 = 0
                for a in 位序(终):
                    源 |= 前[a] & 分
                assert 源
                a, b = next(
                    (a, b) for a in 位序(终) for b in 位序(终)
                    if not (源 & ~(前[a] | 前[b]))
                )
                计数["用两前驱集覆盖的余分支"] += 1
                if not any(源 & ~前[x] == 0 for x in 位序(终)):
                    计数["必须用两点的余分支"] += 1
                for i in 位序(源):
                    assert i not in 号
                    号[i] = int(not (前[a] >> i & 1))
    assert len(号) == 点.bit_count()
    return {i: 2 - x for i, x in 号.items()} if 逆 else 号


def 唯一标号(点, 后, 前, 邻):
    号 = {}
    for 分量 in 分支(点, 邻):
        for 层, 奇 in 各层(分量, 后, 前):
            子号 = 外接标号(层, 后, 前, 邻, not 奇)
            号.update({v: x + (0 if 奇 else 3) for v, x in 子号.items()})
    return 号


def 负担(n, 边, 删):
    """分开核对无向森林性和有向最长路，不复用层间计数。"""
    根 = list(range(n))

    def 代表(x):
        while x != 根[x]:
            x = 根[x]
        return x

    高 = [0] * n
    for j in sorted(range(len(边)), key=边.__getitem__):
        a, b = 边[j]
        if j not in 删:
            x, y = 代表(a), 代表(b)
            assert x != y
            根[x] = y
        高[b] = max(高[b], 高[a] + int(j in 删))
    return max(高)


def 层割(n, 边):
    后, 前, 双, 邻 = 关系(n, 边)
    h = [0] * n
    for i in range(n):
        for j in 位序(后[i]):
            h[j] = max(h[j], h[i] + (双[i] >> j & 1))
    d = max(h)
    号 = {}
    for j in range(d + 1):
        点 = sum(1 << i for i, x in enumerate(h) if x == j)
        子号 = 唯一标号(点, 后, 前, 邻)
        号.update({i: 6*j + x for i, x in 子号.items()})
    assert all(号[x] <= 号[y] for x, y in 边)
    删 = {i for i, (x, y) in enumerate(边) if 号[x] != 号[y]}
    次数 = 负担(n, 边, 删)
    assert d <= 次数 <= 6*d + 5
    计数["层割"] += 1
    计数["初始唯一路图"] += int(d == 0)
    计数["最大连续两路数"] = max(计数["最大连续两路数"], d)
    return d, 次数


def 完全配对(点):
    if not 点:
        yield ()
        return
    for j in range(1, len(点)):
        for 余 in 完全配对(点[1:j] + 点[j+1:]):
            yield ((点[0], 点[j]),) + 余


def 六点表():
    """六点完全图去掉一组完全配对是八面体图，逐拓扑序枚举其所有子图。"""
    全 = list(combinations(range(6), 2))
    掩码 = set()
    for 对 in 完全配对(tuple(range(6))):
        总 = sum(1 << i for i, e in enumerate(全) if e not in 对)
        子 = 总
        while 子:
            掩码.add(子)
            子 = (子 - 1) & 总
    for 码 in sorted(掩码 | {0}):
        边 = [全[i] for i in 位序(码)]
        d, 次数 = 层割(6, 边)
        真值 = 暴力最少层(6, 边)
        assert d <= 真值 <= 次数
        计数["六点穷举"] += 1
        计数["确定最优严格大于两路数"] += int(真值 > d)


def 暴力最少层(n, 边):
    """枚举所有下闭集，逐次去掉一层森林。"""
    入 = [0] * n
    邻 = [0] * n
    for a, b in 边:
        入[b] |= 1 << a
        邻[a] |= 1 << b
        邻[b] |= 1 << a
    森林 = [True] * (1 << n)
    值 = {0: 0}
    for 码 in range(1, 1 << n):
        森林[码] = any((码 & 邻[i]).bit_count() <= 1 and 森林[码 ^ (1 << i)]
                      for i in 位序(码))
        if not any(入[i] & ~码 for i in 位序(码)):
            值[码] = 1 + min(v for 旧, v in 值.items()
                               if not (旧 & ~码) and 森林[码 ^ 旧])
    return 值[(1 << n) - 1] - 1


def 双岸表():
    """两终点间并列多条细分路，中部各向两边发出，再分别接到不同汇点。"""
    for k in range(1, 81):
        a, b = 3*k + 2, 3*k + 3
        边 = [(0, b+1), (0, b+2), (1, a), (1, b), (a, b+1), (b, b+2)]
        for i in range(k):
            x = 2 + 3*i
            边.extend([(x, x+1), (x, x+2), (x+1, a), (x+2, b)])
        旧 = 计数["必须用两点的余分支"]
        d, _ = 层割(b+3, 边)
        assert d == 0 and 计数["必须用两点的余分支"] == 旧 + k
        计数["双岸图"] += 1


def 网格表():
    随机 = Random(898)
    for n in (6, 10, 14):
        for t in range(80):
            序 = list(range(n*n))
            随机.shuffle(序)
            if t % 4 == 1:
                序 = [((i + j) % 2)*n*n + i*n + j for i in range(n) for j in range(n)]
                秩 = {x: i for i, x in enumerate(sorted(序))}
                序 = list(map(秩.get, 序))
            if t % 4 == 2:
                序 = list(range(n*n))
            边 = []
            for i in range(n):
                for j in range(n):
                    for a, b in ((i+1, j), (i, j+1), (i+1, j+1)):
                        if a < n and b < n and 随机.randrange(6) and (t % 4 != 1 or a == i or b == j):
                            对 = tuple(sorted((序[i*n+j], 序[a*n+b])))
                            边.append(对)
                            if t % 4 == 3 and 随机.randrange(4) == 0:
                                边.append(对)
            层割(n*n, 边)
            计数["含斜线或重边的格图样本"] += 1


def 费用表():
    随机 = Random(896)
    for 轮 in range(128):
        n = 5
        边 = [e for e in combinations(range(n), 2) if e != (0, 4) and 随机.randrange(6)]
        边.append(随机.choice(边))
        出 = [[] for _ in range(n)]
        for j, (a, b) in enumerate(边):
            出[a].append(j)
        路表 = []
        价 = [0] * len(边)
        for _ in range(16):
            i = 随机.randrange(n)
            路 = []
            while 出[i] and 随机.randrange(6):
                j = 随机.choice(出[i])
                路.append(j)
                i = 边[j][1]
            if 路:
                w = 随机.randrange(1, 15)
                路表.append((路, w))
                for j in 路:
                    价[j] += w
        W = sum(w for _, w in 路表)
        森林价 = 唯一价 = sum(价)
        for 掩码 in range(1 << len(边)):
            删 = set(位序(掩码))
            余 = [e for j, e in enumerate(边) if j not in 删]
            费 = sum(价[j] for j in 删)
            复算 = 0
            片权 = 0
            for 路, w in 路表:
                续 = False
                for j in 路:
                    if j in 删:
                        复算 += w
                        续 = False
                    else:
                        片权 += w * int(not 续)
                        续 = True
            assert 复算 == 费 and 片权 <= W + 费
            _, _, 双, 邻 = 关系(n, 余)
            if not any(双):
                唯一价 = min(唯一价, 费)
                if len(余) + sum(1 for _ in 分支((1 << n)-1, 邻)) == n:
                    森林价 = min(森林价, 费)
            计数["计费删边集"] += 1
        assert 唯一价 <= 森林价 <= 6*唯一价 + 5*W
        计数["有向唯一路比森林价低"] += int(唯一价 < 森林价)
        计数["整数权重图"] += 1


if __name__ == "__main__":
    六点表()
    双岸表()
    网格表()
    费用表()
    print("平面图路径和逐边费用核对通过")
    for 名称, 次数 in 计数.items():
        print(名称, 次数)
