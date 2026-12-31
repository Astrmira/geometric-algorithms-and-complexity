"""手册第二问，在精确算术中检查切向消去、曲线恢复和直线逆式。"""

from fractions import Fraction as Q
from math import comb


def dimension():
    """直接数加权单项式，并对各个自交数核对逐次限制的上界。"""
    count = 0
    for d in range(1, 201):
        bound = (d+2)**2//4
        assert comb(d+2, 2)-bound == (d+1)**2//4
        for k in range(1, d+3):
            total = sum(1 for a in range(d+1) for b in range((d-a)//k+1))
            assert total == sum(d-k*j+1 for j in range(d//k+1))
            assert (total <= bound) == (k >= 2)
            count += 1
    return count


def jets():
    """在一般中心平移切线，用二项式展开独立求出全部加权系数。"""
    count = 0
    for d in range(1, 10):
        keys = [(i, j) for j in range(d//2+1) for i in range(d-2*j+1)]
        for x, y, v in [(0, 1, -3), (2, -3, 5), (-1, 2, 1)]:
            for a, b in keys:
                table = {}
                for k in range(a+1):
                    for j in range(b+1):
                        for l in range(b-j+1):
                            key = (k+l, j)
                            table[key] = table.get(key, 0) + (
                                comb(a, k)*x**(a-k)*comb(b, j)*comb(b-j, l)
                                * v**l*y**(b-j-l))
                assert table[a, b] == 1
                assert all(i+2*j < a+2*b or (i, j) == (a, b) for i, j in table)
                for t in range(-3, 4):
                    w = 2*t*t
                    assert sum(c*t**i*w**j for (i, j), c in table.items()) == (
                        (x+t)**a*(y+v*t+w)**b)
                count += 1
            # 直线模型多出的一列在指定方向消失，带入二次偏移时首项超过 d 阶。
            for t in range(-2, 3):
                offset = (y+v*t+2*t*t)-y-v*t
                assert t**(d-1)*offset == 2*t**(d+1)
    return count


def recover():
    """用有重数的方程挑出简单根，再逐项解出 Taylor 系数。"""
    count = 0
    for d in range(1, 17):
        for a in range(-3, 4):
            f = [(-1)**j*(j+2) for j in range(d+1)]
            g = [sum(f[j]*comb(j, k)*a**(j-k) for j in range(k, d+1))
                 for k in range(d+1)]
            if not g[0]:
                continue
            # 方程 (U²-f²)³ 的二阶偏导在 U=f 处有简单零点。
            v = g[0]
            assert 30*v**4-36*v*v*v*v+6*v**4 == 0
            assert 120*v**3-72*v*v*v != 0
            square = [sum(g[j]*g[k-j] for j in range(k+1)) for k in range(d+1)]
            h = [Q(v)]
            for k in range(1, d+1):
                h.append((Q(square[k])-sum(h[j]*h[k-j] for j in range(1, k))) / (2*v))
            assert h == g
            for t in range(-d, d+1):
                assert sum(c*(t-a)**j for j, c in enumerate(h)) == sum(
                    c*t**j for j, c in enumerate(f))
            count += 1
    return count


def inverse():
    """平面变换 U=Y²+X，Z=Y³+XY 的逆式由相减给出。"""
    count = 0
    for x in range(-6, 7):
        for y in range(-5, 6):
            u, z = y*y+x, y**3+x*y
            if not u:
                continue
            assert Q(z, u) == y
            slopes = set()
            derivatives = set()
            for a in range(-7, 8):
                b = y-a*x
                for t in range(-4, 5):
                    w = a*t+b
                    assert w**3+t*w == (w*w+t)*(a*t+b)
                slopes.add(a)
                derivatives.add(2*y*a+1)
                count += 1
            if y:
                assert len(derivatives) == len(slopes)
    return count


if __name__ == "__main__":
    print(f"截面维数 {dimension()} 组，切向展开 {jets()} 组，"
          f"简单根恢复 {recover()} 组，直线逆式 {inverse()} 组。")
