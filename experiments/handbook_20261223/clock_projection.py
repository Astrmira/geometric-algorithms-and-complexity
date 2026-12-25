"""复核向量表压缩、七种移位值和只扣一个平方项的几何投影。"""

from fractions import Fraction as Q
from itertools import product
from math import gcd
from random import Random


def codes(a, b, c, z, t):
    return b+c+z-a, b+c+z-2*a+t


def slots(a, b, c, z, t):
    return a, 2*a-t, b, c, 2*c-t, z, t


def check_congruences():
    total = 0
    for p in range(2, 92):
        for d in range(-9, 10):
            if not d:
                continue
            counts = [0] * p
            for x in range(p):
                counts[(d*x) % p] += 1
            assert max(counts) == gcd(abs(d), p) <= abs(d)
            total += 1
    return total


def check_projection():
    # 第一轴给出和及公平比特，第二轴保留标记词，末轴只在负号列上移动。
    records = []
    for j, r, bit, alpha in product(range(-5, 6), range(3), (0, 1), range(3)):
        k = tuple((j+i)//3 for i in range(3))
        top = (0, 2*k[0], 2*k[1]+bit, 2*k[2], 0)
        center = tuple((2*int(i == r),)*3 + (2, 2*int(i == r)) for i in range(3))
        entries = (top, *center, (-alpha, 0, 0, 0, 0))
        delta = tuple(2*int(i == r) for i in range(3))
        shifts = tuple((2*u, *delta, v) for u, v in product(range(-2, 3), range(3)))
        records.append((entries, shifts))
    expected = list(zip(*(tuple(zip(*(codes(*row) for row in x))) for x, _ in records)))
    assert all(len(set(v)) == len(records) for v in expected)
    p = 64*len(records)*16
    ran = Random(1507)
    checked = removed = 0
    for case in range(33):
        weight = tuple(ran.randrange(p) for _ in range(5))
        if case == 30:
            # 两种标记给出相同输出，但每行的位移仍互异。
            weight = (weight[0], weight[1], weight[1], weight[3], weight[4])
        if case == 31:
            # 末轴被压成零，行内的三个选择重合。
            weight = (*weight[:4], 0)
        if case == 32:
            # 末轴在第二个码里出现双倍，造出只在第二个码上的冲突。
            weight = (*weight[:4], p//4)

        def image(u):
            return sum(i*j for i, j in zip(weight, u, strict=True)) % p

        taken = [set(), set()]
        drop = 0
        for i, (entries, shifts) in enumerate(records):
            a, b, c, z, t = (image(vec) for vec in zip(*entries))
            a -= p
            assert a < t
            f, g = codes(a, b, c, z, t)
            fc = image(expected[0][i])
            gc = image(expected[1][i])
            assert f % p == fc and g % p == gc
            out = tuple(image(u) for u in shifts)
            if len(set(out)) < len(out) or fc in taken[0] or gc in taken[1]:
                drop += 1
                continue
            taken[0].add(fc)
            taken[1].add(gc)
            old = tuple(zip(*(slots(*e) for e in entries)))
            new = slots(a, b, c, z, t)
            assert tuple(z0 % p for z0 in new) == tuple(map(image, old))
            for shift, val in zip(shifts, out, strict=True):
                for base, lifted in zip(old, new, strict=True):
                    assert (lifted-val) % p == image(tuple(x-y for x, y in zip(base, shift)))
                    checked += 1
        removed += drop
        if case == 31:
            assert drop == len(records)
        elif case in (30, 32):
            assert 3*drop == len(records)
        else:
            assert 2*drop < len(records)
    return checked, removed


def check_geometry():
    # 使用较小幂，所有表达式都以精确分数计算。
    ran = Random(1508)
    count = 0
    for h in (2, 3):
        base = 2**32
        for ell, i, j, k in product(range(h), repeat=4):
            for _ in range(2):
                t, b, c, z = (ran.randrange(-2, 3) for _ in range(4))
                a = t - ran.randrange(1, 3)
                theta = Q(1, 4**ran.randrange(1, 6))
                coeff = base**(4*h+ell)+base**i+base**(h+j)+base**(2*h+k)
                av = coeff*Q(4)**a + Q(4)**(2*t-a)*theta/base
                bv = Q(4)**b/base**(16*h*h*(j+2))
                cv = Q(4)**c/base**(16*h*(i+1))
                zv = Q(4)**z/base**(16*h**3*(k+1))
                tv = Q(4)**t
                s, w = av+bv+cv, (av**2-cv**2)/tv
                q1, q2 = -tv*zv, -(av-bv-cv)*zv
                det = s*q2-w*q1
                assert det == (2*bv*cv+bv*bv)*zv
                assert 0 < bv < cv
                gap = av/tv - w/s
                assert 0 < gap <= (bv+cv)/tv
                e = i+h*j+h*h*k
                omega = 16*h*(1+2*h+h*h+e)+4*h+ell
                f, _ = codes(a, b, c, z, t)
                scale = Q(4)**f/base**omega
                assert scale/2 < det/s < 4*scale
                count += 1
    return count


if __name__ == "__main__":
    print("合数与素数下的单变量同余核验", check_congruences())
    print("压缩后逐项移位核验、因冲突删除的记录", *check_projection())
    print("只扣一个平方的行列式、斜率及高度核验", check_geometry())
