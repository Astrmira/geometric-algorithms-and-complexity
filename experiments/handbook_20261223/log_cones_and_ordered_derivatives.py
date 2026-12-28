"""以整数和有理数检查对数锥、两端微分和固定向量中心的有限步骤。"""

from fractions import Fraction as Q
from itertools import product, combinations
from random import Random


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def simultaneous():
    """用足够长的有理格列避开所有非零候选式的零点。"""
    rng = Random(2009)
    count = 0
    for n, degree in product((1, 2, 3), range(1, 5)):
        for _ in range(6):
            terms = []
            for k in range(5):
                f = {}
                for i in range(8):
                    index = tuple(rng.randint(0, degree) for _ in range(n))
                    f[index] = rng.choice([3, -1, 7, 2])
                powers = {sum(e*(degree+1)**j for j, e in enumerate(idx)): z for idx, z in f.items()}
                assert len(powers) == len(f)
                terms.append(powers)
            limit = 1+sum(max(p) for p in terms)
            success = False
            for i in range(limit):
                t = 1+Q(i, 10**5*limit)
                if all(sum(t**e*v for e, v in p.items()) != 0 for p in terms):
                    assert all(1 <= t**((degree+1)**j) < Q(101, 100) for j in range(n))
                    success = True
                    break
            assert success
            count += 1
    return count


def cone():
    """在非正交基中取非负坐标，以包含零号的共用测试检查锥内全部方向。"""
    rays = [(1, 0, 1), (0, 1, 2), (1, -1, 0)]
    tests = [t for t in product(range(-4, 5), repeat=3)
             if min(dot(t, r) for r in rays) >= 0]
    count = 0
    for coeffs in ((1, 5, 0), (2, 3, 4), (0, 1, 1)):
        z = [dot(coeffs, col) for col in zip(*rays)]
        for mult in product((-1, 0, 1), repeat=3):
            v = [x*y for x, y in zip(coeffs, mult)]
            dz = [dot(v, col) for col in zip(*rays)]
            for t in tests:
                assert abs(dot(t, dz)) <= dot(t, z)
                count += 1
    return count


def translation():
    """取随参数变化的二次式，独立对两端的整体函数求导。"""
    rng = Random(2011)
    count = 0
    for _ in range(350):
        a, b, u, v, z, x, y, r = [Q(rng.randint(-14, 15), 4) for _ in range(8)]
        da, db, du, dv = [Q(rng.randint(-6, 7), 3) for _ in range(4)]

        def value(l, h, p, q):
            return (p+1)*l**2+l*h+(q-1)*h**2+p*q+l+p*h

        def endpoints(t):
            p, q = u+t*du, v+t*dv
            return p, q, (a+t*da, b+t*db), (x-p*z, y-q*z)

        def derivative(fun):
            # 对次数至多三的多项式精确求零点处的一阶导数。
            return (8*(fun(1)-fun(-1))-fun(2)+fun(-2))/12

        for direction in (-1, 1):
            px, py, first, last = endpoints(0)
            if direction == -1:
                first, last = last, first
            w1 = last[0]-first[0]
            w2 = last[1]-first[1]-r*w1

            def test(t, freeze):
                p, q, start, end = endpoints(t)
                if direction == -1:
                    start, end = end, start
                if freeze:
                    end = start[0]+w1, start[1]+r*w1+w2
                return value(*end, p, q)

            grad = (2*(px+1)*last[0]+last[1]+1, last[0]+2*(py-1)*last[1]+px)
            total = derivative(lambda t: test(t, False))
            coefficients = derivative(lambda t: test(t, True))
            assert total-coefficients == -direction*dot(grad, (da+du*z, db+dv*z))
            count += 1
    return count


def center():
    """允许末项为零的射线，核对同时减中心后的系数界。"""
    rays = [(3, 1, 4, 1), (2, 3, 9, 2), (1, 2, 1, 0)]
    count = 0
    for nums in ((1, 1, 2), (3, 7, 5), (6, 1, 10)):
        coeffs = [Q(z, nums[0]+2*nums[1]) for z in nums]
        z = [dot(coeffs, col) for col in zip(*rays)]
        i = max(range(3), key=lambda j: coeffs[j]*rays[j][-1])
        chosen = [Q(x, rays[i][-1]) for x in rays[i]]
        changes = [[a*(v-s*row[-1]) for v, s in zip(row, chosen)]
                   for row, a in zip(rays, coeffs)]
        assert all(x+sum(delta) == y for x, y, delta in zip(chosen, z, zip(*changes)))
        for t in product(range(-2, 3), repeat=4):
            if min(dot(t, r) for r in rays) < 0:
                continue
            for w in changes:
                assert not w[-1]
                assert abs(dot(t, w)) <= 4*dot(t, z)
                count += 1
    return count


def apply_field(poly, field):
    """两个变量的非交换向量场，系数为单项式。"""
    dx, dy, i = field
    new = {}
    for (a, b), c in poly.items():
        k = (a, b)[i]
        if not k:
            continue
        pos = a+dx-(i == 0), b+dy-(i == 1)
        new[pos] = new.get(pos, Q(0))+k*c
    return new


def jets():
    """对倒数与被除数分给互补子字，保留各字原次序。"""
    powers = {(2, 1): Q(1), (0, 3): Q(-1), (4, 0): Q(3)}
    h = (1, 1)
    quotient = {(a-h[0], b-h[1]): c for (a, b), c in powers.items()}
    fields = [(1, 0, 1), (0, 2, 0), (2, 0, 1), (1, 2, 0), (2, 3, 1)]
    point = Q(2, 7), Q(3, 5)

    def evaluate(poly, word):
        for index in word:
            poly = apply_field(poly, fields[index])
        return sum(c*point[0]**a*point[1]**b for (a, b), c in poly.items())

    count = 0
    assert evaluate(powers, [0, 1]) != evaluate(powers, [1, 0])
    for n in range(1, 6):
        for word in combinations(range(len(fields)), n):
            value = Q(0)
            for flags in product((0, 1), repeat=n):
                left = [i for i, flag in zip(word, flags) if flag]
                right = [i for i, flag in zip(word, flags) if not flag]
                value += evaluate(powers, left)*evaluate({(-1, -1): Q(1)}, right)
                count += 1
            assert value == evaluate(quotient, word)
    return count


def first_row():
    """在可见主项各异的变化体中，直接插值检验只固定第一行的做法。"""
    count = 0
    for m in range(2, 10):
        for size in range(1, m):
            # 取低项的指数为 size，插在全部已选列之后。
            nodes = [Q(1000)**(-k) for k in range(size, 0, -1)]
            # 高项是次数小于 size 的多项式，低项是 t 的 size 次方。
            coeffs = [Q(1)]
            for x in nodes:
                v = [Q(0)]*(len(coeffs)+1)
                for k, c in enumerate(coeffs):
                    v[k] -= x*c
                    v[k+1] += c
                coeffs = v
            for t in nodes:
                assert sum(c*t**k for k, c in enumerate(coeffs)) == 0
                assert t**size < t**(size-1)
            assert sum(abs(c) for c in coeffs[:-1]) < Q(1, 100)
            assert abs(sum(coeffs)) < 2
            count += 1
    return count


if __name__ == "__main__":
    print(f"有限多项式同时避零 {simultaneous()} 组。")
    print(f"非正交锥的对数微分 {cone()} 项，含零号。")
    print(f"双向平移中同时改变两个矩阵 {translation()} 组。")
    print(f"只固定第一行的消元与插值 {first_row()} 组。")
    print(f"不齐次中心与零末项射线共核对 {center()} 项。")
    print(f"非交换有序微分的互补子字核对 {jets()} 项。")
