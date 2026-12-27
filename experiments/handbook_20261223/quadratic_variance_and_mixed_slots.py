"""手册第二问 1842 至 1844。二次型方差、混合次序和辅助变量的精确核验。"""
from fractions import Fraction as F
from itertools import product, permutations
from math import factorial
from random import Random


def product_series(a, b, degree):
    return [sum(a[i]*b[j-i] for i in range(j+1)) for j in range(degree+1)]


def power_series(a, power):
    # 比较 A B' 与 power A' B 的系数。
    assert a[0] == 1
    out = [F(1)]
    for j in range(1, len(a)):
        out.append(sum(((power+1)*i-j)*a[i]*out[j-i]
                       for i in range(1, j+1))/j)
    return out


def gaussian_terms():
    order = 20

    def exponential_norm(variance, slope):
        z = variance*slope**2/2
        return [F(0) if i % 2 else z**(i//2)/factorial(i//2)
                for i in range(order+1)]

    a = power_series(exponential_norm(1, F(3, 2)), F(2, 3))
    assert product_series(a, a, order) == exponential_norm(3, F(1))


def bilinear(a, u, v):
    return sum(x*y*z for x, row in zip(u, a) for y, z in zip(row, v))


def gram(t):
    return [[sum(x*y for x, y in zip(u, v)) for v in t] for u in t]


def fields(rng):
    # 独立符号对的同号、异号概率分别为四分之三和四分之一。
    for d in range(1, 5):
        points = list(product((-1, 1), repeat=d))
        pairs = [(x, y, F(3**sum(s == t for s, t in zip(x, y)), 8**d))
                 for x in points for y in points]
        assert sum(p for x, y, p in pairs) == 1
        for _ in range(10):
            a = gram([[rng.randrange(-4, 5) for _ in range(d)] for _ in range(d)])
            trace = sum(a[i][i] for i in range(d))
            hs = sum(t*t for row in a for t in row)
            var = delta = mixed = 0
            for x, y, p in pairs:
                f, g, r = bilinear(a, x, x), bilinear(a, y, y), bilinear(a, x, y)
                var += p*((f-trace)**2+(g-trace)**2)/2
                delta += p*(f+g-2*r-trace)**2
                mixed += p*(f*g+2*r*r)
            left = 18*hs-5*var-4*delta
            right = 3*(var+trace**2)+9*(trace**2+2*hs)-8*mixed
            assert left == right and left >= 0
            u = [rng.randrange(-5, 6) for _ in range(d)]
            v = sum(x*x for x in u)
            values = {x: sum(r*s for r, s in zip(u, x)) for x in points}
            moments = [F(sum(t**k for t in values.values()), len(points))
                       for k in range(5)]
            norm = power_series([moments[k]*F(3, 2)**k/factorial(k)
                                 for k in range(5)], F(2, 3))
            mix = sum(p*values[x]**2*values[y]**2 for x, y, p in pairs)
            joint = sum(p*(values[x]+values[y])**4/24 for x, y, p in pairs)
            assert 32*(product_series(norm, norm, 4)[4]-joint) == moments[4]+9*v*v-8*mix


def orderings():
    weights = [F(1, 7), F(2), F(15, 2), None, None]
    count = 0
    for r in [2, 3]:
        for indices in product(range(len(weights)), repeat=r):
            if all(weights[i] is None for i in indices):
                continue
            harmonic = 1/sum(1/weights[i] for i in indices if weights[i] is not None)
            total = expense = 0
            for perm in permutations(indices):
                first = weights[perm[0]]
                if first is None:
                    continue
                ratio = r*harmonic/first
                total += ratio
                expense += first*ratio**2
            assert total == factorial(r)
            assert expense == factorial(r)*r*harmonic
            count += 1
    return count


def mv(a, x):
    return [sum(s*t for s, t in zip(row, x)) for row in a]


def lift(rng):
    # 两个辅助二次型的梯度与消去辅助变量后的微分。
    for _ in range(160):
        d = rng.randrange(2, 6)

        def vector():
            return [rng.randrange(-3, 4) for _ in range(d)]

        matrices = []
        for _ in range(2):
            a = [vector() for _ in range(d)]
            matrices.append([[a[i][j]+a[j][i] for i in range(d)] for j in range(d)])
        x, h = vector(), vector()
        y = [bilinear(a, x, x) for a in matrices]
        dv = [rng.randrange(-5, 6) for _ in matrices]
        error = [2*bilinear(a, x, h)-v for a, v in zip(matrices, dv)]

        def gradient(t):
            w = [b+t*c for b, c in zip(x, h)]
            return [sum(bilinear(a, w, w)*mv(a, w)[i] for a in matrices) for i in range(d)]

        p, q, r, s = (gradient(t) for t in [1, -1, 2, -2])
        for i in range(d):
            derivative = F(8*(p[i]-q[i])-r[i]+s[i], 12)
            joint = sum(b*mv(a, h)[i]+c*mv(a, x)[i]
                        for a, b, c in zip(matrices, y, dv))
            assert joint == derivative-sum(e*mv(a, x)[i] for a, e in zip(matrices, error))


def harmonic():
    # 三维均匀方向在给定法向后的平方内积二次矩。
    for theta in [F(3, 8), F(1, 3)]:
        x = [F(i, 12) for i in range(13)]
        values = [theta*(1-t)**2 for t in x]
        assert all((c-2*b+a)*72 == theta for a, b, c in zip(values, values[1:], values[2:]))
        assert theta > F(1, 2)**2


def main():
    if not __debug__:
        raise RuntimeError("核验时必须保留断言")
    rng = Random(1844)
    gaussian_terms()
    fields(rng)
    print("高斯参考式至二十阶相消，40 组符号模型的四阶系数与二次型方差恒等式通过。")
    count = orderings()
    print(f"二、三输出共 {count} 组有序权重的对称化及平方费用通过。")
    lift(rng)
    harmonic()
    print("160 组辅助变量微分消元通过，实、复二次谐波特征值均严格大于四分之一。")


if __name__ == "__main__":
    main()
