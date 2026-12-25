"""精确核对 1493 至 1495 的切口、不同参数曲线和齐次单项式消元。"""
from fractions import Fraction as Q
from itertools import product
from random import Random


def multiply(a, b):
    w = [0]*(len(a)+len(b)-1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            w[i+j] += x*y
    return w


def evaluate(a, x):
    w = 0
    for c in reversed(a):
        w = x*w + c
    return w


def relation(cols):
    # 求出一条非平凡线性关系，在选定主元后固定一个自由变量。
    mat = [list(map(Q, row)) for row in zip(*cols)]
    pivots = []
    for j in range(len(cols)):
        i = len(pivots)
        k = next((k for k in range(i, len(mat)) if mat[k][j]), None)
        if k is None:
            continue
        mat[i], mat[k] = mat[k], mat[i]
        mat[i] = [x/mat[i][j] for x in mat[i]]
        for k in range(len(mat)):
            if k != i and mat[k][j]:
                mat[k] = [x-mat[k][j]*y for x, y in zip(mat[k], mat[i])]
        pivots.append(j)
    z = next(i for i in range(len(cols)) if i not in pivots)
    out = [Q(0)]*len(cols)
    out[z] = Q(1)
    for k, j in enumerate(pivots):
        out[j] = -mat[k][z]
    assert all(sum(x*y for x, y in zip(row, out)) == 0 for row in zip(*cols))
    return out


def check_curve(coords, e):
    # 把三条线性函数已经代入后的结果看成三个一元多项式。
    terms = []
    for i in range(e+1):
        for j in range(e-i+1):
            term = [1]
            for index, power in enumerate((i, j, e-i-j)):
                for _ in range(power):
                    term = multiply(term, coords[index])
            terms.append((i, j, term))
    assert len(terms) > len(terms[0][-1])
    c = relation([t[-1] for t in terms])
    count = 0
    for t in (Q(1, 7), Q(1, 2**173), Q(1), Q(2**987, 5)):
        u, l, v = (evaluate(a, t) for a in coords)
        assert min(u, l, v) > 0
        a = [w*(u/v)**i*(l/v)**j for w, (i, j, _) in zip(c, terms)]
        assert sum(a) == 0
        i, j = sorted(range(len(a)), key=lambda s: abs(a[s]), reverse=True)[:2]
        assert 0 < abs(a[j]) <= abs(a[i]) <= (len(a)-1)*abs(a[j])
        r, s = terms[i][0]-terms[j][0], terms[i][1]-terms[j][1]
        assert r or s
        assert abs((u/v)**r*(l/v)**s * c[i]/c[j]) == abs(a[i]/a[j])
        count += 1
    return count


def algebraic_reduction(d, m, e, coeff, value):
    # 在固定参数处对关系式求余，忽略已经消失的最高次项。
    while not coeff[-1]:
        coeff.pop()
    assert len(coeff) == d+1
    assert not evaluate(coeff, value)
    tail = [0]*(m+1)
    tail[-1] = 1
    for _ in range(e):
        new = [0]*max(len(tail), d)
        for i, w in enumerate(tail):
            if i < d:
                new[i] += coeff[d]*w
            else:
                for j in range(d):
                    new[i-d+j] -= coeff[j]*w
        tail = new
    assert not any(tail[d:])
    assert evaluate(tail, value) == coeff[d]**e * value**m
    return tail[:d]


def large_gaps():
    tested = 0
    for e in (1, 11, 2**91):
        pts = [i*(32*e+1) for i in range(7)]
        for d in (Q(1, 9), Q(1), Q(9, 2)):
            for anchor in (-100*e, 0, 2**203):
                for error, low, high, w in product((-e, 0, e), (-e, e), (-e, e),
                                                    (Q(0), Q(2, 7), Q(1))):
                    left = Q(pts[0]-anchor+error, d)
                    a = Q(pts[2]+1-anchor+low, d)
                    b = Q(pts[4]-1-anchor+high, d)
                    z = d*((1-w)*a+w*b-left)
                    assert pts[1] < pts[0]+z < pts[5]
                    tested += 1
        for ea, eb, ec in product((-2*e, 2*e), repeat=3):
            for a in (pts[0], pts[0]-2**234):
                for t in (pts[2]+1+eb, pts[4]-1+ec):
                    assert pts[1] < a + t - (a+ea) < pts[5]
                    tested += 1
    return tested


def main():
    rng = Random(1495)
    cases = 0
    for d in (1, 2, 3, 4):
        for _ in range(7):
            coords = [[rng.randint(1, 51) for _ in range(d+1)] for __ in range(3)]
            cases += check_curve(coords, 2*d)
        a = [1]*(d+1)
        cases += check_curve([a, [3*x for x in a], a], 2*d)
    print("不同次数和退化曲线的消元及首两项比较", cases)
    cases = 0
    for d in (1, 2, 3, 4):
        for e in (5, 8, 13):
            for value in (Q(-11, 5), Q(0), Q(1, 2**67), Q(19)):
                # 人为加入高重根，并在尾端加入代入参数后消失的两项。
                coeff = [3]
                for _ in range(d):
                    coeff = multiply(coeff, [-value.numerator, value.denominator])
                for m in range(e+1):
                    algebraic_reduction(d, m, e, coeff+[0, 0], value)
                    cases += 1
    print("共同分母和重根求余", cases)
    print("大增量切口的两种门槛", large_gaps())


if __name__ == "__main__":
    main()
