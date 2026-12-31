"""核对行段划分、极点差商、根团与尺度计数。"""
from fractions import Fraction as Q
from itertools import combinations, combinations_with_replacement, product
from math import prod


def temporal_cut():
    checks = 0
    for d in range(2, 7):
        for a in product(range(4), repeat=d):
            center = a.index(max(a))
            assigned = [0]*(d-1)
            for j, n in enumerate(a):
                if j != center:
                    assigned[min(center, j)] += n
            assert sum(assigned) == sum(a)-max(a)
            for j, n in enumerate(assigned):
                assert n <= d*min(sum(a[:j+1]), sum(a[j+1:]))
            checks += 1
    return checks


def differences():
    checks = 0
    for xs in combinations(range(-5, 7), 3):
        weights = [Q(1, prod(x-y for y in xs if x != y)) for x in xs]
        assert sum(weights) == 0
        assert sum(t*x for t, x in zip(weights, xs)) == 0
        assert sum(t*x*x for t, x in zip(weights, xs)) == 1
        for z in (Q(3, 7), Q(-17, 6), 17, -10**25):
            assert sum(w/(x-z) for w, x in zip(weights, xs)) == Q(1, prod(x-z for x in xs))
            for x in xs:
                assert Q(1, x-z)+Q(1, z)+Q(x, z*z) == Q(x*x, z*z*(x-z))
            checks += 1
    return checks


def components(x):
    """在数轴上逐一合并，重根保留各自编号。"""
    out = set()
    for t in sorted({0} | {b-a for a, b in zip(x, x[1:])}):
        begin = 0
        for j in range(1, len(x)+1):
            if j == len(x) or x[j]-x[j-1] > t:
                out.add(tuple(range(begin, j)))
                begin = j
    return out


def shifted_product(x, c):
    a = [1]
    for z in x:
        b = [0]*(len(a)+1)
        for j, v in enumerate(a):
            b[j] += (c-z)*v
            b[j+1] += v
        a = b
    return a


def hierarchy():
    checks = 0
    for n in range(1, 6):
        for x in combinations_with_replacement((-10**10, -1, 0, 1, 10**10), n):
            centers = (-10**10+1, -2, 0, 2, 10**10+1)
            near = tuple(min(centers, key=lambda c: abs(c-z)) for z in x)
            groups = components(x)
            assert len(groups)+n <= 3*n-1
            pts = sorted(set(x+near))
            for c0, r in product(near, [10**3, 10**5, 10**7]):
                if any(r <= 100*abs(z-c0) and abs(z-c0) <= 100*r for z in x):
                    continue
                inner = tuple(j for j, z in enumerate(x) if abs(z-c0) < r)
                assert not inner or inner in groups
                c = near[inner[0]] if inner else c0
                assert 50*abs(c-c0) <= r
                coeff = shifted_product(x, c)
                for t in (-r, r):
                    terms = [abs(v*t**j) for j, v in enumerate(coeff)]
                    assert 2*terms[len(inner)] > sum(terms)
                checks += 1
            for a, b in combinations(pts, 2):
                step = max(v-u for u, v in zip(pts, pts[1:]) if a <= u < b)
                assert step <= b-a <= 2*n*step
                checks += 1
    return checks


def line(x, y, u, v):
    slope = Q(v-y, u-x)
    return slope, y-slope*x


def half_width(samples):
    """实纵坐标的最佳截距是极值的中点。"""
    candidates = {line(x, y, u, v)[0] for (x, y), (u, v) in combinations(samples, 2)}
    def width(a):
        vals = [y-a*x for x, y in samples]
        return (max(vals)-min(vals))/2
    return min(map(width, candidates))


def row_roots():
    checks = 0
    for choices in product((0, 1, 2), repeat=5):
        samples = [(x, (x*x, 2*x+1, 3-x*x)[j]) for x, j in enumerate(choices)]
        assert all((y-x*x)*(y-2*x-1)*(y-3+x*x) == 0 for x, y in samples)
        v = half_width(samples)
        a, b = line(*samples[0], *samples[-1])
        r = max(abs(y-a*x-b) for x, y in samples)
        assert v <= r <= 2*v
        alt = [(x, y+7*x-13) for x, y in samples]
        assert half_width(alt) == v
        for p in combinations(samples, 3):
            assert half_width(p) <= v
            checks += 1
    return checks


if __name__ == "__main__":
    print("时序切开与极点差商核验", temporal_cut()+differences(), "项通过")
    print("重根分组、主项、尺度与逐点换根核验", hierarchy()+row_roots(), "项通过")
