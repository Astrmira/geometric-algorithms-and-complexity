"""第 1614–1622 篇的有理数与整数复核。例子不替代一般证明。"""

from collections import defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from math import gcd

from residual_moments_and_moving_supports import span, traces


def dot(x, y):
    return sum(a*b for a, b in zip(x, y))


def overlap_test():
    """逐对检查公共质量、降维与线束的剩余量。"""
    points = list(product(range(2), repeat=4))
    flats = [traces(points, j) for j in range(4)]
    planes = {p: [l for l in flats[1] if l < p] for p in flats[2]}
    rows = [a for a in flats[3] if len(a) >= 6]
    pairs = 0
    pencils = 0
    levels = set()
    for weights in ([1]*16, [1+(i*i+3*i) % 11 for i in range(16)]):
        mu = [Q(i, sum(weights)) for i in weights]
        t = min(sum(mu[x] for x in a) for a in rows)
        nu = {a: {x: t*mu[x]/sum(mu[y] for y in a) for x in a} for a in rows}
        alpha = {a: Q(i+1, len(rows)*(len(rows)+1)//2) for i, a in enumerate(rows)}
        total = 0
        for a in rows:
            subs = [p for p in planes if p < a]
            z = {p: sum(nu[a][x] for x in p) -
                 max(sum(nu[a][x] for x in l) for l in planes[p]) for p in subs}
            for line in flats[1]:
                if line < a:
                    assert sum(z[p] for p in subs if line < p) <= t
                    pencils += 1
            for b in rows:
                common = a & b
                values = {x: nu[a][x]*nu[b][x]/mu[x] for x in common}
                w = sum(values.values())
                total += w*alpha[a]*alpha[b]
                assert w <= t
                if a == b or w < t*t/4:
                    continue
                e = common
                dim = len(span(points, e))-1
                while dim:
                    best = max((p for p in flats[dim-1] if p < e),
                               key=lambda p: sum(values[x] for x in p))
                    if 2*sum(values[x] for x in best) <= sum(values[x] for x in e):
                        break
                    e = best
                    dim -= 1
                if dim == 2:
                    assert z[e] >= w/2
                assert dim <= 2 and 4*sum(values[x] for x in e) >= w
                levels.add(dim)
                pairs += 1
        direct = sum(sum(alpha[a]*nu[a].get(x, 0) for a in rows)**2/mu[x]
                     for x in range(16))
        assert total == direct >= t*t
    assert 2 in levels and 1 in levels
    return pairs, pencils, sorted(levels)


def packing_test():
    """三条重叠限制对应一个非整数对偶解，每个通过预筛的子表共用同一权重。"""
    cases = 0
    for b in range(1, 5):
        for power in range(5):
            t = Q(1, 128)
            u = 2**power*t
            h = u/4
            cap = h*(t/(2*u))**b
            mu = [u, u, u, cap/16, t/2, t/2, 9*u/8-t]
            blocks = [(0, 1, 3), (1, 2, 3), (2, 0)]
            y = [0, 0, 0, 0, 1, 1, 1]
            primal = [h/2]*3 + [0] + mu[4:]
            assert all(sum(primal[i] for i in row) <= h for row in blocks)
            assert all(0 <= x <= m for x, m in zip(primal, mu))
            assert all(y[i]+sum(Q(1, 2) for j in blocks if i in j) >= 1 for i in range(7))
            assert sum(primal) == dot(y, mu) + 3*h/2 < 2*u
            assert sum(mu) <= 1 and sum(mu[4:]) >= u
            for mask in product((0, 1), repeat=7):
                if dot(mask, mu) < t:
                    continue
                if any(sum(mu[i]*mask[i] for i in group) >= cap/8 for group in blocks):
                    continue
                retained = sum(v*m*a for v, m, a in zip(y, mu, mask))
                assert 7*t/8 <= retained <= dot(y, mu) < 2*u
                cases += 1
    return cases


def lattice_test():
    """生成共用法向量的平衡格点表，用闭包遍历精确求最大完整矩形。"""
    result = []
    for d, side, length in [(2, 8, 2), (3, 4, 2), (4, 4, 2), (5, 3, 2)]:
        pts = list(product(range(1, side+1), repeat=d))
        n = len(pts)
        rows = {}
        for a in product(range(1, length+1), repeat=d):
            if gcd(*a) != 1:
                continue
            buckets = defaultdict(int)
            for i, x in enumerate(pts):
                b = dot(a, x)
                buckets[b] |= 1 << i
            for b, indices in buckets.items():
                if indices.bit_count()*2*d*side*length < n:
                    continue
                rows[a, b] = indices
        all_pts = (1 << n)-1
        closures = {all_pts}
        masks = list(rows.values())
        for row in masks:
            closures |= {c & row for c in closures if c & row}
        incidence = sum(mask.bit_count() for mask in masks)
        area = max(mask.bit_count()*sum((mask & row) == mask for row in masks)
                   for mask in closures)
        assert area >= max(max(mask.bit_count() for mask in masks),
                           max(sum((mask >> i) & 1 for mask in masks) for i in range(n)))
        squares = list(combinations(range(d), 2))
        for (a, b), row in rows.items():
            lifted = []
            for i, x in enumerate(pts):
                val = (b*b - 2*b*dot(a, x) + sum((v*w)**2 for v, w in zip(a, x))
                       + 2*sum(a[j]*a[k]*x[j]*x[k] for j, k in squares))
                assert val == (dot(a, x)-b)**2 and (val == 0) == bool((row >> i) & 1)
                if val == 0:
                    lifted.append(tuple(x) + tuple(y*y for y in x)
                                  + tuple(x[j]*x[k] for j, k in squares))
            assert len(span(lifted, range(len(lifted)))) <= d*(d+1)//2
        result.append((d, n, len(rows), incidence, area))
    return result


def weighted_rectangles():
    """穷举小表各非空限制，检验最大化后的度数和双侧原子界。"""
    count = 0
    for d in range(2, 6):
        pts = [tuple(int(i == j) for j in range(d)) for i in range(d+1)]
        pts += [tuple(1 for _ in range(d))]
        normals = list(pts[:d]) + [pts[-1], tuple((-1)**i for i in range(d))]
        rows = [{j for j, x in enumerate(pts) if dot(a, x) == 0} for a in normals]
        subsets = [tuple(j for j in range(d+2) if mask >> j & 1)
                   for mask in range(1, 1 << (d+2))]
        for seed in range(3):
            mu = [1+(i+seed)**2 % 9 for i in range(d+2)]
            nu = [1+(2*i+seed)**2 % 7 for i in range(d+2)]
            best = None
            for left in subsets:
                a = sum(mu[x] for x in left)
                mass = [sum(mu[x] for x in left if x in row) for row in rows]
                for right in subsets:
                    b = sum(nu[y] for y in right)
                    edges = sum(nu[y]*mass[y] for y in right)
                    value = Q(edges**(d+3), (a*b)**(d+1))
                    if best is None or best[0] < value:
                        best = value, a, b, edges, left, right
                    count += 1
            _, a, b, edges, left, right = best
            rect = max(sum(mu[x] for x in small)*sum(
                nu[y] for y in right if all(x in rows[y] for x in small))
                for small in subsets if set(small) <= set(left))
            for x in left:
                degree = sum(nu[y] for y in right if x in rows[y])
                assert degree*a*(d+3) >= edges*(d+1)
                assert mu[x]*degree <= rect
            for y in right:
                degree = sum(mu[x] for x in left if x in rows[y])
                assert degree*b*(d+3) >= edges*(d+1)
                assert nu[y]*degree <= rect
    return count


def joint_residues():
    """饱和格基作整行变换，逐一验证奇数子式对应的联合剩余类。"""
    count = 0
    for d in range(2, 7):
        for k in range(1, d):
            for seed in range(4):
                base = [[int(i == j) for j in range(k)] for i in range(d)]
                for z in range(3*d):
                    i = (z+seed) % d
                    j = (i+1+z % (d-1)) % d
                    base[i] = [x+(seed-z % 5)*y for x, y in zip(base[i], base[j])]
                for axes in combinations(range(d), k):
                    def images(q):
                        return {tuple((dot(base[i], u)+i*i) % q for i in axes)
                                for u in product(range(q), repeat=k)}
                    if len(images(2)) < 2**k:
                        continue
                    assert len(images(4)) == 4**k
                    count += 1
                    break
                else:
                    raise AssertionError("没有找到奇数子式")
    return count


def powers():
    """逐项验算重叠计数与临界幂，变量表示小参数的指数。"""
    cases = 0
    for k in range(4, 70):
        lam = 1+(k+1)//2
        for j in range(2, k-1):
            assert lam-1 >= 1+(j+1)//2
            assert 2-(j-1)-(k-j) == 3-k
            cases += 1
        assert Q(3, 2)*(1-k)+Q(5-k, 2) == 2*(1-k)+2
    for d in range(2, 6):
        q = Q(d+3, 2)
        a = q-1
        assert 2*a-d+1 >= 2
        for j in range(1, d-2):
            assert min(q-j, q-j+a-3) >= 2
        if d >= 3:
            assert a/2+min(1, Q(6-d, 2)) >= 2
            assert a+Q(3-d, 2) == 2
        for j in range(d):
            assert Q(j, 2)+Q(d-1-j, 2) == a-1
            cases += 1
    return cases


if __name__ == "__main__":
    print("公共质量、线束和终止维数", overlap_test())
    print("同一对偶权重通过的子表数", packing_test())
    print("格点表各维的点数、行数、关联数和最大矩形面积", lattice_test())
    print("有权矩形逐子表核验", weighted_rectangles(), "组")
    print("联合剩余类核验", joint_residues(), "组")
    print("临界幂和维数递推核验", powers(), "组")
