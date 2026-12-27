"""用有理数核验分支分离、弯曲首项和横向系数的求值秩。"""
from fractions import Fraction as F
from itertools import combinations_with_replacement, product
from math import prod


def rank(rows):
    pivots = {}
    for row in rows:
        a = list(map(F, row))
        for j in range(len(a)):
            v = a[j]
            if not v:
                continue
            if j not in pivots:
                pivots[j] = [c/v for c in a]
                break
            a = [c-v*b for c, b in zip(a, pivots[j])]
    return len(pivots)


def branch_trace():
    # 两个方程为 (z²-u)(z-u)=0 与 w-z²=0。前者的两个分支会在两处相交。
    checks = crossings = 0
    for j in range(13):
        r = F(j, 4)
        u = r*r
        roots = [r, -r, u]
        for z in set(roots):
            jac = 3*z*z-2*u*z-u
            # 差商矩阵为下三角，右下元素为一。按一般纤维的重数延拓求和。
            readings = [z*z+z*t+t*t-u*(z+t)-u for t in roots]
            curved, flat = readings[0]+readings[1], readings[2]
            assert curved == 2*z*(z-u) and flat == z*z-u
            assert curved+flat == jac
            if not jac:
                assert not curved and not flat
                crossings += 1
                continue
            assert curved == (jac if z*z == u else 0)
            assert flat == (jac if z == u else 0)
            # 参数取 u，像为 (z,u)。两次隐式求导读取行列式。
            dz = (z*z+z-2*u)/jac
            bend = ((6*z-2*u)*dz*dz-2*(2*z+1)*dz+2)/jac
            if z == u:
                assert dz == 1 and not bend
            else:
                assert dz == 1/(2*z) and bend == 1/(4*z**3)
            checks += 1
    assert crossings == 2
    print(f"核对一般纤维分支 {checks} 项，分支相交及退化纤维 {crossings} 项。")


def multiply(a, b):
    return [sum(a[i]*b[j-i] for i in range(j+1)) for j in range(len(a))]


def determinant(x1, x2, y1, y2):
    return [a-b for a, b in zip(multiply(x1, y2), multiply(x2, y1))]


def motions():
    checks = 0
    for ell, pivot, curvature in product((1, 2, 4, 7, 13), range(-4, 5), (-3, 2)):
        # 基础横坐标为 t+t³，斜率级数任取。本阶的横向变化另作大幅改动。
        a = 1+3*pivot*pivot
        b = 6*pivot
        x = pivot+pivot**3
        for last in (-10**14, 0, 10**20):
            x1 = [a]+[i*pivot-i*i for i in range(1, ell)]+[last]
            x2 = [b]+[2*i+1 for i in range(1, ell)]+[last-1]
            slopes = [F((-1)**i*(i+2), i+1) for i in range(ell+1)]
            y1 = multiply(slopes, x1)
            y2 = multiply(slopes, x2)
            y1[ell] += (2*curvature*x+7)*a
            y2[ell] += (2*curvature*x+7)*b+2*curvature*a*a
            delta = determinant(x1, x2, y1, y2)
            assert delta == [0]*ell+[2*curvature*a**3]
            checks += 1
    # 同一点处用不同的速度参数。每次选择的弧有自己的首次非零层。
    layers = [1, 3, 6, 9, 14]
    matrix = []
    for i, ell in enumerate(layers):
        x1 = [1]+[i+j for j in range(1, layers[-1]+1)]
        x2 = [j-i for j in range(layers[-1]+1)]
        y1 = [0]*len(x1)
        y2 = [2 if j == ell else 0 for j in range(len(x1))]
        delta = determinant(x1, x2, y1, y2)
        matrix.append([delta[k] for k in layers])
    assert rank(matrix) == len(layers)
    print(f"核对双坐标卷积与弯曲首项 {checks} 组，分层读数矩阵秩 {len(layers)}。")


def sample_rank():
    checks = 0
    for degree, power in product(range(1, 5), range(1, 5)):
        data = []
        for t in range(-10, 11):
            basis = [F(t**j, 1+t*t) for j in range(degree+1)]
            data.append([prod(basis[k] for k in indices)
                         for j in range(power+1)
                         for indices in combinations_with_replacement(range(degree+1), j)])
        assert rank(data) == max(2, degree)*power+1
        checks += 1
    # 三组退出时间的分离式。低次多项式乘分离式后要保持各组基的独立性。
    sites = [(i, x) for i in range(3) for x in range(5)]
    matrix = [[x**j*prod(i-k for k in range(a+1, 3)) for a in range(3)
               for j in range(4)] for i, x in sites]
    assert rank(matrix) == 12
    print(f"核对共分母有理取值秩 {checks} 组，退出时刻分组求值秩 12。")


if __name__ == "__main__":
    branch_trace()
    motions()
    sample_rank()
