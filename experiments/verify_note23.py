"""以整数和分数复核第 23 篇有限基准、整数包对角线阈值及同号取整的算术。"""
from fractions import Fraction as F
from itertools import product
from math import ceil

E = [(1, 2, 7), (1, 4, 9), (3, 5, 6), (1, 6, 7), (0, 1, 3), (0, 5, 6),
     (1, 2, 6), (4, 5, 9), (0, 4, 9), (0, 2, 8), (6, 7, 8), (1, 4, 5),
     (5, 7, 8), (3, 4, 5), (3, 4, 8), (0, 3, 7)]
b = [1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 0]


def bits(s, n):
    return tuple((s >> i) & 1 for i in range(n))


def row(s):
    x = bits(s, 10)
    return (1,) + x + tuple(v ^ x[i] ^ x[j] ^ x[k] for (i, j, k), v in zip(E, b))


def check():
    # 枚举实际奇矛盾集，原实例允许两条超边交于两个顶点。
    masks = [sum(1 << i for i in e) for e in E]
    bm = sum(v << i for i, v in enumerate(b))
    sums = [0] * (1 << 16)
    odd = []
    for s in range(1, 1 << 16):
        low = s & -s
        sums[s] = sums[s ^ low] ^ masks[low.bit_length() - 1]
        if sums[s] == 0 and (s & bm).bit_count() % 2:
            odd.append(s)
    assert min(c.bit_count() for c in odd) == 6
    # 中心误差为六分之一时所有六元割取等号。第二个误差位固定为一将使另一条割全为零。
    tight = [c for c in odd if c.bit_count() == 6]
    incident = [c for c in tight if c & (1 << 1)]
    excluded = sum(1 << i for i in (0, 2, 3, 9, 12, 15))
    forced_zero = 0
    for c in incident:
        forced_zero |= c ^ (1 << 1)
    assert len(incident) == 4 and excluded in tight and excluded & forced_zero == excluded
    print("首轮排除六分之一的坐标分裂证书通过。")
    cover = (546, 1284, 2180, 4169, 8449, 12320, 16912, 17416, 32912, 34882)
    assert all(z & c for z in cover for c in odd)
    assert all(sum(bits(z, 16)[i] for z in cover) == 2 for i in range(16))
    print(f"首轮 1/5 证书通过。十个误差掩码均命中全部 {len(odd)} 个奇矛盾集。")

    # 整数不等式在全部布尔赋值上有效。代入中心线得到 53/2 - 127t <= 0。
    dual = (19, 2, 3, 5, 3, 4, 1, -5, 6, -4, 0,
            -14, -7, -10, -10, -8, -8, -16, -5, -2, -7, -11, -4, -6, -6, -6, -7)
    pts = [row(i) for i in range(1 << 10)]
    assert all(sum(c * x for c, x in zip(dual, point)) <= 0 for point in pts)
    assert min(sum(point[11:]) for point in pts) == 3
    assert dual[0] + F(sum(dual[1:11]), 2) == F(53, 2) and sum(dual[11:]) == -127
    weights = [(27, 5), (36, 7), (123, 20), (127, 5), (155, 4), (166, 2),
               (225, 9), (292, 17), (293, 11), (456, 13), (465, 27), (471, 1),
               (488, 3), (511, 3), (523, 16), (582, 28), (700, 16), (702, 15),
               (779, 4), (781, 1), (818, 8), (821, 5), (911, 16), (976, 12), (1016, 6)]
    assert all(w > 0 for _, w in weights)
    assert tuple(sum(w * pts[s][i] for s, w in weights) for i in range(27)) == (
        (254,) + (127,) * 10 + (53,) * 16)
    assert tuple(map(sum, zip(*pts))) == (1024,) + (512,) * 26
    print("整数包证书通过。已核验全部 1024 个赋值及达到 53/254 的凸组合。")

    # 检验两个朝向、两种系数符号、非单位系数和相等边界上的共同取整。
    for a in (F(1, 2), F(1, 3), F(2, 7), F(1, 8)):
        k = ceil(1 / a)
        for complemented in product([False, True], repeat=k):
            for sign in (1, -1):
                for coeff in ([1] * k, [10**30] + [2] * (k-1)):
                    pi = [sign * c * (-1 if flip else 1) for c, flip in zip(coeff, complemented)]
                    left = [int(flip) for flip in complemented]
                    right = [1 - p for p in left]
                    parent = [1-a if f else a for f in complemented]
                    assert [(1-a)*u + a*v for u, v in zip(left, right)] == parent
                    ps = [sum(c*y for c, y in zip(pi, v)) for v in (left, parent, right)]
                    assert min(ps[0], ps[2]) <= ps[1]-1 and max(ps[0], ps[2]) >= ps[1]+1
    print("共同取整的分数算术核验通过。任意维数与任意方向的结论由配套归纳证明给出。")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("精确核验需要启用断言，请移除优化参数。")
    check()
