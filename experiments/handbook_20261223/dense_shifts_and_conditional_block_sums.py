"""复算稠密平移表、分组重抽及同一信息在全部原位的扣除。"""

from collections import Counter, defaultdict
from itertools import product
from math import fsum, lcm, log2
from random import Random


def near_periods():
    """遍历小整数集。按差值计交集，并核对容许丢失量的相加。"""
    count = 0
    for mask in range(1, 1 << 10):
        d = [i for i in range(10) if mask >> i & 1]
        n = len(d)
        pairs = Counter(x - y for x in d for y in d)
        for r in range(n//2 + 1):
            e = {v for v, size in pairs.items() if size >= n-r}
            assert len(e) <= 4*r+1
            assert e == {-x for x in e} and 0 in e
            for x, y in product(e, repeat=2):
                assert pairs[x+y] >= pairs[x]+pairs[y]-n
            count += 1
    print(f"近似周期的有序计数和差值合并通过 {count} 组。")


def digits(m, s):
    """直接列出每条记录，逐列合并所有平移区间。"""
    k = m+s
    d = 1
    while (d+1)**4 <= s+1:
        d += 1
    q, step = k//d, 3*d**4
    found = set()
    original = [set() for _ in range(4)]
    shifted = [set() for _ in range(4)]
    for vals in product(range(d), repeat=4):
        code = [a*d**i for i, a in enumerate(vals)]
        for i, a in enumerate(code):
            shifted[i].update(range(a-m+1, a+1))
        for t in range(q):
            record = [step*t+a for a in code]
            for col, a in zip(original, record, strict=True):
                col.add(a)
            f = sum(record[1:])-record[0]
            assert f not in found
            found.add(f)
            assert divmod(f+d-1, 2*step) == (t, d-1-code[0]+sum(code[1:]))
    assert max(map(len, original+shifted)) <= k
    size = len(found)
    assert size == q*d**4
    assert (16*size)**4 >= k**4*(1+s)**3
    if s == 0:
        assert size == m
    return size


def general_digits():
    """检查负系数、零和式以及正负系数交换。"""
    cases = [(-1, 1, 1, 1), (-1, 1), (1, -2, 1), (-2, -3, 4, 1),
             (-3, 2, 2, -2), (1, 1, 1), (1, -1, -1, -1, 1)]
    n = 0
    for row in cases:
        c = sum(row)
        mult = lcm(*map(abs, row))
        d = 3
        jump = 3*mult*d**len(row)
        seen = set()
        for t in range(7 if c else 1):
            for a in product(range(d), repeat=len(row)):
                x = [jump*t+(mult//r)*d**i*z for i, (r, z) in enumerate(zip(row, a, strict=True))]
                f = sum(r*y for r, y in zip(row, x, strict=True))
                assert f == jump*c*t + mult*sum(d**i*z for i, z in enumerate(a))
                assert f not in seen
                seen.add(f)
                adjusted = row if c >= 0 else tuple(-r for r in row)
                cj = abs(c)
                diff = [y-x[0] for y in x]
                pos = [max(r, 0) for r in adjusted]
                neg = [max(-r, 0) for r in adjusted]
                for noise in (0, 7):
                    j = cj*x[0]-sum(b*z for b, z in zip(neg, diff, strict=True))-noise
                    assert (f if c >= 0 else -f)-j == noise+sum(b*z for b, z in zip(pos, diff, strict=True))
                    for i in range(len(x)):
                        coeff = [v+cj*(i == l) for l, v in enumerate(neg)]
                        assert cj*x[i]-j == noise+sum(b*z for b, z in zip(coeff, diff, strict=True))
                        assert all(w <= max(1, p, cj+q) for w, p, q in zip(coeff, pos, neg, strict=True))
                n += 1
    print(f"普通四列和任意系数的分位编码通过，另验了 {n} 条多列记录。")


def entropy(a):
    total = sum(a.values())
    return log2(total)-fsum(n*log2(n) for n in a.values() if n)/total


def conditional(a):
    """键的第一项为条件变量。"""
    marginal = Counter()
    for (u, _), w in a.items():
        marginal[u] += w
    return entropy(a)-entropy(marginal)


def convolve(a, b, mod):
    r = Counter()
    for x, w in a.items():
        for y, v in b.items():
            r[(x+y) % mod] += w*v
    return r


def distribution(mod, m, seed):
    """用整数权重逐项卷积，保留同一样本给三个增量带来的相关性。"""
    rng = Random(seed)
    law = {}
    for u in range(mod):
        # 每一行有同样多的条件样本，整数卷积后仍可直接合并各行。
        law[u] = [tuple(rng.randrange(mod) for _ in range(4)) for _ in range(6)]
    base = Counter((u, x) for u, xs in law.items() for x in xs)
    def read(func, joint=False):
        r = Counter()
        for (u, x), w in base.items():
            y = func(u, x)
            r[(u, y) if joint else y] += w
        return r
    def diff(x, j):
        return (x[j]-x[0]) % mod
    def f(x):
        return (sum(x[1:])-x[0]) % mod
    hx = entropy(read(lambda u, x: x))
    hu = entropy(read(lambda u, x: u))
    eta = hu+hx-entropy(base)
    k = max([hu]+[entropy(read(lambda u, x: x[i])) for i in range(4)]
            +[entropy(read(lambda u, x: (u+diff(x, i)) % mod)) for i in range(1, 4)])
    def budget(n):
        return hu+n*(k-hu)+n*(n-1).bit_length()*eta
    err = budget(m)/m
    tol = 1e-9
    noise = {}
    middle = defaultdict(Counter)
    for u, xs in law.items():
        acc = Counter({0: 1})
        for j in (1, 2, 3):
            vec = Counter(diff(x, j) for x in xs)
            for i in range(2*m):
                acc = convolve(acc, vec, mod)
                count = (j-1)*2*m+i+1
                for t, w in acc.items():
                    middle[count][(u+t) % mod] += w
        noise[u] = acc
    for n, dist in middle.items():
        assert entropy(dist) <= budget(n)+tol
    def join(func):
        r = Counter()
        for (u, x), w in base.items():
            for t, v in noise[u].items():
                r[(u, func(x, t))] += w*v
        return r
    hn = conditional(join(lambda x, t: t))
    assert hn <= budget(6*m)+tol
    for coeff in product(range(3), repeat=3):
        y = join(lambda x, t: (t+sum(c*diff(x, j+1) for j, c in enumerate(coeff))) % mod)
        assert conditional(y) <= hn+sum(coeff)*err+tol
    public = conditional(join(lambda x, t: (2*x[0]-t) % mod))-hn
    hf = conditional(read(lambda u, x: f(x), True))
    cap = sum(conditional(read(lambda u, x: x[j], True)) for j in range(4))
    assert hf <= public+budget(6*m)+3*err+tol
    assert hf <= cap-3*public+6*err+tol
    assert 4*entropy(read(lambda u, x: f(x))) <= 4*eta+cap+3*budget(6*m)+15*err+tol


if __name__ == "__main__":
    near_periods()
    print("四列构造的记录数", [digits(m, s) for m, s in [(1, 0), (21, 1), (300, 15), (1600, 80)]])
    general_digits()
    values = list(product([2, 3, 5, 7], [1, 2, 4], range(4)))
    for args in values:
        distribution(*args)
    print(f"分块卷积通过 {len(values)} 组有限律，每组核对 27 个相关增量及两次信息计数。")
