"""用整数和有理数检查笔记 746 至 753 的有限步骤。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random

记录 = Counter()


def 内积(x, y):
    return sum(a*b for a, b in zip(x, y, strict=True))


def 加倍(x, y, c):
    return tuple(a+c*b for a, b in zip(x, y, strict=True))


def 单位(n, j):
    return tuple(F(i == j) for i in range(n))


def 行化简(行组, n):
    表 = [tuple(map(F, 行)) for 行 in 行组]
    列 = []
    因子 = F(1)
    for j in range(n):
        i = len(列)
        k = next((k for k in range(i, len(表)) if 表[k][j]), None)
        if k is None:
            continue
        if k != i:
            表[k], 表[i] = 表[i], 表[k]
            因子 *= -1
        主元 = 表[i][j]
        因子 *= 主元
        表[i] = tuple(a/主元 for a in 表[i])
        for k, 行 in enumerate(表):
            if k != i and 行[j]:
                表[k] = 加倍(行, 表[i], -行[j])
        列.append(j)
    return 表, 列, 因子


def 行列式(表):
    n = len(表)
    assert all(len(行) == n for 行 in 表)
    _, 列, 因子 = 行化简(表, n)
    return 因子 if len(列) == n else F(0)


def 零空间(表, n):
    阶梯, 列, _ = 行化简(表, n)
    for j in range(n):
        if j not in 列:
            v = list(单位(n, j))
            for i, k in enumerate(列):
                v[k] = -阶梯[i][j]
            assert not any(内积(行, v) for 行 in 表)
            yield tuple(v)


def 朝向(x, 三点):
    i, j, k = 三点
    r = [F(0)] * len(x)
    r[i], r[j], r[k] = x[j]-x[k], x[k]-x[i], x[i]-x[j]
    assert not sum(r) and not 内积(r, x)
    return tuple(r)


def 误差行(x, 三点):
    i, j, k = 三点
    assert x[i] < x[j] < x[k]
    return tuple(a/(x[k]-x[i]) for a in 朝向(x, 三点))


def 多项式检查():
    表 = list(product(range(-2, 3), repeat=3))
    for p, q in product(表, repeat=2):
        系数 = [0]*5
        for i, a in enumerate(p):
            for j, b in enumerate(q):
                if i+j:
                    系数[i+j-1] += (j-i)*a*b
        楔 = [p[i]*q[j]-p[j]*q[i] for i, j in combinations(range(3), 2)]
        assert any(系数) == any(楔)
        记录['二次多项式对'] += 1

    # 三个不同的方向恢复切平面上的对称二次型。
    for s in combinations(range(-5, 6), 3):
        表 = [(1, 2*t, t*t) for t in s]
        assert 行列式(表) == 2*(s[1]-s[0])*(s[2]-s[1])*(s[2]-s[0])
        记录['三方向插值'] += 1


def 指数检查():
    assert 2*F(11, 20) > 1 and 5*F(5, 8) > 3
    assert F(50, 32)**3 > 2 and F(50, 32) < 2
    assert 2**11 >= 1280
    for m in range(2, 42):
        for a, b in product(range(3*m+1), repeat=2):
            # 点行比例为二的负 a、负 b 次幂，规模为二的 m 次幂。
            左 = max(a, b, m+min(a, b))
            assert 5*左 >= 3*(a+b)
            if a+b == 5*m:
                assert 8*(3*m) < 5*(a+b)
            记录['线性项吸收'] += 1


def 格点检查():
    for 步长, 指数 in product((3, 5, 9), (0, 24, 72)):
        偏 = F(1, 2**指数) if 指数 else F(0)
        x = tuple(F(i % 3+步长*(i//3))+偏*(i*i+2*i) for i in range(9))
        y = tuple(F(i//3) for i in range(9))
        锚 = [单位(9, i) for i in (0, 1, 3)]
        原行 = [(0, 1, 2), (3, 4, 5), (6, 7, 8),
              (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]
        全部 = [误差行(x, p) for p in 原行]
        维数 = len(list(零空间(全部, 9)))
        记录[f'早期核维数为{维数}的表'] += 1
        assert 维数 == (2 if 偏 else 3)
        基 = max(combinations(全部, 6), key=lambda r: abs(行列式(list(r)+锚)))
        基 = list(基)
        # 用三个定标行补方，单独验证最大子式换行与同一基上的读出。
        方 = 基+锚
        体积 = 行列式(方)
        assert 体积
        for i, 行 in product(range(6), 全部):
            assert abs(行列式(方[:i]+[行]+方[i+1:])) <= abs(体积)
            记录['最大子式换行'] += 1
        解, 列, _ = 行化简([行+(F(0),) for 行 in 基] +
                            [行+(内积(行, y),) for 行 in 锚], 9)
        assert len(列) == 9
        z = tuple(行[-1] for 行 in 解)
        assert not any(内积(行, z) for 行 in 基)
        assert max(abs(a-b) for a, b in zip(y, z)) <= 200*偏
        标 = (0, 1, 3)
        起 = 方[:-1]
        分母 = 行列式(起+[误差行(x, 标)])
        整分母 = 行列式(起+[朝向(x, 标)])
        assert 分母 and 整分母
        for p in combinations(range(9), 3):
            行 = 误差行(x, p)
            直接 = 内积(行, z)/内积(误差行(x, 标), z)
            比值 = 行列式(起+[行])/分母
            清除 = 行列式(起+[朝向(x, p)])/整分母
            assert 比值 == 直接 == 清除*(x[3]-x[0])/(x[p[2]]-x[p[0]])
            记录['同基三点比'] += 1
            if 比值 != 清除:
                记录['漏乘横距比会出错'] += 1
        assert len(list(零空间(全部+[误差行(x, 标)], 9))) == 2


def 分解(形式, 锚, y):
    n = len(y)
    活动 = [行 for 行 in 形式 if not 内积(行, y)]
    余 = list(零空间(活动+锚, n))
    assert 余
    if len(余) == 1:
        记录['活动秩达标的射线'] += 1
        return [y]
    和 = tuple(sum(列) for 列 in zip(*形式, strict=True))
    v = next(零空间(活动+锚+[和], n))
    比 = [-内积(行, y)/内积(行, v) for 行 in 形式 if 内积(行, v)]
    a, b = max(s for s in 比 if s < 0), min(s for s in 比 if s > 0)
    左 = tuple(u*b/(b-a) for u in 加倍(y, v, a))
    右 = tuple(-u*a/(b-a) for u in 加倍(y, v, b))
    assert 加倍(左, 右, 1) == y
    return 分解(形式, 锚, 左)+分解(形式, 锚, 右)


def 射线检查():
    随机 = Random(753)
    for 次 in range(24):
        x = tuple(map(F, (0, 1, 2, 3, 3+(次 % 2), 6, 10)))
        y = (F(0), F(0))+tuple(F(随机.randrange(-30, 31)) for _ in range(5))
        锚 = [单位(7, 0), 单位(7, 1)]
        形式 = []
        for p in combinations(range(7), 3):
            行 = 朝向(x, p)
            形式.append(行 if 内积(行, y) >= 0 else tuple(-a for a in 行))
        部分 = 分解(形式, 锚, y)
        # 按线性相关消去冗余射线，保持非负组合及原向量。
        while len(部分) > len(x)-2:
            关系 = next(零空间(list(zip(*部分, strict=True)), len(部分)))
            顶 = max(关系)
            assert 顶 > 0 > min(关系)
            部分 = [tuple(a*(1-c/顶) for a in v)
                  for v, c in zip(部分, 关系, strict=True) if c != 顶]
        assert tuple(map(sum, zip(*部分, strict=True))) == y
        for 行 in 形式:
            总 = 内积(行, y)
            值 = [内积(行, v) for v in 部分]
            assert all(0 <= u <= 总 for u in 值)
            记录['弱朝向与无抵消'] += 1
            if 总 > 0:
                assert 5*max(值) >= 总
                记录['正标定分量'] += 1


if __name__ == '__main__':
    多项式检查()
    指数检查()
    格点检查()
    射线检查()
    for 名称, 数量 in sorted(记录.items()):
        print(f'{名称}通过 {数量} 项')
