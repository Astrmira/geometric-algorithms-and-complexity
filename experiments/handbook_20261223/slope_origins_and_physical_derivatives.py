"""用有理数直接展开物理多项式，核对未提供的斜率原点和维数界。"""

from fractions import Fraction as Q
from itertools import product
from math import comb
from random import Random


def coefficients(terms, p, q, r, u):
    """在物理坐标中重新展开二元式，独立读取三项偏导。"""
    # 第一坐标为 pX+qZ，第二坐标为 r(pX+qZ)+uZ。
    x1 = (1+q*r/u)/p
    x2 = -q/(p*u)
    z1 = -r/u
    z2 = 1/u
    result = {}
    for (i, j), c in terms.items():
        for a, b in product(range(i+1), range(j+1)):
            k = a+b
            key = (k, i+j-k)
            result[key] = (result.get(key, 0)+c*comb(i, a)*comb(j, b)
                           *x1**a*x2**(i-a)*z1**b*z2**(j-b))
    return result


def physical():
    rng = Random(2003)
    count = 0
    small = Q(1, 1000)
    for n, power, qsign, slope in product(range(1, 9), (3, 25, 80), (-1, 0, 1),
                                         (Q(-2, 3), Q(0), Q(5, 7))):
        g, h, p = Q(11, 7), Q(3, 10), Q(4, 5)
        q = qsign*p*small*g/h
        u = Q(1, 10**power)
        a = {(i, j-i): Q(rng.choice([-4, -2, 1, 3]), 1)/(g**i*h**(j-i))
             for j in (n-1, n, n+1) for i in range(j+1)}
        out = coefficients(a, p, q, slope, u)
        f1 = out[1, n-1]
        f2 = n*out[0, n]
        f22 = n*(n+1)*out[0, n+1]
        f = out[0, n-1]
        v = -q/p
        assert u**n*f2 == n*sum(a[i, n-i]*v**i for i in range(n+1))
        assert p*u**(n-1)*(f1+slope*f2) == sum(i*a[i, n-i]*v**(i-1)
                                                for i in range(1, n+1))
        big_g, big_h = p*g, u*h
        b = big_h**(1-n)
        assert Q(9, 10)*n <= abs(f2)*big_h/b <= 5*n
        assert abs(f22)*big_h**2/b <= 5*n*(n+1)
        relative = abs(-f1/f2-slope)*big_g/big_h
        assert Q(1, 6*n) <= relative <= Q(6, n)
        assert abs(f)/b <= n*max(abs(a[i, n-1-i])*g**i*h**(n-1-i) for i in range(n))
        count += 1
    return count


def offsets():
    count = 0
    for offset, scale, factor, sign in product((0, Q(3, 7), 10**50),
                                               (Q(1, 10**90), 1, 10**60),
                                               (101, 10**5, 10**10), (-1, 1)):
        for du, dv in product((-4, -1, 1, 4), repeat=2):
            common = offset+du*scale
            val = offset+dv*factor*scale
            assert factor*scale/2 <= abs(val-common) <= 5*factor*scale
            w = Q(sign, 23)
            v = Q(17, 31)
            weight = Q(10**30, 7)
            assert (weight*v-common*weight*w)-(val-common)*weight*w == weight*(v-val*w)
            count += 1
    return count


def indices():
    for k in range(3, 10001):
        c = 2*k-4
        d = 37*k-50
        t = d-k
        m = t+1
        assert m == 9*(2*c+3)-4
        assert 1+(d+1)//2 <= t and 2*k-3 <= t and k+(t+2)//2 <= t
        assert (d+50)//37 == k and (d-1+50)//37 == k-1
    count = 0
    for c in range(0, 48):
        for q in range(0, 85):
            for matched in range(q+1):
                m = 2*c+3+2*q-matched
                omitted = c+q-matched+1
                residual = m-matched
                assert residual == 2*omitted+1
                assert (residual+1)//2 >= omitted+1
                assert residual-omitted+c+q == m-1
                count += 1
    return count


if __name__ == "__main__":
    print(f"物理换元和反对角线偏导 {physical()} 组，方向横向分量最小为十的负八十次方。")
    print(f"未知斜率平移与同一行倍率 {offsets()} 组。")
    print(f"奇数主元和扣除锚点后的维数 {indices()} 组，另核对省去三至一万维的首个适用维数。")
