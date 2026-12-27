"""用有理矩阵核验差分行列式的系数、七块二次型消元与高斯权参数。"""
from fractions import Fraction as Q
from math import log, prod
from random import Random
from optimal_gaussian_and_gram_shells import Box, bracket, parameters, objective, log as ln


def constants():
    """直接用整个矩形，保留标量化后至少千分之二十七的差额。"""
    beta = Box("1.94007", "1.94008")
    tau = Box("0.5414", "0.5415")
    l, r, k, c, *_ = parameters(beta, tau)
    assert (r-tau/2).l > 0 and (l-k).l > 0
    assert (2*r-1+tau).l > 0 and (2*k-tau).l > 0
    assert (k*r-l*tau/2).l > 0

    def profile(s):
        b = r-tau*s/2
        e = l-k*s
        val = b*ln(b)+e*ln(e)-(b+e)*ln(b+e)
        slope = -k*ln(e/(b+e))-tau/2*ln(b/(b+e))
        return val, slope

    value, derivative = profile(Q(2, 3))
    upper = 9*(profile(1)[0]-value-derivative/3)
    assert upper.h < Q("0.204")
    assert (3*k/8).l > Q("0.231")
    print("余项系数小于 0.204，行列式扣减系数大于 0.231，差额超过 0.027。")
    for label in ("1.94007", "1.94007526274942999305", "1.94007526274942999306", "1.94008"):
        tau = bracket(Q(label))
        beta = Box(label)
        l, r, k, c, d, q, *_ = parameters(beta, tau)
        base = (2*c*ln(c) + beta*ln(beta) - 3*r*ln(r) - 3*l*ln(l) - 2*r*ln(2*r))
        val = (base + (1-tau)*ln(1-tau) + tau*ln(tau)
               + (2*r-1+tau)*ln(d) + (2*k-tau)*ln(1-d)
               - k*ln(3) + 3*profile(Q(2, 3))[0])
        assert (val-objective(beta, tau)).l <= 0 <= (val-objective(beta, tau)).h
        assert (val-objective(beta, tau)).h < Q(1, 10**23)
        assert (val-objective(beta, tau)).l > -Q(1, 10**23)
        assert (d/(1-tau)-(1-d)*(1-q)/tau).l <= 0 <= (d/(1-tau)-(1-d)*(1-q)/tau).h
        if Q(label) < Q("1.94007526274942999306"):
            assert val.h < 0
        else:
            assert val.l > 0
    print("四组标量最优值与矩阵公式相容，临界值两侧符号通过有理区间核验。")


def eye(n):
    return [[Q(i == j) for j in range(n)] for i in range(n)]


def diag(values):
    return [[v if j == i else Q(0) for j in range(len(values))] for i, v in enumerate(values)]


def transpose(a):
    return list(map(list, zip(*a)))


def mul(a, b):
    columns = transpose(b)
    assert len(a[0]) == len(b)
    return [[sum(x*y for x, y in zip(row, col)) for col in columns] for row in a]


def scale(t, a):
    return [[t*v for v in row] for row in a]


def add(*args):
    return [[sum(vals) for vals in zip(*rows)] for rows in zip(*args)]


def block(*rows):
    return [sum(cols, []) for row in rows for cols in zip(*row)]


def inverse(a):
    """所用主元矩阵正定，行列式另允许换行。"""
    n = len(a)
    b = [row[:] + part for row, part in zip(a, eye(n))]
    for i in range(n):
        assert b[i][i] != 0
        b[i] = [v/b[i][i] for v in b[i]]
        for j in range(n):
            if i != j:
                b[j] = [v-b[j][i]*w for v, w in zip(b[j], b[i])]
    return [row[n:] for row in b]


def det(a):
    b = [row[:] for row in a]
    value = Q(1)
    for i in range(len(b)):
        if not b[i][i]:
            j = next((j for j in range(i+1, len(b)) if b[j][i]), None)
            if j is None:
                return Q(0)
            b[i], b[j] = b[j], b[i]
            value = -value
        value *= b[i][i]
        for j in range(i+1, len(b)):
            coeff = b[j][i]/b[i][i]
            if coeff:
                b[j] = [v-coeff*w for v, w in zip(b[j], b[i])]
    return value


def sandwich(a, b):
    return mul(mul(a, b), transpose(a))


def gram(a):
    return mul(a, transpose(a))


def contrast(matrices):
    a, b, c = matrices
    return block([add(a, c), c], [c, add(b, c)])


def random_blocks(m, rng):
    """用至少与维数一样多的有理反射，确保非对角块有机会满秩。"""
    for _ in range(64):
        u = eye(3*m)[:m]
        for _ in range(m+2):
            x = [[Q(rng.choice((-3, -2, -1, 1, 2, 3)))] for _ in range(3*m)]
            h = add(eye(3*m), scale(-2/sum(a[0]**2 for a in x), gram(x)))
            u = mul(u, h)
        blocks = [[row[i*m:(i+1)*m] for row in u] for i in range(3)]
        if all(det(a) for a in blocks):
            assert gram(u) == eye(m)
            return blocks
    raise AssertionError("有理反射未产生三个可逆方块")


def check_matrix(m, rng):
    u = random_blocks(m, rng)
    p = [gram(b) for b in u]
    identity = eye(m)
    zero = scale(0, identity)
    assert add(*p) == identity
    a = contrast(p)
    matrix = block([scale(2, identity), scale(-1, identity)],
                   [scale(-1, identity), scale(2, identity)])
    g = add(mul(matrix, a), scale(-1, eye(2*m)))
    assert det(add(eye(2*m), g)) == 3**m * det(a)
    for s in (Q(1), Q(1, 3)):
        assert det(add(eye(2*m), scale(s, g))) == det(add(eye(2*m), scale(-s, g)))
    g2 = mul(g, g)
    tr = sum(g2[i][i] for i in range(2*m))
    delta = sum((x-y/3)**2 for b in p for row, alt in zip(b, identity) for x, y in zip(row, alt))
    column = sum((sum(x*x for x in col)-Q(1, 3))**2 for b in u for col in transpose(b))
    assert tr == 3*delta and delta >= column
    assert log(3**m*det(a)) <= -1.5*float(delta)+1.e-11

    # 取 D 为单位阵的四分之三，各 B 的和为其余四分之一。
    ds = scale(Q(3, 4), identity)
    bs = [scale(Q(1, 4), b) for b in p]
    q = [[Q(rng.randint(1, 8), 9) for _ in range(m)] for _ in range(3)]
    hs = [scale(Q(1, 4), sandwich(b, diag([1/x for x in z]))) for b, z in zip(u, q)]
    neg = [scale(-1, b) for b in bs]
    full = block([hs[0], zero, zero, neg[0]], [zero, hs[1], zero, neg[1]],
                 [zero, zero, hs[2], neg[2]], [*neg, identity])
    residual = add(identity, *[scale(-1, sandwich(b, inverse(h))) for b, h in zip(bs, hs)])
    second = add(ds, *[scale(Q(1, 4), sandwich(b, diag([1-x for x in z]))) for b, z in zip(u, q)])
    assert residual == second
    assert det(full) == det(residual)*prod(det(h) for h in hs)
    sub = block([identity, zero, scale(-1, identity), zero],
                [zero, identity, scale(-1, identity), zero], [zero, zero, zero, identity])
    cross = block([add(bs[2], neg[0])], [add(bs[2], neg[1])])
    restricted = sandwich(sub, full)
    assert det(restricted) == det(add(contrast(hs), scale(-1, gram(cross))))
    assert det(restricted) <= det(contrast(hs))
    return mul(p[0], p[1]) != mul(p[1], p[0])


def main():
    constants()
    rng = Random(1798)
    tests = [check_matrix(m, rng) for m in range(1, 5) for _ in range(5)]
    assert sum(tests) >= 10
    print("差分行列式、迹恒等式与两种消元核验通过，方块组数", len(tests),
          "其中前两块的自乘矩阵不交换的组数", sum(tests))


if __name__ == "__main__":
    main()
