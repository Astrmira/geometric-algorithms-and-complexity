"""用有理数独立裁剪两底墙，核对完整弦、穿越权和两方向的空间截线。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations
from random import Random

计数 = Counter()
随机 = Random(916)


def 真片(j, y):
    return j * (j + 1) - (2 * j + 1) * y


def 真高(y):
    return 真片(y // 1, y)


def 弦(a, b):
    k = (真高(b) - 真高(a)) / (b - a)
    return k, 真高(a) - k * a


def 高(l, y):
    return l[0] * y + l[1]


def 裁剪(l, h, 底, 左, 右):
    """限于开墙并保留非空截段的闭包。零长截段另行排除。"""
    a, b = max(F(0), 左), min(F(h), 右)
    线 = [(-(2 * j + 1), j * (j + 1)) for j in range(h)]
    差 = [(k - l[0], d - l[1]) for k, d in 线]
    差.extend((l[0] - k, l[1] - d) for k, d in 底)
    for k, d in 差:
        if k > 0:
            a = max(a, -d / k)
        elif k < 0:
            b = min(b, -d / k)
        elif d <= 0:
            return None
    return (a, b) if a < b else None


def 墙内(l, y, h, 底):
    return 0 < y < h and max(高(t, y) for t in 底) < 高(l, y) < 真高(y)


def 横穿(a, b):
    if a[0] == b[0]:
        return None
    return (b[1] - a[1]) / (a[0] - b[0])


def 平墙(h, 两列):
    底 = [弦(F(a), F(b)) for a, b in 两列]
    a, b = 两列[0]
    c, d = 两列[1]
    assert max(a, c) == 0 and min(b, d) == h
    if (a, b) == (0, h):
        for y in [F(0), F(h)]:
            assert 高(底[0], y) >= 高(底[1], y)
    m = F(h, 2)
    if max(高(l, m) for l in 底) < 高(弦(F(0), F(h)), m):
        计数["低于公共端点弦的墙"] += 1
    原弦 = {}
    for u, v in combinations(range(1, 3 * h), 2):
        x, y = F(u, 3), F(v, 3)
        if 真高((x + y) / 2) == (真高(x) + 真高(y)) / 2:
            continue
        l = 弦(x, y)
        assert 裁剪(l, h, 底, F(-2), F(h + 2)) == (x, y)
        原弦[l] = (x, y, F(1 + (u + v) % 4, 3))
    计数["完整弦"] += len(原弦)
    端 = sorted({z for x, y, _ in 原弦.values() for z in (x, y)})
    探点 = 端 + [(x + y) / 2 for x, y in zip(端, 端[1:])]
    最大 = F(0)
    for z in 探点:
        j = int(z)
        点集 = {l for l, (x, y, _) in 原弦.items() if x <= z <= y}
        点重 = sum(原弦[l][2] for l in 点集)
        最大 = max(最大, 点重)
        for l in 点集:
            x, y, _ = 原弦[l]
            assert x < j < y or j <= x <= j + 1 or j <= y <= j + 1
        计数["折线与行名单补齐"] += 1
    试线 = set(随机.sample(list(原弦), min(30, len(原弦))))
    for _ in range(72):
        试线.add((F(随机.randint(-10 * h, h), 4), F(随机.randint(-3 * h, 4 * h * h), 4)))
    for l in 试线:
        全 = 裁剪(l, h, 底, F(0), F(h))
        if 全 is None:
            continue
        x, y = 全
        assert 墙内(l, (x + y) / 2, h, 底)
        for 左, 右 in [(x, y), ((4 * x + y) / 5, (4 * y + x) / 5)]:
            assert 裁剪(l, h, 底, 左, 右) == (左, 右)
            if l not in 原弦 or (左, 右) != (x, y):
                assert (左 > x or 右 < y or x == 0 or y == h
                        or any(高(l, z) == 高(t, z) for t in 底 for z in (x, y))
                        or (高(l, x) == 真高(x) and 高(l, y) == 真高(y)))
                计数["例外迹分类"] += 1
            合 = F(0)
            for k, (a, b, w) in 原弦.items():
                z = 横穿(l, k)
                if z is None or z < 左 or z > 右 or not 墙内(l, z, h, 底):
                    continue
                assert a < z < b
                assert any(a < t < b and 高(l, t) > 高(k, t) for t in (x, y))
                合 += w
                计数["穿越从端点收取"] += 1
            assert 合 <= 2 * 最大
            计数["邻居权核对"] += 1
    return list(原弦)


def 空间(h, 线):
    """让折线有不同斜率，沿两张平面的交线核对是否先碰屋面。"""
    for 轮 in range(420):
        a, b = 随机.sample(线, 2)
        z = 横穿(a, b)
        if z is None or not 0 < z < h or 高(a, z) >= 真高(z):
            continue
        幅 = (3, 8, 100)[轮 % 3]
        p, q = 随机.randint(-幅, 幅), 随机.randint(-幅, 幅)
        移 = F(q - p, 1) / (a[0] - b[0])
        坡 = {j: 随机.randint(-2, 2) for j in range(-1, h + 1)}

        def 折(j, x):
            return j + F(坡[j] - 坡[j - 1], 2) * x

        def 面(j, x, y):
            return 真片(j, y) + 坡[j] * x

        def 差(l, r, x, j):
            y = 折(j, x)
            return 高(l, y) + r * x - 面(j, x, y)

        for 左, 右 in [(F(-1, 16), F(1, 16)), (F(1, 32), F(1, 16))]:
            if min(差(l, r, x, j) for l, r in [(a, p), (b, q)]
                   for x in (左, 右) for j in (0, h)) <= 0:
                continue
            起序 = []
            for x, 方向 in [(左, 0), (右, h)]:
                # 从墙上交点到扫描平面，各真支撑与交线之差沿路仿射。
                y = z + 移 * x
                交高 = 高(a, y) + p * x
                assert 交高 == 高(b, y) + q * x
                首碰 = []
                for j in range(h):
                    旧差 = 面(j, 0, z) - 高(a, z)
                    新差 = 面(j, x, y) - 交高
                    assert 旧差 > 0
                    if 新差 <= 0:
                        首碰.append(旧差 / (旧差 - 新差))
                if 首碰:
                    t = min(首碰)
                    u, v = t * x, z + t * x * 移
                    assert 折(0, u) < v < 折(h, u)
                    assert min(面(j, u, v) for j in range(h)) == 高(a, v) + p * u
                    计数["先遇真实三重交"] += 1
                    break
                assert 折(0, x) < y < 折(h, x)
                for l, r in [(a, p), (b, q)]:
                    列 = [差(l, r, x, j) for j in range(h + 1)]
                    assert min(列) < 0 and 列[0] > 0 and 列[-1] > 0
                    负 = [j for j, v in enumerate(列) if v < 0]
                    assert 负 == list(range(负[0], 负[-1] + 1))
                起序.append(差(a, p, x, 方向) - 差(b, q, x, 方向))
            else:
                assert 起序[0] * 起序[1] < 0
                计数["异岸相反次序" if 左 < 0 else "同岸相反次序"] += 1


def 主程序():
    for h in range(1, 9):
        配置 = [((0, h + 2), (-2, h)), ((0, h + 1), (-4, h))]
        if h > 1:
            配置.extend([((0, h), (-2, h + 1)), ((0, h), (0, h))])
        for 列 in 配置:
            线 = 平墙(h, 列)
            计数["公共墙"] += 1
        if h > 1:
            空间(h, 线)
    for 项 in ["例外迹分类", "先遇真实三重交", "异岸相反次序", "同岸相反次序"]:
        assert 计数[项] > 0
    for 项, 数 in 计数.items():
        print(项, 数)


if __name__ == "__main__":
    主程序()
