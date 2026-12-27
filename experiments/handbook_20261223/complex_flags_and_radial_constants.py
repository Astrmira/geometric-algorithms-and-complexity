"""第 1836 至 1839 篇的复旗标换元、径向常数、交比和共轭变量核验。"""
from fractions import Fraction
from math import factorial
from random import Random


def squared(z):
    return int(z.real)**2 + int(z.imag)**2


def determinant(a, b, c):
    return (a[0]*(b[1]*c[2]-b[2]*c[1])
            - a[1]*(b[0]*c[2]-b[2]*c[0])
            + a[2]*(b[0]*c[1]-b[1]*c[0]))


def check_changes():
    rng = Random(1836)

    # 使用小高斯整数，只做实部、虚部可精确表示的整数运算。
    def gaussian():
        return complex(rng.randrange(-5, 6), rng.randrange(-5, 6))

    for _ in range(400):
        a, b, c = gaussian(), gaussian(), gaussian()
        assert determinant((0, 1, a), (b, 0, 1), (1, c, 0)) == 1+a*b*c
        if a*b:
            assert determinant((0, 1, a), (b, 0, 1), (a*b, -1, 0)) == 0
        x, y, t = gaussian(), gaussian(), gaussian()
        s, q = gaussian(), gaussian()
        gram = (1+squared(s))*(1+squared(q))-squared(s.conjugate()*q)
        assert gram == 1+squared(s)+squared(q)
        r = t*x+(1-t)*y
        assert s*r+q == t*(s*x+q)+(1-t)*(s*y+q)
        # (s,q,t) 到两个纵坐标和第三横坐标的雅可比。
        total = determinant((x, 1, 0), (y, 1, 0), (0, 0, x-y))
        assert squared(total) == squared(x-y)**2
        jac = determinant((x, 1, 0), (y, 1, 0), (0, 0, 1))
        if x != y:
            assert Fraction(squared((t+1)*x-t*y-r), squared(jac)) == 1
        # 经过起始点、换线上点、换过新点的线，最后旗标为 (y,z,s')。
        walk = determinant((0, 1, 0), (y-x, s, 0), (0, 0, 1))
        assert squared(walk) == squared(y-x)


def integral(a, b, c):
    # t^a/(c+t)^b 在正半轴上的积分。
    assert a >= 0 and b >= a+2 and c > 0
    return Fraction(factorial(a)*factorial(b-a-2), factorial(b-1)*c**(b-a-1))


def check_radial():
    # 取 H(t)=(c+t)^(-r)，左右去掉相同的圆周率幂次。
    for c in range(1, 9):
        for r in range(2, 22, 2):
            lhs = integral(0, 3*(r-1), c)/(r-1)**3
            rhs = 2*integral(1, 3*r//2, c)**2
            assert lhs <= rhs and (lhs == rhs) == (r == 2)
    # 单位输入的非归一化两项均为二分之一。
    assert integral(0, 3, 1) == integral(1, 3, 1) == Fraction(1, 2)
    assert integral(0, 2, 1) == 1


def uv(points):
    def wedge(i, j):
        a, b = points[i-1]
        c, d = points[j-1]
        return a*d-b*c
    return wedge(4, 2)*wedge(3, 1), wedge(4, 1)*wedge(3, 2)


def check_ratios():
    rng = Random(1839)
    pool = [complex(x, y) for x in range(-3, 4) for y in range(-3, 4)]
    count = 0
    while count < 500:
        a, b, c, d = rng.choices(pool, k=4)
        det = a*d-b*c
        if not det:
            continue
        points = [(x, 1) for x in rng.sample(pool, 4)]
        if count % 3 == 0:
            points[3] = (1, 0)
        scales = rng.choices([1, 1j, -1, -1j, 1+1j], k=4)
        transformed = [((a*x+b*y)*s, (c*x+d*y)*s)
                       for (x, y), s in zip(points, scales)]
        u, v = uv(points)
        w, z = uv(transformed)
        product = det*det
        for scale in scales:
            product *= scale
        assert v and z and w == product*u and z == product*v
        assert w*v == z*u
        count += 1


def rank_modulo(matrix, prime):
    # 在素域中满秩即给出整系数多项式行列式非零的证据。
    rows = [[v % prime for v in row] for row in matrix]
    r = 0
    for j in range(len(rows[0])):
        pivot = next((i for i in range(r, len(rows)) if rows[i][j]), None)
        if pivot is None:
            continue
        rows[r], rows[pivot] = rows[pivot], rows[r]
        inv = pow(rows[r][j], -1, prime)
        for i in range(r+1, len(rows)):
            a = rows[i][j]*inv
            rows[i] = [(v-a*w) % prime for v, w in zip(rows[i], rows[r])]
        r += 1
    return r


def check_pairs():
    # z=u+iv 与共轭组成的一对变量。模 101 时 10 是虚数单位的一种像。
    p, imag = 101, 10
    assert imag*imag % p == p-1
    for d in range(1, 7):
        rows = []
        for u in range(2*d+1):
            for v in range(2*d+1):
                z, w = u+imag*v, u-imag*v
                rows.append([pow(z, a, p)*pow(w, b, p)
                             for a in range(d+1) for b in range(d+1)])
        assert rank_modulo(rows, p) == (d+1)**2


def main():
    if not __debug__:
        raise RuntimeError("核验时必须保留断言")
    check_changes()
    print("400 组复三角形、支撑平面和换元行列式通过。")
    check_radial()
    print("80 组径向积分通过，所取函数中恰在分母次数为二时取等。")
    check_ratios()
    check_pairs()
    print("500 组交比换基与缩放恒等式通过，共轭变量每边次数一至六的评价矩阵均满列秩。")


if __name__ == "__main__":
    main()
