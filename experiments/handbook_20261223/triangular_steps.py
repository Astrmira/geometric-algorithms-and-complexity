"""核验三角形方程列表的逆序降幂、公共乘子和专门化后的隐式关系。"""

from fractions import Fraction as F
from itertools import product
from math import comb
from random import Random


def budget():
    checks = 0
    for count in range(7):
        for degrees in product(range(1, 5), repeat=count):
            span = 1
            for degree in degrees:
                span *= degree+1
            e = 8*span*span
            n = e
            cost = 0
            leftover = 1
            for degree in reversed(degrees):
                cost += n
                n *= degree+1
                leftover *= degree
            assert n == e*span and cost <= n
            rank = (n+1)*leftover
            assert rank < comb(e+2, 2)
            assert rank*n+e <= 100*span**7
            assert rank*n+(rank+1)*(rank+1).bit_length() <= 200*span**7
            checks += 1
    return checks


def power(poly, y):
    return sum(c*y**i for i, c in enumerate(poly))


def common_factor():
    rng = Random(1500)
    checks = dropped = multiple = 0
    for deg, trial in product(range(1, 6), range(10)):
        value = F(rng.randrange(-5, 6), 7)
        coeff = [rng.choice([-15, -2, 3, 18])]
        for j in range(deg):
            # 保留选定的根，并穿插重复的根。
            root = value if j == 0 or trial % 2 else F(j, 11)
            coeff = [a-b*root for a, b in zip([0]+coeff, coeff+[0])]
        if deg > 1 and trial % 2:
            assert power([i*c for i, c in enumerate(coeff)][1:], value) == 0
            multiple += 1
        if trial % 3:
            coeff += [0, 0]
            dropped += 1
        while coeff[-1] == 0:
            coeff.pop()
        a = coeff[-1]
        cap = 14
        for j in range(cap+1):
            v = [F(0)]*j+[F(1)]
            for _ in range(cap):
                out = [F(0)]*max(deg, len(v)-1)
                for k, b in enumerate(v):
                    if k < deg:
                        out[k] += a*b
                    else:
                        for l, w in enumerate(coeff[:-1]):
                            out[k-deg+l] -= b*w
                v = out
            assert len(v) == deg
            assert power(v, value) == a**cap*value**j
            checks += 1
    return checks, dropped, multiple


def multiply(p, q):
    res = [0]*(len(p)+len(q)-1)
    for j, a in enumerate(p):
        for k, b in enumerate(q):
            res[j+k] += a*b
    return res


def repeated(p, count):
    res = [1]
    for _ in range(count):
        res = multiply(res, p)
    return res


def det(a):
    if not a:
        return 1
    return sum((-1)**j*v*det([r[:j]+r[j+1:] for r in a[1:]])
               for j, v in enumerate(a[0]) if v)


def minor_relation():
    # x=t，y=(z t^2+a)/(t+b)。当 a=-zb^2 时发生秩下降。
    from itertools import combinations
    tests = singular = 0
    for z, b, a in product([-3, 1, 2], [-2, 1], range(-12, 13)):
        columns = []
        terms = [(j, k) for k in range(3) for j in range(3-k)]
        for j, k in terms:
            vec = multiply([0]*j+[1], repeated([a, 0, z], k))
            vec = multiply(vec, repeated([b, 1], 2-k))
            columns.append(vec+[0]*(5-len(vec)))
        mat = [list(row) for row in zip(*columns)]
        for rank in range(5, 0, -1):
            nz = next(((rows, cs) for rows in combinations(range(5), rank)
                       for cs in combinations(range(6), rank)
                       if det([[mat[i][j] for j in cs] for i in rows])), None)
            if nz is not None:
                break
        assert rank == (3 if a == -z*b*b else 5)
        singular += rank == 3
        rows, selected = nz
        cs = list(selected)+[min(set(range(6))-set(selected))]
        weights = [(-1)**k * det([[mat[i][j] for j in cs[:k]+cs[k+1:]]
                                  for i in rows]) for k in range(rank+1)]
        assert weights[-1]
        assert all(sum(w*row[j] for w, j in zip(weights, cs)) == 0 for row in mat)
        for t in (F(0), F(1, 3), F(4, 5), F(-7, 9)):
            y = (z*t*t+a)/(t+b)
            assert sum(w*t**terms[j][0]*y**terms[j][1] for w, j in zip(weights, cs)) == 0
            tests += 1
    return tests, singular


if __name__ == "__main__":
    print("次数乘积、剩余项数和系数预算", budget())
    print("统一降幂、专门化降次、重根", *common_factor())
    print("射影曲线的秩子式关系、降秩次数", *minor_relation())
