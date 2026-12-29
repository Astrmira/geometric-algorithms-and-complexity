"""核对共用字母表的上界步骤、同时取值构造与混合重抽的熵增量。"""

from collections import Counter
from itertools import product
from math import lcm
from random import Random

from dense_shifts_and_conditional_block_sums import conditional, convolve


def parameters(alpha):
    c = sum(alpha)
    l = max(sum(abs(alpha[j]-c*(i == j)) for j in range(1, len(alpha)))
            for i in range(len(alpha)))
    return c, l, max(2, l+abs(c))


def common_set(alpha, d):
    """按区间端点检验所有平移，不必枚举整个长区间。"""
    c, l, base = parameters(alpha)
    r, q = len(alpha), lcm(*map(abs, alpha))
    s = 8*q*r*d**r
    m = 4*base*s
    k = m+s
    jump = 3*q*d**r
    groups = s//(2*r*d) if c else 1
    slots, outputs = set(), set()
    for e in range(groups):
        for a in product(range(d), repeat=r):
            x = [jump*e+(q//alpha[i])*d**i*a[i] for i in range(r)]
            slots.update(x)
            v = jump*e-q*d**r
            assert min(x)-v >= 0 and max(x)-v+m-1 < m+2*q*d**r
            f = sum(i*j for i, j in zip(alpha, x, strict=True))
            assert f == c*jump*e+q*sum(d**i*a[i] for i in range(r))
            assert f not in outputs
            outputs.add(f)
            for y in x:
                assert abs(f-c*y) <= l*max(abs(z-x[0]) for z in x)
    assert len(slots)+m+2*q*d**r <= k
    return len(outputs)


def phase(s, holes):
    """对有孔的整数区间复算不合格点数及有序对计数。"""
    base = 5
    d = set(range(150*s+len(holes)))-holes
    m = len(d)-s
    counts = Counter(x-y for x in d for y in d)
    e = {v for v, size in counts.items() if size >= len(d)-2*s}
    def sums(n):
        vals = {0}
        for _ in range(n):
            vals = {a+b for a in vals for b in e}
        return vals
    n = 1
    while 4*base*n*s <= m:
        t, u = sums(n), sums(base*n)
        assert len(u) <= 8*base*n*s+1
        if len(u) <= base**3*len(t):
            good = {x for x in d if 2*sum(x+v in d for v in t) >= len(t)}
            assert len(d-good) <= 4*n*s
            # 对全部平移量逐个计数，直接检查可用的有序对。
            f = {2*x+v for x in good for v in sums(3)}
            assert 2*len(d)*len(u) >= len(t)*len(f)
            return
        n *= base


def growth():
    """分别让和集在中途减速和全程快速增长。"""
    for base, j, stop in product((2, 3, 5, 11), range(1, 5), (True, False)):
        s = base**(4*j+4)
        n = base**j
        size = 1
        for _ in range(j):
            size *= base**3+1
        assert size <= 8*s*n+1
        initial = base**3+1
        assert initial*n*n <= 9*base**3*s
        if stop:
            assert size*2 <= base**3*size
        else:
            m = 4*base*n*s
            assert n > m/(4*base*base*s)
    assert parameters((-1, 1, 1, 1)) == (2, 3, 5)
    for s in (1, 2, 3):
        phase(s, set())
        phase(s, {4, 15, 21, 56})


def mixed(mod, length, seed):
    """条件于同一个锚点，各类混合为一批，最后仍加入原样本的相关读数。"""
    rnd = Random(seed)
    law = {u: [(rnd.randrange(mod), rnd.randrange(mod)) for _ in range(6)] for u in range(mod)}
    blocks = {}
    for u, draws in law.items():
        batch = convolve(Counter(x for x, _ in draws), Counter(y for _, y in draws), mod)
        blocks[u] = [Counter({0: 1})]
        for _ in range(4*length):
            blocks[u].append(convolve(blocks[u][-1], batch, mod))
    def value(k, a=0, b=0):
        sums = Counter()
        for u, draws in law.items():
            for x, y in draws:
                for t, w in blocks[u][k].items():
                    sums[u, (t+a*x+b*y) % mod] += w
        return conditional(sums)
    data = [value(k) for k in range(4*length+1)]
    gain = [b-a for a, b in zip(data, data[1:])]
    assert min(gain) >= -1e-9
    assert all(a+1e-9 >= b for a, b in zip(gain, gain[1:]))
    for a, b in product(range(3), repeat=2):
        assert value(4*length, a, b) <= data[-1]+(a+b)*gain[length]+1e-9


def select():
    """用整数核对各级余量连乘中的三角数指数。"""
    for b in (1, 2, 6, 23):
        r = b+1
        power = 1
        for j in range(1, 13):
            denom = r**j-b*r**(j-1)
            assert denom == r**(j-1)
            power *= denom
            assert power == r**(j*(j-1)//2)


if __name__ == "__main__":
    shapes = [(-1, 1, 1, 1), (1, 1), (1, -1), (2, 1, -3), (-2, 1, 2)]
    print("共用整数集上的输出数", [common_set(alpha, 2) for alpha in shapes])
    growth()
    print("近似周期的增长分支、合格值与不合格值的计数通过。")
    tests = list(product((2, 5, 7), (1, 2, 4), range(5)))
    for args in tests:
        mixed(*args)
    select()
    print(f"混合重抽的 {len(tests)} 个条件分布与长度选择中的三角数指数通过。")
