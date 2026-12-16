"""用整数与分数核验笔记 274 的压缩矩、截距恢复和奇异协方差。"""
from fractions import Fraction as F
from itertools import combinations, product
from math import isqrt


def rounded(value):
    return (2*value.numerator + value.denominator) // (2*value.denominator)


def restore(q, w, u, slopes):
    """由压缩坐标独立筛出相容的整数直线，验证每对交点。"""
    lines = []
    for b in slopes:
        c = rounded(w-b*u)
        if 1 <= c <= q*q and abs(w-b*u-c)*q**3 <= 1:
            lines.append((b, c))
    pairs = 0
    for (b1, c1), (b2, c2) in combinations(lines, 2):
        center = F(c2-c1, b1-b2)
        height = b1*center+c1
        assert all(height == b*center+c for b, c in lines)
        for b, c in lines:
            raw = q**6*(u-(w-c)/b)/(b*b)
            result = q**6*((u-center)*b-(w-height))/(b**3)
            assert raw == result
        pairs += 1
    return pairs


def check_concurrence():
    """非二进斜率也参加整数截距这一步的测试。"""
    cases = pairs = 0
    for q in (8, 11, 16, 27):
        for den in range(1, 6):
            for num in range(den, 2*den+1):
                for e, f in product(range(-2, 3), repeat=2):
                    u = F(num, den) + F(e, q**4)
                    w = F(q*q, 2) + F(num, den) + F(f, q**3)
                    pairs += restore(q, w, u, range(1, q+1))
                    cases += 1
    return cases, pairs


def moments(x, y, z, scale):
    quadratic = tuple(x[i]*x[j] for i in range(len(x)) for j in range(i, len(x)))
    return (*x, y, *quadratic, *(val*y for val in x), y*y+scale*z)


def average(h, terms):
    n = (h+2)*(h+3)//2-1
    assert sum(weight for weight, _ in terms) == 1
    assert all(weight >= 0 and len(v) == n for weight, v in terms)
    return tuple(sum(w*v[j] for w, v in terms) for j in range(n))


def check_simultaneous():
    """构造不同超平面上的真实概率分布，核对原始坐标与打包后的共同像。"""
    cases = pairs = 0
    for length in (4, 7, 10, 14):
        q = 1 << (2*length)
        scale = q**6
        z0 = (length+1)//2
        radius = min(z0-1, length-z0)
        slopes = [1 << i for i in range(length)]
        for h in (1, 2, 4):
            a = tuple(q//(j+2) for j in range(h))
            base = (q//2,)*h
            # 支撑分别为单点、两点及张满空间的单形，覆盖协方差的秩退化。
            xs = [base] + [tuple(x + (q//4 if i == j else 0)
                                 for i, x in enumerate(base)) for j in range(h)]
            for rank in sorted({0, 1, h}):
                sample = xs[:rank+1]
                for sign in (-1, 0, 1):
                    error = F(sign, 8*scale)
                    w = q*q//2 + error
                    u = F(z0) + F(1, 2*scale)
                    first = None
                    for b in slopes:
                        c = q*q//2-b*z0
                        mu = error/b
                        variance = (F(1, 2)-scale*mu)/(b*b)
                        second = (variance + mu*mu)/(radius*radius)
                        probs = ((second-mu/radius)/2, 1-second, (second+mu/radius)/2)
                        terms = []
                        for x in sample:
                            ax = sum(v*t for v, t in zip(a, x))
                            for z, wt in zip((z0-radius, z0, z0+radius), probs):
                                y = ax+b*z+c
                                assert 1 <= y <= (h+2)*q*q and 1 <= z <= length
                                terms.append((wt/len(sample), moments(x, y, z, scale)))
                        point = average(h, terms)
                        if first is None:
                            first = point
                        assert point == first
                        m, ey = point[:h], point[h]
                        xx = iter(point[h+1:-(h+1)])
                        quadratic = sum((2 if i < j else 1)*a[i]*a[j]*next(xx)
                                        for i in range(h) for j in range(i, h))
                        xy = sum(v*t for v, t in zip(point[-(h+1):-1], a))
                        assert ey-sum(v*t for v, t in zip(a, m)) == w
                        assert (point[-1]-2*xy+quadratic-w*w)/scale == u
                        assert (w-c)/b == z0+mu and scale*(u-z0-mu)/b**2 == variance
                        cases += 1
                    tested = restore(q, w, u, slopes)
                    assert tested == length*(length-1)//2
                    pairs += tested
    return cases, pairs


def check_dyadic():
    """在全体非负且不过大的标准差中直接相加，用上取整避免开方误差。"""
    count = 0
    for size in (2, 4, 8, 32):
        for a, c in product(range(-20, 21), repeat=2):
            total = 0
            for i in range(size):
                b = 1 << i
                num = (a*b+c)*size*size
                den = 5*b**3
                if 0 <= num <= den*size**2:
                    total += 2+isqrt(num//den)
            assert total <= 9*size
            count += 1
    return count


if __name__ == "__main__":
    n, pairs = check_concurrence()
    print(f"整数截距检查 {n} 组，逐对恢复 {pairs} 次，均通过。")
    n, pairs = check_simultaneous()
    print(f"相同压缩矩的分布 {n} 个，交点与方差恢复 {pairs} 次，均通过。")
    print(f"二进标准差求和 {check_dyadic()} 组，均通过。")
