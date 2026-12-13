"""Exact checks of the compressed diagonal switches in notes 96 and 97."""
from fractions import Fraction as F
from itertools import product
from math import isqrt
from verify_diagonal_switches import check_navigation, digit, hit, integers, labels, xx
from verify_navigation_blocks import D, H, RADIUS, RHO, SIZE, WORDS, frame, partition, require


def features(t, k, end):
    base = 16**(12*k)
    return (sum((F(digit(t, j), base**j) for j in range(end)), F(0)),
            sum((F(digit(t, j)*16**j, base**(2*j)) for j in range(end)), F(0)))


def label(row, k):
    i, s, t = row
    M = 16**k
    r = 16**i
    d, lam = F(1, M**(12*i)), F(1, 2*M**8)
    u = xx(s << (i+1), k, i+1)
    v, w = features(t, k, i)
    a, b = lam*d*d, lam*d*r
    Y = v-b*u/2
    L = lam*w-2*a*u
    G = d*d+a*(r*r-u*u)+b*b*u*u/4
    require(G > 0, "normal coefficient")
    return Y, L, G


def query(x, t, k):
    y, w = features(t, k, k)
    return y, y*y-F(x, 2*16**(8*k))*w


def power(k, width, copies):
    M = 16**k
    h, q = F(1, M**(20*k)), F(1, M**4)
    data, lin = {}, {}
    for a in range(copies):
        for row in labels(k, width, False):
            Y, L, G = label(row, k)
            site = [h*h*Y*int(i == a) for i in range(copies)]
            site.extend(-h**3/2*int(i == a) for i in range(1, copies))
            site.extend((-h**4*L/(2*q), h**4*G/2))
            data[a, row] = integers(site)
            lin[a, row] = Y, L, G
    require(len(set(data.values())) == len(data), "coincident labels")
    checks = 0
    for s in range(width):
        x = xx(s, k)
        for ts in product(range(2**k), repeat=copies):
            ys, zs = zip(*(query(x, t, k) for t in ts))
            center = [h*h*y for y in ys]+[h*(z-zs[0]) for z in zs[1:]]+[q*x]
            z2 = 1+h**4*zs[0]-sum(v*v for v in center)
            scale = h.denominator**6
            normal = F(isqrt(z2.numerator*scale**2//z2.denominator), scale)
            f, b = integers([*center, normal])
            require(16*(sum(v*v for v in b[:-1])+(b[-1]-f)**2) < f*f, "common center")
            for (a, row), (e, v) in data.items():
                expect = hit(row, s, ts[a])
                p = sum((i*f-j*e)**2 for i, j in zip(v, b, strict=True))-(e*f)**2
                Y, L, G = lin[a, row]
                val = Y*Y-2*Y*ys[a]+zs[a]+L*x-G+G*(q*x)**2/2
                margin = F(16**(2*row[0]), 4*M**(8+24*row[0]))
                require(abs(val) > margin and (val < 0) == expect, "linear margin")
                require(p != 0 and (p < 0) == expect, "unit power")
                checks += 1
    return checks


def navigation():
    k = 2
    n, M, C = 2**k, 16**k, 16**(12*k*k)
    eta = F(1, D**40*H**4*C**2)
    scale = D**120*H**12*C**10
    step = 1 << (scale.bit_length()+16)
    groups = list(zip(*(partition(col, H) for col in zip(*WORDS[:4]))))
    words = [(a, b, b) for a, b in groups]
    data, queries = {}, {}
    for l, parts in enumerate(zip(*groups)):
        for part, a, row in product(set(parts), range(SIZE[l]), labels(k, n, False)):
            Y, L, G = label(row, k)
            p = [(-1+eta**2*(G-Y*Y))/RHO, -eta**2*L*M/RHO,
                 -eta**2*G/(2*M**6)/RHO]
            for j, size in enumerate(SIZE):
                if l == j:
                    v = [0]*(2*size)
                    v[2*a:2*a+2] = [eta*2*Y, -eta]
                    p += frame(j, part, 1/RADIUS[j], v)
                else:
                    p += [0]*(2*size+1)
            data[sum(SIZE[:l])+a, part, row] = tuple(round(x*step) for x in p)
    for i, group in enumerate(groups):
        for s in range(n):
            x = xx(s, k)
            X = F(x, M)
            for ts in product(range(n), repeat=sum(SIZE)):
                p = [RHO, RHO*X, RHO*X*X]
                for j, size in enumerate(SIZE):
                    row = ts[sum(SIZE[:j]):sum(SIZE[:j+1])]
                    v = [eta*v for t in row for v in query(x, t, k)]
                    p += frame(j, group[j], RADIUS[j], v)
                queries[i, s, ts] = tuple(round(a*scale*step) for a in p)
    check_navigation(data, queries, words)


if __name__ == "__main__":
    navigation()
    for p in ((2, 4, 1), (3, 8, 1), (4, 12, 1), (5, 32, 1), (3, 8, 2), (2, 4, 3)):
        print(p, power(*p))
