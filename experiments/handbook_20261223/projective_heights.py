"""用整数和有理数检查射影高度证明中的四点差、抽行、公共分母和行列式。"""
from fractions import Fraction as F
from itertools import permutations, combinations, product
from math import factorial, gcd, lcm
from random import Random


def partitions(n):
    if not n:
        yield ()
        return
    for p in partitions(n-1):
        for i in range(max(p, default=-1)+2):
            yield p+(i,)


def four_point():
    # 分别枚举两层嵌套等价关系。层间距离和全体距离允许不等。
    count = 0
    for n in (4, 5, 6):
        pairs = list(permutations(range(n), 2))
        triples = list(permutations(range(n), 3))
        cuts = list(partitions(n))
        for first, last in product(cuts, repeat=2):
            if any(last[i] == last[j] and first[i] != first[j] for i, j in pairs):
                continue
            d = {(i, j): 2*(first[i] == first[j])+5*(last[i] == last[j])
                 for i, j in pairs}
            total = sum(d.values())
            # 同乘 2(n-1)(n-2) 后，用整数核验条件平均恒等式。
            scale = 2*(n-1)*(n-2)
            u = [2*(n-1)*sum(d[i, j] for j in range(n) if j != i)-total
                 for i in range(n)]
            e = {(i, j): scale*d[i, j]-u[i]-u[j] for i, j in pairs}
            assert all(sum(e[i, j] for j in range(n) if j != i) == 0
                       for i in range(n))
            four = 0
            for i, j in pairs:
                terms = [d[i, j]+d[k, h]-d[i, k]-d[j, h]
                         for k, h in permutations(set(range(n))-{i, j}, 2)]
                assert scale*sum(terms) == (n-2)*(n-1)*e[i, j]
                four += sum(map(abs, terms))
            for i, j, k in combinations(sorted(range(n), key=u.__getitem__), 3):
                assert u[k]-u[j] <= abs(e[i, j])+abs(e[i, k])+abs(e[j, k])
            lhs = sum(abs(d[i, j]-d[i, k]) for i, j, k in triples)
            for q in range(1, n+1):
                assert lhs*q*(n-3) <= 12*(total*(n-2)*(n-3)+q*q*four)
            count += 1
    return count


def sample_rows():
    # 有限格点只用于计数恒等式，不假设这些样本已经满足渐近门槛。
    from projective_cycles import grid_rows
    checked = 0
    for n in range(4, 10):
        rows = [set(line) for _, line in grid_rows(n) if len(line) >= 3]
        points = range(n*n)
        deg = [sum(v in line for line in rows) for v in points]
        gamma = [set.union(*(line for line in rows if v in line))-{v}
                 for v in points]
        counts = {}
        for r in rows:
            rd = [0]*len(points)
            for line in rows:
                if r == line or not r & line:
                    continue
                assert len(r & line) == 1
                for u, v in combinations(sorted(line-r), 2):
                    counts[u, v] = counts.get((u, v), 0)+1
                    rd[u] += 1
                    rd[v] += 1
            assert all(rd[v] <= n*len(r & gamma[v]) for v in points)
        for line in rows:
            for u, v in combinations(sorted(line), 2):
                assert counts.get((u, v), 0) == sum(deg[x]-1 for x in line-{u, v})
                checked += 1
    return checked


def det(cols):
    if not cols:
        return 1
    return sum((-1)**i*c[0]*det(tuple(v[1:] for j, v in enumerate(cols) if j != i))
               for i, c in enumerate(cols))


def replace_ratio(cols, p, j):
    return F(det(cols[:j]+(p,)+cols[j+1:]), det(cols))


def affine_size(z):
    # 共同仿射高度取指数。有理数域上的值就是清分母后的最大绝对值。
    a = lcm(*(F(x).denominator for x in z))
    return max([a]+[abs(int(a*x)) for x in z])


def kernel():
    rng = Random(1333)
    checked = 0
    for b in range(1, 6):
        for trial in range(24):
            n = b+4
            rows = [[F(rng.randrange(-10, 11), rng.randrange(1, 9))
                     for _ in range(n)] for _ in range(b)]
            cols = tuple(zip(*rows))
            pp = next((s for s in combinations(range(n), b)
                       if det(tuple(cols[j] for j in s))), None)
            if pp is None:
                continue
            basis = []
            pivots = tuple(cols[j] for j in pp)
            for f in set(range(n))-set(pp):
                x = [0]*n
                x[f] = 1
                for i, j in enumerate(pp):
                    x[j] = -replace_ratio(pivots, cols[f], i)
                assert all(sum(a*z for a, z in zip(row, x)) == 0 for row in rows)
                basis.extend(x)
            bound = factorial(b)
            for row in rows:
                bound *= affine_size(row)
            assert affine_size(basis) <= bound
            checked += 1
    return checked


def in_frame(frame, triple, indices=None):
    cols, last = frame[:3], frame[3]
    d = [replace_ratio(cols, last, j) for j in range(3)]
    raw = [[replace_ratio(cols, p, j)/d[j] for j in range(3)] for p in triple]
    if indices is None:
        indices = [max(range(3), key=lambda j: abs(v[j])) for v in raw]
    return det(tuple(tuple(x/v[j] for x in v) for j, v in zip(indices, raw))), indices


def frames():
    rng = Random(7331)
    checked = 0
    for k in (8, 27, 64, 173, 512):
        for trial in range(30):
            f = ((1, 0, 1), (2, 0, 1), (-1, -1, 1), (1, 1, 1))
            t = ((0, 2, 1), (1, 2+F(1, 2**k), 1), (2, 2, 1))
            z, indices = in_frame(f, t)
            assert z and abs(z) <= F(16, 2**k)
            a = tuple(tuple(rng.randrange(-7, 8) for _ in range(3)) for _ in range(3))
            if not det(a):
                continue
            moved = tuple(tuple(sum(x*y for x, y in zip(row, p))*(i+1)
                                for row in a) for i, p in enumerate(f+t))
            assert in_frame(moved[:4], moved[4:], indices)[0] == z
            assert gcd(z.numerator, z.denominator) == 1
            assert affine_size([z])*abs(z) >= 1
            checked += 1
    return checked


def main():
    print(f"两层等价关系与四点差 {four_point()} 组，抽行后边的出现次数 {sample_rows()} 对。")
    print(f"公共分母和核基 {kernel()} 组，归一化小行列式 {frames()} 组。")
    print("已核对有限恒等式及有理数实例，不代替渐近抽样、刚性与全局高度证明。")


if __name__ == "__main__":
    main()
