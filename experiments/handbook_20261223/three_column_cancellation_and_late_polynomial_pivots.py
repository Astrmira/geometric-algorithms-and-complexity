"""核验三列相消、每行两项检验、逐次选择和多批放大。"""
from fractions import Fraction as Q
from math import prod
from random import Random


def times(f, g):
    z = [0]*(len(f)+len(g)-1)
    for i, c in enumerate(f):
        for j, v in enumerate(g):
            z[i+j] += c*v
    return z


def total(*fs):
    v = [0]*max(map(len, fs))
    for f in fs:
        for j, c in enumerate(f):
            v[j] += c
    return v


def scale(f, a):
    return [a*x for x in f]


def power(f, n):
    p = [1]
    for _ in range(n):
        p = times(p, f)
    return p


def three():
    rng = Random(2375)
    count = 0
    for d in range(2, 31):
        for _ in range(12):
            l = [rng.randrange(1, 9), rng.randrange(-7, 8)]
            u, v, w = [[rng.randrange(-9, 10) for _ in range(d+1)] for _ in range(3)]
            x = [0]*(d-1)+[1]
            y = power(l, d-1)
            rem = total(u, scale(l, -1))
            a = total(v, scale(times(x, u), -1))
            b = total(w, scale(times(y, l), -1), scale(times(y, rem), -d))
            j = total(times(x, b), scale(times(y, a), -d))
            c = total(times(x, w), scale(times(y, v), -d), scale(times(x, times(y, l)), d-1))
            assert j[:2*d] == c and not any(j[2*d:])
            # 同一批随机高次项同时嵌入两份二元式，另加不可消去的低横指数项。
            top, noise, high = {}, {}, {}
            for n in range(2, d+1):
                for h in range(n+1):
                    z = rng.randrange(-10, 11)
                    top[h+d-1, n-h] = z
                    high[h+d-1, n-h+d-1] = d*z
                for h in range(d-1):
                    noise[h, n+d-1-h] = rng.randrange(-9, 10)
            for (h, n), z in (top | noise).items():
                key = h, n+d-1
                high[key] = high.get(key, 0)-d*z
            assert {(h, n-d+1):-v//d for (h, n), v in high.items() if v} == {
                k:z for k, z in noise.items() if z}
            count += 1
    return count


def newton_coefficients(xs, ys):
    work = list(map(Q, ys))
    out = []
    for k in range(len(xs)):
        out.append(work[0])
        work = [(work[j+1]-work[j])/(xs[j+k+1]-xs[j]) for j in range(len(work)-1)]
    return out


def residual():
    count = 0
    for d in range(1, 12):
        xs = [i-1 for i in range(2*d+2)]
        for r in [[(x-xs[0])*(xs[-1]-x) for x in xs],
                  [Q((x-xs[0])*(xs[-1]-x), 5+x) for x in xs],
                  [int(x == 1) for x in xs]]:
            tests = []
            for a in range(d):
                ys = [y*x**a for x, y in zip(xs, r, strict=True)]
                tests.append(any(newton_coefficients(xs, ys)[d+1:]))
            assert tests[0] or tests[-1]
            count += 1
    return count


def evaluate(functional, poly):
    return sum(a*b for a, b in zip(functional, poly))


def select(rows, weights, d):
    available = set(rows)
    chosen, probes = [], []
    factors = {i:[1] for i in rows}
    for t in range(d):
        n = d-t
        cells = {i:[evaluate(weights[i], [0]*j+factors[i]) for j in range(n)] for i in available}
        assert all(any(row) for row in cells.values())
        if n == 1:
            v = min(available)
        else:
            bad = {j:set() for j in available}
            for i, a in cells.items():
                l = next(h for h in range(n-1) if a[h] or a[h+1])
                for j in available:
                    if not ((i-j)*a[l+1]+(i*i-j*j)*a[l]):
                        bad[j].add(i)
            v = min(available, key=lambda j:(len(bad[j]), j))
            assert len(bad[v]) <= 2
            available.difference_update(bad[v])
        h = next(j for j, value in enumerate(cells[v]) if value)
        probes.append((chosen.copy(), h, cells[v][h]))
        chosen.append(v)
        for i in available:
            factors[i] = times(factors[i], [i*i-v*v, i-v])
    diag = []
    for k, i in enumerate(chosen):
        for j, (part, h, expected) in enumerate(probes):
            p = [0]*h+[1]
            for v in part:
                p = times(p, [i*i-v*v, i-v])
            value = evaluate(weights[i], p)
            if j == k:
                assert value == expected != 0
                diag.append(value)
            if j > k:
                assert value == 0
    return prod(diag)


def batches():
    count = 0
    rng = Random(2379)
    for d in range(1, 13):
        rows = range(1, 4*d+1)
        for weights in [{i:[0]*(d-1)+[1] for i in rows},
                        {i:[(-i)**j for j in range(d)] for i in rows},
                        {i:[1]+[rng.randrange(-3, 4) for _ in range(d-1)] for i in rows}]:
            det = select(rows, weights, d)
            assert det
            for growth in (2, 13, 100):
                scaled = {i:scale(w, growth) for i, w in weights.items()}
                assert select(rows, scaled, d) == det*growth**d
                count += 1
    return count


if __name__ == "__main__":
    print(f"三列恒等式 {three()} 组，行内乘法检验 {residual()} 组，"
          f"逐次选行与放大后体积 {batches()} 组。")
