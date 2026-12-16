"""复核笔记 272 的平方差消元、三轮残差上界及最后一组二进求和。"""
from itertools import combinations, product
from math import isqrt
from random import Random


def determinant(x, y):
    return x[0] * y[1] - x[1] * y[0]


def directions(h):
    """线性形式统一乘以分母。纵坐标加一个区分第三组的微扰。"""
    base = 1 << 32
    jump = h + 5
    den = base ** (jump * h + 5 + h + 2)
    q = 2 * h**3 * h.bit_length()
    records = {}
    for i, j, k, e in product(range(1, h + 1), range(1, h + 1),
                              range(1, h + 1), range(h.bit_length())):
        t = 1 << e
        small = base ** (h + 2 - i)
        a = base ** (jump * j)
        tangent = (den*t + small, t*((a+i)*den + k))
        bend = (t*t*(a-i), t*t*(a*a-i*i))
        raw = determinant((tangent[0], tangent[1]-k*t), bend)
        assert raw == small * (a*a-i*i) * t*t
        delta = determinant(tangent, bend)
        target = small * a*a * t*t
        assert target <= 2*delta <= 4*target
        assert 10*abs(tangent[1]-(a+i)*tangent[0]) <= tangent[0]
        records[k, j, i, t] = (tangent, delta)
    assert 2*len(records) == q
    return den, q, records


def check_rounds(h):
    """跨组取统一最坏界，同组逐项遍历任意两条参考线。"""
    den, q, rec = directions(h)
    cross = {(r, s): abs(determinant(rec[r][0], rec[s][0]))
             for r in rec for s in rec if r != s}
    assert min(cross.values()) > 0
    lo = min(d for _, d in rec.values())
    hi = max(d for _, d in rec.values())
    # 第三组每前进一格，二次项缩小至原来的 den 的负八次方。
    assert 8*q*q*max(cross.values())*hi < den**8 * min(cross.values())*lo

    def verify(a, b, c):
        bound = cross[a, c]*rec[b][1] + cross[a, b]*rec[c][1]
        assert 4*q*q*bound < cross[b, c]*rec[a][1]

    counts = [0, 0]
    for depth in (1, 2):
        for prefix in product(range(1, h + 1), repeat=depth):
            groups = [[r for r in rec if r[:depth] == prefix and r[depth] == v]
                      for v in range(1, h + 1)]
            for first, second, third in combinations(groups, 3):
                for x, y, z in product(first, second, third):
                    if depth == 1:
                        verify(z, x, y)
                    else:
                        verify(x, y, z)
                    counts[depth-1] += 1
    return len(cross)//2, *counts


def check_derivatives():
    """在半整数交点处直接求像，再与导数消元给出的二阶矩比较。"""
    rng = Random(272)
    count = 0
    for _ in range(1200):
        h = 4
        i, j, k = [rng.randrange(1, h+1) for _ in range(3)]
        t = 1 << rng.randrange(3)
        a = [0] + [7**r for r in range(1, h+1)]
        small = [0] + [7**(h-r) for r in range(1, h+1)]
        gamma = [0] + [11**(h-r) for r in range(1, h+1)]
        linear = 10**36
        # 四个线性形式依次是两坐标线性部分、两个平方差因子，另存共同因子。
        s, w, x, y, z = [rng.randrange(-10**6, 10**6) for _ in range(5)]
        amp = 1 if count % 2 else 100
        ds = (t*10**9+amp*small[i])*linear
        dw = (t*(a[j]+i)*10**9+k*t)*linear
        dx = t*(a[j]-i)
        dy = t*(a[j]**2-i**2)
        dz = t*gamma[k]

        def image(r):
            # 参数为 r/2，像统一乘四。
            return (4*s+2*r*ds+(2*x+r*dx)*(2*z+r*dz),
                    4*w+2*r*dw+(2*y+r*dy)*(2*z+r*dz))

        steps = rng.sample(range(-99, 100, 2), 5)
        weights = [rng.randrange(1, 100) for _ in steps]
        origin = image(0)
        vector = tuple(sum(wt*(image(r)[c]-origin[c])
                           for wt, r in zip(weights, steps)) for c in range(2))
        tangent = (ds+x*dz+z*dx, dw+y*dz+z*dy)
        delta = determinant(tangent, (dx*dz, dy*dz))
        moment = sum(wt*r*r for wt, r in zip(weights, steps))
        # 把超出正行列式邻域的例子也留下，检验符号由实际微扰决定。
        margin = amp*small[i]*(a[j]+i)-k*t
        assert determinant(tangent, vector) == delta*moment
        if margin:
            assert delta*margin > 0
        if amp == 100:
            assert delta > 0
        assert min(r*r for r in steps)*sum(weights) <= moment
        count += 1
    return count


def check_dyadic():
    """直接枚举残差系数和上下两端分母，不使用几何级数估计。"""
    q = 96
    count = 0
    for a, b in product(range(-25, 26), repeat=2):
        for scale in (1, 2, 3, 4):
            total = 0
            for e in range(40):
                t = 1 << e
                # 分母为 scale*t*t/2，对应规范化后的行列式。
                num = q*q*(a+b*t)
                den = 16*scale*t*t
                if 0 <= num <= den*q*q:
                    total += isqrt((4*num)//den)
            assert total <= 30*q
            count += 1
    return count


if __name__ == "__main__":
    for size in (4, 5):
        pairs, middle, inner = check_rounds(size)
        print(f"参数 {size}，斜率对 {pairs}，中层插值 {middle}，内层插值 {inner}，均通过。")
    print(f"半整数原点的矩恒等式 {check_derivatives()} 组，二进求和 {check_dyadic()} 组，均通过。")
