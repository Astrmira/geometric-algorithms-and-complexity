"""检查相位同步、有限域投影、两位置读出和小式整除。"""
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random


def harmonic():
    # 核的常数项等于等和序列对数，全部 Fourier 系数非负。
    from collections import Counter
    count = 0
    for l in range(2, 7):
        for r in range(2, 8, 2):
            sums = Counter({0: 1})
            for _ in range(r):
                part = Counter()
                for a, n in sums.items():
                    for b in range(l):
                        part[a+b] += n
                sums = part
            c = Counter()
            for a, x in sums.items():
                for b, y in sums.items():
                    c[a-b] += x*y
            assert max(c) < r*l and min(c.values()) >= 0
            assert sum(c.values()) == l**(2*r)
            assert c[0]*100*r*l >= l**(2*r)
            count += 1
    return count


def sync():
    # 以含极小差的三项共同表为例，逐层消去近零关系。
    rho = (1, 2, Q(3) + Q(1, 10**30))
    coeff = [(1, 1, 0), (2, -1, 1), (3, 0, 1)]
    p, w = 97, (1, 2, 3)
    scales = (1, 1000, 10**6)

    def dot(a, b):
        return sum(x*y for x, y in zip(a, b))

    assert all(dot(c, w) % p for c in coeff)
    tests = 0
    per_layer = []
    for ns in product(range(-2, 3), repeat=3):
        row = [dot(ns, v) for v in zip(*coeff)]
        a = dot(row, rho)
        per_layer.append((a, dot(row, w) % p))
        if abs(a) < Q(1, 10**18):
            assert dot(row, w) % p == 0
    for a, b, c in product(set(per_layer), repeat=3):
        total = dot(scales, (a[0], b[0], c[0]))
        if abs(total) < Q(1, 10**18):
            assert a[1] == b[1] == c[1] == 0
        tests += 1
    return tests


def mul(a, b):
    return [[sum(x*y for x, y in zip(row, col)) for col in zip(*b)] for row in a]


def det(a):
    if not a:
        return 1
    return sum((-1)**j * t * det([v[:j] + v[j+1:] for v in a[1:]])
               for j, t in enumerate(a[0]))


def minors(a, size):
    for rows in combinations(a, size):
        for cols in combinations(range(len(a[0])), size):
            yield det([[v[j] for j in cols] for v in rows])


def rank(a, p=None):
    for size in range(min(len(a), len(a[0])), 0, -1):
        if any(z % p if p else z for z in minors(a, size)):
            return size
    return 0


def join(a, b):
    return [x + y for x, y in zip(a, b)]


def lift(a, labels):
    return [[x*y for x in row for y in u] for row, u in zip(a, labels)]


def test_rank():
    rng = Random(2262)
    count = 0
    for _ in range(70):
        p, r = rng.choice((3, 5, 7)), rng.choice((2, 3))
        h = p**(r-1)
        a = [[rng.randint(-4, 4) for _ in range(3)] for _ in range(5)]
        x = [[rng.randrange(h*p) for _ in range(2)] for _ in range(3)]
        b = [[rng.randint(-3, 3) for _ in range(2)] for _ in range(5)]
        f = [[z-h*y for z, y in zip(row, base)] for row, base in zip(mul(a, x), b)]
        for width in (1, 2):
            labels = [[rng.randint(-2, 2) for _ in range(width)] for _ in range(5)]
            change = [[rng.randint(-2, 2) for _ in range(5)] for _ in range(4)]
            d, t, c = [mul(change, lift(z, labels)) for z in (a, f, b)]
            d0 = rank(d)
            full = rank(join(d, t))
            assert rank(join(d, c), p) <= full == rank(join(d, c))
            assert all(z % (h**(full-d0)) == 0 for z in minors(join(d, t), full))
            count += 1
    return count


def words():
    # 两个独立字母，每个有两条不相交的读边。
    p, r = 101, 3
    q, h = p**r, p**(r-1)
    a = [[1, 0, -1, 0], [0, 1, 0, -1], [1, 0, 0, -1], [0, 1, -1, 0]]
    data = [(0, 3), (0, -3), (1, 5), (1, -5)]
    x = [[0, 0], [-3*h, -5*h], [-3*h, 0], [0, -5*h]]
    # 第二行减第四行、第二行减第三行给两个负倍数。
    for i, row in enumerate(x):
        row[0] = (row[0] + 7*h + i) % q
        row[1] = (row[1] - 4*h + i % 2) % q
    checked = 0
    for w in product(range(p), repeat=2):
        encoded = [v[0] % q for v in mul(x, [[w[0]], [w[1]]])]
        for row, (i, c) in zip(a, data):
            received = sum(z*y for z, y in zip(row, encoded)) % q
            m = ((received + h//2)//h) * pow(c, -1, p) % p
            assert m == w[i]
            checked += 1
    return checked


if __name__ == "__main__":
    print("归一化核的系数组数", harmonic())
    print("短频率跨层检查数", sync())
    print("模素数幂的逐边读出次数", words())
    print("方向张量和行变换后的秩与整除检查数", test_rank())
