"""手册第二问 1887 至 1889。核对投影恒等式、频率换元和碰撞指数。"""
from fractions import Fraction as Q
from itertools import combinations, product
from math import exp
from sympy import I, Matrix, expand, symbols


def intersections():
    """原始复线列用双线性方程，长度用 Hermite 内积。"""
    x, y, z = symbols("x y z", real=True)
    count = 0
    for domain in ((0, 1, -2), (0, 1 + I, 2 - I)):
        lines = [Matrix([-s, 1, -b]) for s, b in product(domain, repeat=2)]
        for u, v in combinations(lines, 2):
            meet = u.cross(v)
            gram = (u.H*u)[0]*(v.H*v)[0] - (u.H*v)[0]*(v.H*u)[0]
            assert expand((meet.H*meet)[0] - gram) == 0 and expand(gram) > 0
            assert (u.T*meet)[0].expand() == (v.T*meet)[0].expand() == 0
            # 两线各给一点时，行列式控制取交后的误差。
            w = Matrix([x, y, z])
            assert (u.cross(w).cross(v.cross(w)) - w*(meet.T*w)[0]).expand().is_zero_matrix
            count += 1
    return count


def coverage():
    """组大小平方和与加厚区覆盖量的配对，格子刻意允许重叠。"""
    count = 0
    for bins in product(range(4), repeat=5):
        mass = [Q((i + 2)**2, 204) for i in range(7)]
        neighborhoods = [set((i, i + 1)) for i in range(5)]
        b = [sum(mass[j] for j in group) for group in neighborhoods]
        active = [i for i in range(5) if bins[i]]
        covered = set().union(*(neighborhoods[i] for i in active))
        total = sum(mass[j] for j in covered)
        load = sum(b[i]*bins[i] for i in active)
        assert load**2 <= sum(x*x for x in bins) * max(b) * 2 * total
        count += 1
    return count


def frequencies():
    """核对实与复的频率 Jacobian 以及高斯差分解。"""
    p, q, a, b, u, v = symbols("p q a b u v", real=True)
    # 乘法的实坐标矩阵和共轭斜率造成的反射。
    product_map = Matrix([a*u - b*v, a*v + b*u])
    frequency = -product_map.jacobian([u, v]).T * Matrix([p, q])
    assert frequency == Matrix([-a*p - b*q, b*p - a*q])
    assert expand(frequency.jacobian([a, b]).det()) == -p*p - q*q
    assert expand((frequency.T*frequency)[0] - (a*a + b*b)*(p*p + q*q)) == 0
    count = 0
    for e, k, j in product((1, 2), range(1, 12), range(-6, 8)):
        xi = 2.0**j
        def kernel(n):
            return exp(-(2.0**(-n)*xi)**2/4)
        diffs = [kernel(i) - kernel(i-1) for i in range(1, k+1)]
        assert abs(kernel(0) + sum(diffs) - kernel(k)) < 1e-14
        t = 2.0**(-k)
        assert diffs[-1]**2/xi**e <= 2*t**e*exp(-(t*xi)**2/4) + 1e-30
        count += 1
    return count


def exponents():
    """检查同尺度才可能无损，以及小格线性项在所用区间可略。"""
    count = 0
    for i in range(1, 25):
        peak = Q(i, 50)
        assert 8*peak - 4 < 0
        for j in range(i+1):
            u = Q(j, 50)
            for l in range(j+1):
                w = Q(l, 50)
                for slope in (1, 2, 3, 4):
                    # 例中归一化碰撞量在首个顶点前线性增长。
                    bound = slope*u - u - w + 2*w
                    assert bound <= slope * peak
                    assert (bound == slope * peak) == (w == u == peak)
                    count += 1
    return count


if __name__ == "__main__":
    print("实复取交与投影恒等式", intersections(), "组。")
    print("分组重数、覆盖质量与重叠上界", coverage(), "组。")
    print("复斜率的频率换元已核对，高斯差", frequencies(), "组。")
    print("二阶矩到四阶矩及首个最大尺度", exponents(), "组。")
