"""手册第二问 1893 至 1895。复算整行扩充、重复组配对、分支与公共误差。"""
from fractions import Fraction as Q
from itertools import combinations, product
from collections import Counter, defaultdict
from sympy import Matrix, Poly, diff, resultant, symbols


def expand_rows(rows, known, k, missing):
    """按第 1893 篇的一步规则，并行加入整行和相交点。"""
    result = set(known)
    marked = []
    for label, row in rows.items():
        hits = sorted(row & known)
        if len(hits) >= 2:
            marked.append(row)
        if any((label, xs) not in missing for xs in combinations(hits, k)):
            result.update(row)
    count = Counter(p for row in marked for p in row)
    return result | {p for p in count if count[p] >= 2}


def regroup(mod, shift, k):
    """用整数点和三组方向，按同组重复与否分别清点见证。"""
    points = set(product(range(8), range(10)))
    rows = defaultdict(set)
    for x, y in points:
        for slope in (-1, 0, 1):
            rows[slope, y - slope*x].add((x, y))
    rows = {label: row for label, row in rows.items() if len(row) >= k+1}
    residual = {p for p in points if (3*p[0] + p[1] + shift) % 11}
    groups = defaultdict(set)
    for p in residual:
        groups[(p[0] + shift*p[1]) % mod].add(p)
    missing = {(label, tuple(sorted(row)[:k])) for label, row in rows.items()}
    designations = {label: [j for j, group in groups.items()
                            if len(group & row) >= 2] for label, row in rows.items()}
    # 分别取每行一组、两组，见证可以只用所选的一部分行。
    total = 0
    for g in (1, 2):
        chosen = {label: sorted(js)[:g] for label, js in designations.items() if len(js) >= g}
        by_group = {j: [label for label in chosen if j in chosen[label]] for j in groups}
        occurrences = {(p, j): [label for label in by_group[j] if p in rows[label]]
                       for p in residual for j in groups}
        assert sum(map(len, occurrences.values())) == g*sum(len(residual & rows[i]) for i in chosen)
        singles = Counter()
        for j, group in groups.items():
            output = expand_rows(rows, group, k, missing)
            for p in residual:
                n = len(occurrences[p, j])
                if n >= 2:
                    assert p in output
                if n == 1:
                    singles[p] += 1
        same = different = 0
        for j, l in product(groups, repeat=2):
            output = expand_rows(rows, groups[j] | groups[l], k, missing)
            for p in residual:
                first, second = occurrences[p, j], occurrences[p, l]
                if len(first) == len(second) == 1:
                    if first == second:
                        same += 1
                    else:
                        assert p in output
                        different += 1
        assert same + different == sum(v*v for v in singles.values())
        assert same <= g*g*sum(len(residual & rows[i]) for i in chosen)
        total += different
    # 每个非重复组在同一行上只对应一个点。
    available = 0
    for label, row in rows.items():
        hits = {j: next(iter(row & s)) for j, s in groups.items() if len(row & s) == 1}
        for keys in combinations(hits, k):
            items = tuple(sorted(hits[j] for j in keys))
            if (label, items) not in missing:
                output = expand_rows(rows, set().union(*(groups[j] for j in keys)), k, missing)
                assert row <= output
                available += 1
    return total, available


def residual_cover():
    """穷举求最小覆盖数，并检查未删点的统一上限。"""
    p = set(product(range(3), repeat=2))
    rows = {i: {(i, y) for y in range(3)} for i in range(3)}
    rows.update({3+i: {(x, i) for x in range(3)} for i in range(3)})
    base = [frozenset([x]) for x in sorted(p)]
    records = 0
    for k in (2, 3):
        family = sorted({frozenset(expand_rows(rows, set(z), k, set()))
                         for z in combinations(sorted(p), k)}, key=lambda s: tuple(sorted(s)))
        for goal in range(2, 10):
            q = next(q for q in range(1, 10) if any(
                len(set().union(*sets)) >= goal for sets in combinations(family, q)))
            residual = set(p)
            used = 0
            for member in family:
                if q*len(member & residual) > 2*len(p):
                    residual -= member
                    used += 1
            assert used < q and len(p - residual) < goal
            for i in range(1, k+1):
                for sets in combinations(base, i):
                    output = expand_rows(rows, set().union(*sets), k, set())
                    assert q*len(output & residual) <= 2*len(p)
                    records += 1
    return records


def algebraic_cells():
    """含重根及专化降次的例子，比较截次矩阵的秩与实际公因式次数。"""
    x, t, z = symbols("x t z")
    f = (t*x*x+x-t)*(x-t)**2*(x+1)
    g = (x-t)*(x-1)**2
    samples = 0
    for a in range(-4, 5):
        h = Poly(f.subs(t, a), x)
        for b in (Poly(g.subs(t, a), x), h.diff()):
            u, v = h.degree(), b.degree()
            columns = [h.as_expr()*x**i for i in range(v)] + [b.as_expr()*x**i for i in range(u)]
            mat = Matrix([[Poly(y, x).nth(j) for y in columns] for j in range(u+v)])
            assert u+v-mat.rank() == h.gcd(b).degree()
            samples += 1
        roots = sorted(set(h.ground_roots()))
        signs = {tuple(int(r > 0) - int(r < 0) for r in
                       [int(diff(h.as_expr(), x, j).subs(x, p).p) for j in range(1, h.degree()+1)])
                 for p in roots}
        assert len(signs) == len(roots)
    # 两个参数约束给出的公共残差临界值可直接由结式读出。
    for a in range(1, 18):
        boundary = resultant(t*t - 2 - z, t*t - (2 + a) + z, t)
        assert (boundary - (2*z-a)**2).expand() == 0
        assert Q(a, 2) > Q(1, 1+sum(abs(int(i)) for i in Poly(boundary, z).all_coeffs()))
    return samples


def exponents():
    """用有理数检查覆盖数上界代回后的两项与矛盾方向。"""
    count = 0
    for k in range(2, 19):
        for b in range(1, 101):
            beta = Q(b, 100)
            if (k-2)*beta >= 1:
                continue
            eps = min(beta/5, (1-beta*(k-2))/(3*k))
            assert 2*beta > 3*eps
            assert k*eps+(k-2)*(1+beta) <= k*eps+(k-1)*(1+beta)-beta < k
            count += 1
    return count


if __name__ == "__main__":
    counts = [regroup(mod, shift, k) for mod, shift, k in product((3, 5, 7), range(3), (2, 3, 4))]
    pairs, tuples = map(sum, zip(*counts))
    assert pairs and tuples
    print("分组样本", len(counts), "异行见证", pairs, "非重复输入", tuples)
    print("剩余点覆盖核验", residual_cover(), "组，截次矩阵", algebraic_cells(), "组，指数", exponents(), "组。")
