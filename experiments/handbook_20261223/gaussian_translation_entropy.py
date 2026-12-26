"""用有理区间核验高斯平移参数，并复核小素数上的两列秩计数。"""

from fractions import Fraction as Q
from itertools import permutations, product

from position_entropy import linear, log_bounds, SCALE


def log2_interval(x):
    assert x > 0
    a, b = log_bounds(x.numerator)
    c, d = log_bounds(x.denominator)
    return Q(a-d, SCALE), Q(b-c, SCALE)


def check_gaussian():
    rho, alpha, z = Q(54089, 100000), Q(24538, 100000), Q(98869, 100000)
    assert 0 < rho < 1 and z > 0
    det = (1-rho)**2*(1+2*rho)
    w = (1-rho)**2/3
    u = z + 3*(1+2*rho)*alpha**2
    y = 1+u-2*alpha*(1+2*rho)
    q = 4+u-4*alpha*(1+2*rho)
    assert 0 < q < 4*y
    print("平移方差、差值方差、平方项方差、方差余量", u, y, q, 4*y-q)
    ld, lw, lu, ly, lz = map(log2_interval, (det, w, u, y, z))
    tc = linear((-Q(1, 2), ld))
    h = linear((Q(1, 2), lz), (-Q(1, 4), lw))
    p = linear((Q(1, 2), lu), (-Q(1, 4), lw))
    v = linear((Q(2, 3), p), (-Q(1, 2), ly))
    top, bottom = linear((1, tc), (2, p)), linear((1, h), (1, v))
    assert min(t[0] for t in (tc, h, p, v, top, bottom)) > 0
    ratio = top[0]/bottom[1], top[1]/bottom[0]
    beta = Q(19400752628, 10**10)
    assert ratio[1] < beta
    slack = linear((beta, bottom), (-1, top))
    assert slack[0] > 0
    for label, (low, high) in (
        ("三列边缘熵和减联合熵", tc), ("剩余条件熵", h), ("剩余平移熵", p),
        ("补入量", v), ("分子", top), ("分母", bottom), ("指数", ratio),
        ("严格余量", slack),
    ):
        a, b = low*10**11//1, -((-high*10**11)//1)
        assert 0 <= b-a <= 3
        print(label, "乘一千亿向外取整", a, b)


def check_rank():
    """在模常向量的商空间中找基，另枚举短差向量的一行碰撞。"""
    for q in (5, 7, 11, 13, 17, 19, 23):
        count = 0
        for a, b in product(range(q), repeat=2):
            if a == b == 0:
                continue
            rows = [(x-z, y-z) for x, y, z in permutations((a, 0, b))]
            assert any((x*v-y*u) % q for x, y in rows for u, v in rows)
            count += 1
        assert count == q*q-1
    print("七个素数下所有非零二列组合均有两种排列构成基")
    for q in (5, 7):
        by_rank = [0]*3
        for a, b, c, d in product(range(q), repeat=4):
            rank = 2 if (a*d-b*c) % q else int(bool(a or b or c or d))
            by_rank[rank] += 1
            hits = sum((a*i+b*j) % q == (c*i+d*j) % q == 0
                       for i, j in product(range(q), repeat=2))
            assert hits == q**(2-rank)
        print("素数", q, "按秩核对的一行碰撞例数", *by_rank)


if __name__ == "__main__":
    check_gaussian()
    check_rank()
