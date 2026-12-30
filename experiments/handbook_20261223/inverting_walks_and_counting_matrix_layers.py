"""核对空档倒推、非交换换元和两端线性读数的分层构造。"""

from itertools import product
from math import comb
from random import Random


def step(op, z, inverse=False):
    a, b, c, d, s, t = op
    x, y = z
    if inverse:
        x -= s
        y -= t
        assert a*d-b*c == 1
        return d*x-b*y, a*y-c*x
    return a*x+b*y+s, c*x+d*y+t


def move(ops, z, inverse=False):
    for op in reversed(ops) if inverse else ops:
        z = step(op, z, inverse)
    return z


def dist(x, y):
    return max(abs(a-b) for a, b in zip(x, y))


def cycles():
    # 同一起终点的上下两条路，各走 k 步。上路所有层都高于下路。
    rng = Random(2189)
    count = unchanged = 0
    K = 4
    for k in range(1, 9):
        gap = 2**12
        radius = (8*K)**(4*k)
        for _ in range(100):
            start = rng.randrange(-90, 91), rng.randrange(-90, 91)
            end = rng.randrange(-90, 91), rng.randrange(-90, 91)
            paths = []
            values = []
            for high in (True, False):
                path = []
                zs = [start]
                for j in range(k):
                    z = (rng.randrange(-90, 91), rng.randrange(-90, 91)) if j < k-1 else end
                    h = gap**(j+k if high else j)
                    a, b, c, d = rng.choice([(1, 3, 0, 1), (1, 0, -2, 1), (0, -1, 1, 0)])
                    x, y = zs[-1]
                    op = a, b, c, d, z[0]-a*x-b*y+h, z[1]-c*x-d*y
                    assert dist(step(op, zs[-1]), z) == h
                    assert h <= K*dist(step(op, z, True), zs[-1]) <= K*K*h
                    assert step(op, step(op, z), True) == z
                    zs.append(z)
                    path.append(op)
                paths.append(path)
                values.append(zs)
            first, other = paths
            zs = values[0]

            def delta(t, z):
                via_root = move(first[:t], z, True)
                return dist(move(first[t:], z), move(other, via_root))

            ds = [delta(t, z) for t, z in enumerate(zs)]
            last = gap**(2*k-1)
            assert ds[0]*4 >= 3*last
            assert ds[-1] <= radius*last*K
            for t in range(1, k+1):
                u = gap**(t-1+k)*K
                assert delta(t, step(first[t-1], zs[t-1])) == ds[t-1]
                assert abs(ds[t]-ds[t-1]) <= 2*K**(2*k)*u
                unchanged += 1
            # 以实际差本身作零长度的覆盖区间。两末层不同必撞上删边或拆点。
            blocked = 0
            for t, value in enumerate(ds):
                lo = gap**(k+max(0, t-1))
                hi = gap**(k+min(t, k-1))
                if value and value*radius*K >= lo and value <= hi*K*radius:
                    blocked += 1
            assert blocked
            count += 1
    return count, unchanged


def cubes():
    layers = pairs = 0
    for n, b, s in product(range(1, 9), (2, 5, 17), (1, 2, 7)):
        xs = [sum(((x >> i) & 1) << (b*s*i) for i in range(n)) for x in range(2**n)]
        last = 0
        for i, a in product(range(n), range(s)):
            used = set()
            value = 1 << (b*(s*i+a))
            assert value >= (last << b)
            for x, z in enumerate(xs):
                y = x ^ (1 << i)
                if y > x:
                    assert not used.intersection((x, y))
                    used.update((x, y))
                    assert abs(xs[y]-z) << (b*a) == value
                    pairs += 1
            assert len(used) == 2**n
            last = value
            layers += 1
    return layers, pairs


def projective():
    # 齐次二次差，取非恒等剪切。原点的两重根也要保留。
    count = 0
    for c, j in product(range(1, 17), range(1, 35)):
        x, y = 1, 2**j
        u, v = x, y+c*x
        assert u*y-v*x == -c*x*x
        assert (u*y-v*x)**2 == (x*x+y*y)*(u*u+v*v)-(x*u+y*v)**2
        count += 1
    for n in range(2, 101):
        sums = {(1 << x)+(1 << y) for x in range(n) for y in range(x)}
        assert len(sums) == comb(n, 2)
    return count


if __name__ == "__main__":
    p, d = cycles()
    print("非交换仿射路径通过", p, "对，反向换元和逐步误差通过", d, "次")
    a, b = cubes()
    print("二进串通过", a, "层，共", b, "对")
    print("射影重根与外积通过", projective(), "次，退化读数通过 99 组")
