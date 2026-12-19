"""独立复核列片的两向扫描、上下端读取、带权分档、归并顺序和有理高度。"""

from collections import Counter
from fractions import Fraction as 分数
from functools import lru_cache
from itertools import product
from random import Random

计 = Counter()


def 中位树(权重, 处理):
    """按有序中位项二分，逐一验证包含深度。"""
    次 = Counter()

    def 步(l, r):
        重 = sum(权重[l:r])
        for j in range(l, r):
            次[j, 重.bit_length()] += 1
        if l+1 == r:
            return 处理(l, r, 重, ())
        中 = 重//2
        for m in range(l, r):
            中 -= 权重[m]
            if 中 < 0:
                break
        assert 2*sum(权重[l:m]) <= 重 and 2*sum(权重[m+1:r]) <= 重
        a = 步(l, m) if l < m else None
        b = 步(m, m+1)
        c = 步(m+1, r) if m+1 < r else None
        if a is not None:
            b = 处理(l, m+1, sum(权重[l:m+1]), (a, b))
        if c is not None:
            b = 处理(l, r, 重, (b, c))
        return b

    结果 = 步(0, len(权重))
    assert max(次.values()) <= 3
    return 结果


def 蓝线(x, j):
    """斜率随行号改变，保持严格次序。"""
    return 100*j + x*((j*j+2*j) % 7)


@lru_cache(maxsize=40000)
def 真高(x, j):
    return -sum((1+t % 3)*(蓝线(x, j)-蓝线(x, t)) for t in range(-10, j))


def 验高(旧, 新, 串, 下, 上):
    """逐列裁剪新图的两张仿射片，比较全部极点，不要求共面对角线。"""
    def 角(图):
        列, a, b = 图
        l, r = min(列), max(列)+1
        assert -10 <= a < b <= 10 and 0 <= l < r <= 10
        return [(x, 蓝线(x, j), 真高(x, j)) for x, j in ((l,a),(r,a),(r,b),(l,b))]

    def 面(a, b, c):
        x, y, z = a
        u, v, w = (b[i]-a[i] for i in range(3))
        m, n, k = (c[i]-a[i] for i in range(3))
        甲 = 分数(w*n-v*k, u*n-v*m)
        乙 = 分数(u*k-w*m, u*n-v*m)
        return lambda p, q: 甲*(p-x)+乙*(q-y)+z

    def 上壳(图):
        组 = 角(图)
        壳 = []
        for i in range(4):
            余 = 组[:i]+组[i+1:]
            候 = 面(*余)
            x, y, z = 组[i]
            if 候(x, y) >= z:
                壳.append((候, [(a, b) for a, b, _ in 余]))
        assert len(壳) in (2, 4)
        return 壳

    def 截(片, 差):
        出 = []
        for p, q in zip(片, 片[1:]+片[:1]):
            a, b = 差(*p), 差(*q)
            if a >= 0:
                出.append(p)
            if a*b < 0:
                t = 分数(a, a-b)
                出.append(tuple(x+t*(y-x) for x, y in zip(p, q)))
        return 出

    l, r = min(串), max(串)+1
    老 = 上壳(旧)
    for 函数, 片 in 上壳(新):
        for 差 in (lambda x, y: x-l, lambda x, y: r-x,
                  lambda x, y: y-蓝线(x, 下), lambda x, y: 蓝线(x, 上)-y):
            片 = 截(片, 差)
        for x, y in 片:
            assert min(f(x, y) for f, _ in 老) >= 函数(x, y)
            计["精确极点比较"] += 1


def 列片(表, 优先, 精确=False):
    """整批生成初始图，通过消耗旧图、生成新图核对每一次交接。"""
    n = len(表)
    全列 = tuple(range(n))
    底, 顶 = zip(*表)
    在场, 新行, 已停 = set(), {}, set()
    重量 = Counter()

    def 图(串, a, b):
        if a == b or not 串:
            return None
        assert a < b and max(串)-min(串)+1 == len(set(串)) == len(串)
        assert all(底[d] <= a < b <= 顶[d] for d in 串)
        return tuple(sorted(串)), a, b

    def 替换(旧, 新):
        旧 = [p for p in 旧 if p]
        新 = [p for p in 新 if p]

        def 份(组):
            量 = Counter((d, j) for 列, a, b in 组 for d in 列
                        for j in range(max(0, a), b))
            assert all(z == 1 for z in 量.values())
            return 量

        assert 份(旧) == 份(新)
        for p in 旧:
            在场.remove(p)
            a, b = p[1:]
            覆盖 = Counter()
            for q in 新:
                交列 = set(p[0]).intersection(q[0])
                下, 上 = max(0, a, q[1]), min(b, q[2])
                if 交列 and 下 < 上:
                    for d in 交列:
                        覆盖[d] += 上-下
                    if 精确:
                        验高(p, q, 交列, 下, 上)
            assert +覆盖 == Counter({d: b-max(a, 0) for d in p[0] if b > 0})
        for q in 新:
            assert q not in 在场
            在场.add(q)
        计["图替换"] += 1

    def 选(串):
        return min(串, key=lambda d: (-底[d], 优先[d]))

    def 建(串, v):
        if not 串:
            return None
        u = min(串, key=lambda d: (顶[d], 优先[d]))
        m = 串.index(u)
        w = 顶[u]
        assert w >= v
        p = 图(串, v, w)
        if p:
            assert p not in 在场
            在场.add(p)
            for d in 串:
                for y in range(v, w):
                    assert (d, y) not in 新行
                    新行[d, y] = 串
        else:
            计["空增量"] += 1
        return (串, u, v, w, p, 建(串[:m], w), 建(串[m+1:], w))

    根 = 建(全列, 0)
    for y in range(max(顶)):
        for d in 全列:
            if 顶[d] <= y:
                continue
            a, b = d, d
            while a > 0 and 顶[a-1] > y:
                a -= 1
            while b+1 < n and 顶[b+1] > y:
                b += 1
            assert 新行[d, y] == tuple(range(a, b+1))

    def 路(首):
        串, u, v, w, p, 左, 右 = 首
        c = 选(串)
        步 = []
        while True:
            步.append((串, u, v, w, p, 左, 右))
            if u == c:
                break
            串, u, v, w, p, 左, 右 = 左 if c < u else 右
        return c, 步, len(步)+顶[c]-首[2]

    def 链(首, 入口):
        c, 步, h = 路(首)
        重量["链"] += h
        s, d0 = 底[c], 首[2]
        assert c not in 已停 and h == sum(1+w-v for _, _, v, w, *_ in 步)
        if 入口:
            assert 入口[0] == 首[0] and s <= 入口[1] < 0 and 入口[2] == d0
        else:
            assert d0 == 0
        初 = 图(首[0], s, d0)
        替换([入口], [初])
        侧 = (-1, 0, 1)

        def 宽(串, 方向):
            return tuple(sorted((d for d in 串 if (d>c)-(d<c) == 方向),
                                reverse=方向 == 1))

        入 = [图(宽(首[0], i), s, d0) for i in 侧]
        替换([初], 入)
        for 串, u, v, w, p, 左, 右 in 步:
            assert u not in 已停
            已停.add(u)
            替换([p], [图(宽(串, i), v, w) for i in 侧])
        方向表 = [(u>c)-(u<c) for _, u, *_ in 步[:-1]]
        if any(a != b for a, b in zip(方向表, 方向表[1:])):
            计["两侧交替链"] += 1
        if 步[-1][5] and 步[-1][6]:
            计["末列双孩子"] += 1

        for 方向, 前缀 in zip(侧, 入):
            组 = []
            a = 0
            while a < len(步):
                Y = 宽(步[a][0], 方向)
                if not Y:
                    break
                z = a
                while z+1 < len(步) and 宽(步[z+1][0], 方向) == Y:
                    z += 1
                _, u, _, w, _, 左, 右 = 步[z]
                assert u in Y or (u == c and abs(Y[-1]-c) == 1)
                组成 = 步[a:z+1]

                def 并(l, r, 重, 子树):
                    子 = tuple(t[0] for t in 子树)
                    v, t = 组成[l][2], 组成[r-1][3]
                    assert t-v <= 重
                    X = 组成[r-1][0]
                    assert set(Y) <= set(X) and c in X
                    if 组成[r-1][1] not in Y and 方向 != 0:
                        计["借整宽图"] += 1
                    p = 图(Y, v, t)
                    if 子:
                        替换(子, [p])
                    return (p,)

                F = 中位树([1+b[3]-b[2] for b in 组成], 并)[0]
                if 方向 == 0:
                    assert a == 0 and z == len(步)-1
                    替换([前缀, F], [图((c,), s, 顶[c])])
                    break
                O = 左 if 方向 < 0 else 右
                子列 = O[0] if O else ()
                停列 = () if u == c else (u,)
                P = tuple(sorted(子列+停列, reverse=方向 > 0))
                assert P and Y[:len(P)] == P
                assert Y[len(P):] == (宽(步[z+1][0], 方向) if z+1 < len(步) else ())
                子权 = 路(O)[2] if O else 0
                权 = 1+w-步[a][2]+子权
                组.append((Y, P, F, 步[a][2], w, O, 停列, 权))
                重量["臂"] += 权
                a = z+1
            if not 组:
                continue

            def 下端(列):
                return max(底[d] for d in 列)

            def 接图(l, r):
                D = sum((g[1] for g in 组[l:r]), ())
                return 图(D, 下端(D), 组[l][3])

            def 输出(i):
                return 图(组[i][1], 下端(组[i][1]), 组[i][4])

            Y, P, F, v, w = 组[0][:5]
            T = 图(Y, s, w)
            assert v == d0 and 顶[c]-w <= h
            替换([前缀, F], [T])
            替换([T], [图(P, s, w), 图(Y[len(P):], s, w)])
            替换([图(P, s, w)], [输出(0)])
            if len(组) > 1:
                替换([图(Y[len(P):], s, w)], [接图(1, len(组))])

                def 结点(l, r, 重, 孩):
                    return l+1, r+1, 重, 孩

                def 递归(树):
                    l, r, 重, 孩 = 树
                    B = 接图(l, r)
                    v, w = 组[l][3], 组[r-1][4]
                    D = sum((g[1] for g in 组[l:r]), ())
                    余 = 组[r][0] if r < len(组) else ()
                    assert 组[l][0] == D+余
                    assert abs(组[l-1][6][0]-D[0]) == 1 and 组[l-1][4] == v
                    j = next(a for a in range(l, r) if 下端(组[a][1]) == B[1])
                    S = 组[j][6]
                    if S and 底[S[0]] == B[1]:
                        d = S[0]
                    else:
                        d = 选(组[j][5][0])
                        计["借子首链"] += 1
                    assert 底[d] == B[1] and 0 <= 顶[d]-v <= 重
                    if 余:
                        assert abs(余[0]-组[r-1][6][0]) == 1 and abs(余[-1]-c) == 1
                    交出 = 图(余, v, w)
                    if not 孩:
                        旧 = 图(D, v, w)
                        替换([组[l][2]], [旧, 交出])
                        替换([旧, B], [输出(l)])
                    else:
                        左树, 右树 = 孩
                        m = 左树[1]
                        assert l < m < r and m == 右树[0]
                        左列 = sum((g[1] for g in 组[l:m]), ())
                        右列 = sum((g[1] for g in 组[m:r]), ())
                        左入, 右入 = 图(左列, B[1], v), 图(右列, B[1], v)
                        替换([B], [左入, 右入])
                        替换([左入], [接图(l, m)])
                        左出 = 递归(左树)
                        补, 存 = 图(右列, v, 组[m][3]), 图(余, v, 组[m][3])
                        替换([左出], [补, 存])
                        替换([右入, 补], [接图(m, r)])
                        右出 = 递归(右树)
                        替换([存, 右出], [交出])
                        计["臂内双孩子"] += 1
                    return 交出

                最后交出 = 递归(中位树([g[7] for g in 组[1:]], 结点))
                assert 最后交出 is None

            for j, (Y, P, F, v, w, O, 停列, 权) in enumerate(组):
                e = 下端(P)
                子图 = 图(O[0], e, w) if O else None
                停图 = 图(停列, e, w)
                替换([输出(j)], [子图, 停图])
                if 停列:
                    d = 停列[0]
                    替换([停图], [图(停列, 底[d], 顶[d])])
                if O:
                    链(O, 子图)

    链(根, None)
    assert 在场 == {((d,), 底[d], 顶[d]) for d in 全列}
    assert 已停 == set(全列)
    assert 重量["链"] <= n+len(新行) and 重量["臂"] <= 3*重量["链"]
    计["列片"] += 1


def 扫描():
    """枚举整数仿射面，对每个方向逐标签核对两种失败及蓝线例外的包含关系。"""
    for h in (2, 4, 6, 8):
        for a, b, t in product(range(-500, 501, 100), range(-40, 1, 2),
                               range(-22000, -4999, 500)):
            def 差(x, j):
                return 2*(a*x+b*蓝线(x, j)+t-真高(x, j))+1

            原 = {x: [差(x, j) > 0 for j in range(h+1)] for x in range(-1, 7)}
            for 向 in (1, -1):
                正 = {x: 原[x][::向] for x in 原}
                for 甲, 乙 in ((-1, 5), (4, -1), (1, 3), (5, 2)):
                    A, B = 正[甲], 正[乙]
                    for i in range(h):
                        前 = any(A[j] and not A[j+1] for j in range(i, h))
                        后 = any(B[j+1] and not B[j] for j in range(i, h))
                        蓝 = any(正[-1][j] != 正[6][j] for j in range(i, h+1))
                        if 前 and not 后:
                            负端 = all(not 正[x][h] for x in (乙, 乙+1))
                            全正 = any(正[乙][j] and 正[乙+1][j] for j in range(i, h))
                            assert 蓝 or (负端 and 全正)
                            计["正扫独有失败"] += 1
                        if 正[0][i] or 正[6][i]:
                            continue
                        if not any(正[0][j] and 正[6][j] for j in range(i+1, h+1)):
                            continue
                        assert 后 or 蓝
                        assert not 前 or 正[甲][i] != 正[0][i]
                        计["同号穿出"] += 1
                        if 前:
                            计["借排前缀例外"] += 1


def 截短():
    """在每条红接触上独立重算两端截短后的所有共同单位，另查可变半径。"""
    for a, b, l, r, k in product(range(-5, 1), range(1, 8), range(-6, 3),
                                  range(1, 9), range(6)):
        if min(b-a, r-l) < 2 or max(a, l) >= min(b, r):
            continue
        旧 = set(range(a, b)) & set(range(l, r))
        新左 = set(range(a+k, b-k))
        新右 = set(range(l+k, r-k))
        新 = 新左 & 新右 if min(len(新左), len(新右)) >= 2 else set()
        留 = b-a >= 2*k+2 and r-l >= 2*k+2 and len(旧) >= 2*k+1
        assert bool(新) == 留
        if 留:
            assert 新 == set(range(min(旧)+k, max(旧)+1-k))
        计["弱接触截短"] += 1
    for h in range(2, 14):
        for 选择 in product((0, 1), repeat=h-1):
            线 = [0] + [j for j in range(1, h) if 选择[j-1]] + [h]
            半径 = max(min(j, h-j) for j in 线)
            assert len(线)-1 <= 2*半径+1
            assert sum(t-s for s, t in zip(线, 线[1:])) == h
            计["任意补线"] += 1


def 主程序():
    随机 = Random(821)
    for n in range(1, 6):
        for 表 in product(((-3, 1), (-2, 3), (-1, 2), (-1, 1), (-3, 3)), repeat=n):
            列片(表, tuple(range(n)), n <= 3)
    for _ in range(600):
        n = 随机.randint(2, 50)
        表 = tuple((-随机.randint(1, 20), 随机.randint(1, 20)) for _ in range(n))
        列片(表, 随机.sample(range(n), n))
    for n in range(4, 11):
        for _ in range(7):
            表 = tuple((-随机.randint(1, 9), 随机.randint(1, 9)) for _ in range(n))
            列片(表, 随机.sample(range(n), n), True)
    扫描()
    截短()
    for k in ("空增量", "精确极点比较", "两侧交替链", "末列双孩子", "借整宽图",
              "借子首链", "臂内双孩子", "正扫独有失败", "同号穿出", "借排前缀例外"):
        assert 计[k] > 0, k
    for 名, 次数 in 计.items():
        print(f"{名}通过 {次数:,} 项")


if __name__ == "__main__":
    主程序()
