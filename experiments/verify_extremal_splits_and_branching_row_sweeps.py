"""按列区间和有理数复核极值分裂、墙内回弦、树分片及继承链交接。"""

from collections import Counter, defaultdict
from fractions import Fraction as 分数
from itertools import product
from random import Random

计 = Counter()


def 公共(区间, 列):
    return max(区间[d][0] for d in 列), min(区间[d][1] for d in 列)


def 极值树(区间, 列):
    """检查每条子边的端线证据，并按计数段核算每档深度。"""
    次 = Counter()

    def 步(段):
        s, t = 公共(区间, 段)
        assert s < t
        i = next(d for d in 段 if 区间[d][0] == s)
        j = next(d for d in reversed(段) if 区间[d][1] == t)
        中 = len(段) // 2
        头, 尾 = 段[:中], 段[中:]
        u = None
        if len(段) == 1:
            计段 = 段
            孩子 = ()
        elif (i in 头) != (j in 头):
            计段 = 段
            孩子 = 头, 尾
            计["对分"] += 1
        else:
            p, q = sorted((段.index(i), 段.index(j)))
            位 = q if i in 头 else p
            计段 = 段[:位+1] if i in 头 else 段[位:]
            u = 段[位]
            孩子 = 段[:位], (u,), 段[位+1:]
            计["取走极值"] += 1
            assert len(计段) <= (len(段)+1)//2
        assert i in 计段 and j in 计段
        for d in 计段:
            次[d, len(计段).bit_length()] += 1
        for 子 in 孩子:
            if not 子:
                continue
            a, b = 公共(区间, 子)
            assert a <= s < t <= b
            if a < s and b > t:
                assert u is not None and u not in 子
                assert min(abs(段.index(u)-段.index(d)) for d in 子) == 1
                assert 区间[u][0] == s or 区间[u][1] == t
                计["两端都变"] += 1
            步(子)

    步(列)
    assert max(次.values()) <= 4
    计["极值树"] += 1


def 内缝():
    """在抛物线屋面的弦上构造两片凹图，检验退到弦再升回内缝。"""
    def 根(a, b, 差):
        return a + 分数(差(a), 差(a)-差(b))*(b-a)

    for 支 in ((0, 1, 2, 4, 8, 12), (0, 3, 6, 10, 12, 13)):
        s, w = 支[0], 支[-1]
        for v in 支[1:-1]:
            def 真(x):
                return -x*x

            def 弦(a, b, x):
                return a*b - (a+b)*x

            def 图(a, b, x):
                return 弦(a, b, x) + 分数(1, 2)*min(x-a, b-x)

            for 斜, 差值 in product(range(-24, 6), range(1, 48, 2)):
                def 面(x):
                    return 真(v)-分数(差值, 2)+斜*(x-v)

                if 面(w) <= 真(w):
                    continue
                c = 根(v, w, lambda x: 面(x)-弦(v, w, x))
                assert 面(c) == 弦(v, w, c) < 图(v, w, c)
                if 面(s) > 真(s):
                    a, b = s, v
                    计["退至前弦"] += 1
                else:
                    a, b = s, w
                    计["退至长弦"] += 1
                p = 根(a, b, lambda x: 面(x)-弦(a, b, x))
                assert p < c and 面(p) == 弦(a, b, p)
                for x in (c, p, (c+p)/2):
                    assert 弦(s, w, x) <= 面(x) <= 真(x)
                for l, r in ((v, w), (a, b)):
                    m = 分数(l+r, 2)
                    def 差(x):
                        return 面(x)-图(l, r, x)
                    assert 差(l)*差(r) < 0
                    y = m if 差(m) == 0 else (
                        根(l, m, 差) if 差(l)*差(m) < 0 else 根(m, r, 差))
                    assert l < y < r and 面(y) == 图(l, r, y)
                    assert 弦(s, w, y) <= 面(y) <= 真(y)
                    计["升至内缝"] += 1


def 生成树(随机, n):
    """每道接触用两个整列的交集。同一侧不同接触的单位不得重叠。"""
    表 = [(0, 随机.randint(4, 22))]
    邻 = defaultdict(dict)

    def 接(d, 朝, 区):
        a, b = 表[d]
        l, r = max(a, 区[0]), min(b, 区[1])
        if l >= r or any(y in 邻[d, 朝] for y in range(l, r)):
            return False
        e = len(表)
        表.append(区)
        for y in range(l, r):
            邻[d, 朝][y] = e
            邻[e, -朝][y] = d
        return True

    for _ in range(30*n):
        if len(表) >= n:
            break
        d = 随机.randrange(len(表))
        朝 = 随机.choice((-1, 1))
        a, b = 表[d]
        y = 随机.randrange(a, b)
        if 随机.randrange(4):
            l, r = 随机.randint(a-4, y), 随机.randint(y+1, b+4)
        else:
            l, r = a, b
        if r-l >= 2:
            接(d, 朝, (l, r))
    return 表, 邻


def 二分(块, l, r):
    """按连续块宽度取中位，至多增加一级。"""
    中 = sum(len(p) for p in 块[l:r])//2
    for j in range(l, r):
        中 -= len(块[j])
        if 中 < 0:
            return j if l < j else j+1
    raise AssertionError("缺少中位块")


def 核验行片(表, 邻, 前列, 首, 朝, 已取, 分类, 序, 切口=None, 终止表=None):
    # 切口按每个行单位记录原来对岸的列，保留的接触仍在邻表中。
    if 切口 is None:
        切口 = {}
    基 = 公共(表, (前列, 首))
    assert 基[0] < 基[1]
    列块, 区, 项, 方向, 带 = [], [], [], [], {}
    在场 = set()
    终态 = set()

    def 向外(d, y):
        return 邻[d, 朝].get(y)

    def 加入(列, a, b):
        if a < b:
            名 = (列, a, b)
            assert 名 not in 在场
            在场.add(名)

    def 取走(列, a, b):
        if a < b:
            assert (列, a, b) in 在场
            在场.remove((列, a, b))

    def 建(d, a, b, 旧列, 继):
        块 = ()
        while True:
            assert d not in 已取
            已取.add(d)
            带[d] = (a, b)
            块 = (d,)+块
            for y in range(a, b):
                assert (d, y) not in 分类
                分类[d, y] = (序, "行", 0)
            e = 向外(d, a)
            if e is None or any(向外(d, y) != e for y in range(a+1, b)):
                break
            d = e
        编 = len(列块)
        列块.append(块)
        区.append((a, b))
        项.append([])
        方向.append(继)
        列 = 块+旧列
        y = a
        while y < b:
            e = 向外(d, y)
            z = y+1
            子 = None
            if e is not None:
                while z < b and 向外(d, z) == e:
                    z += 1
                assert (y, z) != (a, b)
                assert (y, z) == (max(a, 表[e][0]), min(b, 表[e][1]))
                子 = 建(e, y, z, 列, 1 if y == a else (-1 if z == b else 0))
            else:
                对岸 = 切口.get((d, 朝, y))
                if 对岸 is not None:
                    while z < b and 切口.get((d, 朝, z)) == 对岸:
                        z += 1
                    assert (y, z) == (max(a, 表[对岸][0]), min(b, 表[对岸][1]))
                    for 端点 in (y, z):
                        assert any(端点 in 表[u] for u in 列+(前列, 对岸))
                    if 终止表 is not None:
                        终止表.append((列, y, z, 朝, 对岸))
                    计["终止带"] += 1
                    if z-y > 1:
                        计["多行终止带"] += 1
                加入(列, y, z)
            项[编].append((子, y, z))
            y = z
        assert len(项[编]) >= 2 or 项[编][0][0] is None
        return 编

    建(首, *基, (), 0)
    for d, (a, b) in 带.items():
        for y in range(*表[d]):
            if a <= y < b:
                continue
            f = a if y < a else b
            分类[d, y] = (序, "列", f)
            内, 外 = (a, a-1) if y < a else (b-1, b)
            向内 = 邻[d, -朝].get(内)
            assert 向内 is not None
            if 向内 != 邻[d, -朝].get(外):
                assert f in 表[向内]
            for 侧 in (-1, 1):
                e = 邻[d, 侧].get(内)
                if e is not None and e == 邻[d, 侧].get(外):
                    assert e in 带 and f in 带[e]
                if e is not None and e in 带 and y in 邻[d, 侧]:
                    if 邻[d, 侧][y] == e:
                        assert f in 带[e] and not 带[e][0] <= y < 带[e][1]

    def 落(块, a, b):
        极值树(表, 块)
        for d in 块:
            assert 带[d] == (a, b)
            assert d not in 终态
            终态.add(d)

    def 并项(项表, 列):
        if not 项表:
            return
        for 子, a, b in 项表:
            if 子 is not None:
                单位(子, 列)
            取走(列, a, b)
        加入(列, 项表[0][1], 项表[-1][2])

    def 单位(k, 余):
        朝向 = 方向[k]
        if 朝向 == 0:
            列 = 列块[k]+余
            并项(项[k], 列)
            a, b = 区[k]
            取走(列, a, b)
            落(列块[k], a, b)
            if 余:
                加入(余, a, b)
            计["独立节点"] += 1
            return

        链 = []
        列 = 余
        i = k
        while i is not None:
            列 = 列块[i]+列
            链.append(i)
            if 朝向 == 1:
                先, 列表 = 项[i][0], 项[i][1:]
            else:
                先, 列表 = 项[i][-1], 项[i][:-1]
            并项(列表, 列)
            i = 先[0]
            if i is not None:
                assert 方向[i] == 朝向
        链.reverse()
        块 = [列块[i] for i in 链]
        n = len(链)
        X = [sum(块[j:], ())+余 for j in range(n+1)]

        def 端(a, b):
            return (a, b) if 朝向 == 1 else (-b, -a)

        def 读(列, a, b):
            取走(列, *端(a, b))

        def 写(列, a, b):
            加入(列, *端(a, b))

        s = 端(*区[链[0]])[0]
        d0 = 端(*先[1:])[1]
        t = [d0]+[端(*区[i])[1] for i in 链]
        if d0 > s+1:
            计["占满首项" if d0 == t[1] else "部分首项"] += 1
        assert t[0] <= t[1] and all(t[j] < t[j+1] for j in range(1, n))
        for j, p in enumerate(块):
            assert 端(*表[p[-1]])[1] == t[j+1]
            assert all(端(*表[d])[0] <= s for d in p)
        assert 端(*表[余[-1]])[0] <= s
        assert any(端(*表[d])[0] == s for d in 余+(前列,))

        def 带下(l, r):
            return max(端(*表[d])[0] for p in 块[l:r] for d in p)

        def 归并(l, r, 先取中位=False):
            D = sum(块[l:r], ())
            e = 带下(l, r)
            读(D, e, t[l])
            if r-l == 1:
                读(X[l], t[l], t[r])
                assert 端(*公共(表, D)) == (e, t[r])
                落(D, *端(s, t[r]))
                写(X[r], t[l], t[r])
                计["链叶"] += 1
                return
            m = l+1 if 先取中位 else 二分(块, l, r)
            左为中位 = sum(map(len, 块[l:m])) > sum(map(len, 块[l:r]))//2
            assert l < m < r
            assert e >= 带下(l, m) and e >= 带下(m, r)
            写(sum(块[l:m], ()), 带下(l, m), t[l])
            归并(l, m)
            读(X[m], t[l], t[m])
            写(sum(块[m:r], ()), 带下(m, r), t[m])
            归并(m, r, not 先取中位 and not 左为中位)
            读(X[r], t[m], t[r])
            写(X[r], t[l], t[r])
            计["链合并"] += 1

        读(X[0], s, t[0])
        写(sum(块, ()), 带下(0, n), t[0])
        归并(0, n)
        读(余, t[0], t[n])
        写(余, s, t[n])
        计["下端链" if 朝向 == 1 else "上端链"] += 1
        if n >= 4:
            计["至少四项的链"] += 1

    单位(0, ())
    assert not 在场 and 终态 == set(带)
    计["行片"] += 1


def 核验树(表, 邻):
    已取, 分类 = {0}, {(0, y): (0, "根", 0) for y in range(*表[0])}
    for d in range(len(表)):
        assert d in 已取
        for 朝 in (-1, 1):
            for e in sorted(set(邻[d, 朝].values())):
                if e not in 已取:
                    核验行片(表, 邻, d, e, 朝, 已取, 分类, 计["行片"]+1)
    assert len(已取) == len(表)
    for d, (a, b) in enumerate(表):
        for y in range(a, b):
            if y in 邻[d, -1]:
                continue
            色 = []
            z = d
            while z is not None:
                号 = 分类[z, y]
                if not 色 or 色[-1] != 号:
                    色.append(号)
                z = 邻[z, 1].get(y)
            assert len(色) <= 3
            assert sum(类 != "行" for _, 类, _ in 色) <= 1
            计["极大行"] += 1
            if len(色) == 3:
                计["三段极大行"] += 1
    计["接触树"] += 1


def 主程序():
    for n in range(1, 7):
        for 表 in product(((-2, 2), (-1, 3), (-3, 1), (0, 2), (0, 3)), repeat=n):
            极值树(表, tuple(range(n)))
    内缝()
    随机 = Random(810)
    for _ in range(1000):
        核验树(*生成树(随机, 随机.randint(4, 63)))
    for 类 in ("两端都变", "退至前弦", "退至长弦", "上端链", "下端链", "至少四项的链", "三段极大行"):
        assert 计[类] > 0
    for 键, 值 in 计.items():
        print(f"{键}通过 {值:,} 项")


if __name__ == "__main__":
    主程序()
