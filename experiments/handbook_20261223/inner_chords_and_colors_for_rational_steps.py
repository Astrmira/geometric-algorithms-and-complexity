"""核验等差行的两条弦、周期抽取、分母不一的余数着色与宽区间计数。"""

from fractions import Fraction as F
from itertools import product
from math import prod


def residue(x, p):
    """取模去掉分母的完整 p 幂，所得同余在同一陪集上保持差值。"""
    d, pp = x.denominator, 1
    while d % p == 0:
        d //= p
        pp *= p
    t = F((x.numerator * pow(d, -1, pp)) % pp, pp)
    u = x - t
    assert u.denominator % p
    return u.numerator * pow(u.denominator, -1, p) % p


def nested_chords():
    n = 0
    for c in (1, 2, 3, 7, 29):
        ell = 128 * c
        for q in (64 * ell, 67 * ell + 13, 127 * ell - 1, 513 * ell + 7):
            m = q // (16 * ell)
            assert m >= 4 and (q + 3 * ell) // (4 * ell) - 2 >= m
            assert c * ((q + ell - 1) // ell) ** 2 * 256 < q * q // c
            assert 512 * (q // 8) ** 2 > q * q
            for shift in range(m):
                for sign in (-1, 1):
                    # 两个极端子集的内外弦分别在所选点的下方和上方，凹行翻转符号。
                    pos = q // 2 + shift
                    for a, b in ((1, 3), (2, 1), (7, 9)):
                        scale = F(a, b)
                        power = F(2) ** (a.bit_length() - b.bit_length())
                        if power > scale:
                            power /= 2
                        assert power <= scale < 2 * power
                        mark = sign * power * q**2 / (512 * c)
                        def gap(i, j):
                            value = F((j-pos)*i*i+(pos-i)*j*j, j-i)
                            return sign * scale * (value-pos*pos)
                        assert sign * gap(pos-m-1, pos+m) < sign * mark
                        assert sign * mark < sign * gap(1, q)
                        n += 1
    return n


def periodic():
    n = 0
    for m in (4, 6, 9):
        period = 4 * (m-1)
        for steps in product((4, 5, 7), repeat=m-1):
            x = [0]
            for step in steps:
                x.append(x[-1]+step)
            chosen = {(u+a) % period for u in x for a in range(8)}
            assert len(chosen) == period
            n += 1
    return n


def colors():
    q = 120
    k = 4 * q**2
    primes = (11, 13, 17, 19, 23, 29, 31, 37, 41, 43)
    assert prod(primes) > 8 * q**5
    a = (F(10**66, 7), F(1, 9)-F(10**66, 7), F(-5, 11))
    z = [round(k*t) for t in a]
    bad = set()
    n = 0
    for x, y, d in product(range(5, q+1, 4), range(-q, q+1, 11), (1, 7, 11, 13, 23, 26, 82)):
        w = (x, x, y)
        value = sum(v*b for v, b in zip(a, w))
        if not d <= abs(value) <= q * d:
            continue
        j = sum(v*b for v, b in zip(z, w))
        assert abs(j-k*value) <= F(k, 8)
        assert 0 < abs(j*d) <= 8 * q**5
        good = [p for p in primes if j*d % p]
        assert good
        bad.update(set(primes)-set(good))
        p = good[n % len(good)]
        start = F(-231, p*p*17)
        r = [residue(start+F(t*j, d), p) for t in range(p+1)]
        assert len(set(r[:-1])) == p and r[0] == r[-1]
        assert all((v-u-j*pow(d, -1, p)) % p == 0 for u, v in zip(r, r[1:]))
        n += 1
    assert set(primes) == bad
    return n


def intervals():
    n = 0
    for q in (4, 7, 10, 17):
        v = [(i,j,k) for i,j,k in product(range(-q,q+1), repeat=3) if i or j or k]
        x = q**130
        for matrix, h in ((lambda a,b,c: a*x*x-b*x+c, 3),
                          (lambda a,b,c: a**3*x*x+b*c*c*x-a*b*c, 10)):
            m = q**10
            assert m*m > 1+4*h*m*q**3
            starts = []
            for t in sorted(abs(matrix(*e)) for e in v):
                if t and (not starts or t > m*starts[-1]):
                    starts.append(t)
            assert 1 < len(starts) < 2*h
            n += len(v)
    return n


if __name__ == "__main__":
    print("内外弦及竖向位移核验通过，项数", nested_chords())
    print("横向格点覆盖核验通过，段数", periodic())
    print("逐素数着色、非整起点和坏素数核验通过，行数", colors())
    print("整数单项式宽区间核验通过，读数", intervals())
