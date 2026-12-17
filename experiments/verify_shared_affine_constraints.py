"""笔记 438–443 的精确复算。小表验证局部步骤，不代替一般证明。"""

from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations, combinations_with_replacement, product
from math import prod

from verify_ordered_affine_lifts import form, rank


def monomials(point, d):
    """列出给定次数内的单项式值，包括常数。"""
    return tuple(prod(v) for k in range(d + 1)
                 for v in combinations_with_replacement(point, k))


def check_thresholds():
    """穷举子集，分别检查包含最大的极小化集、秩增量和共同前缀。"""
    n = 8
    xs = [i % 4 for i in range(n)]
    base = [(x, i//4) for i, x in enumerate(xs)]
    prefixes = [(x, y, x*x, x*y, y*x*x) for x, y in base]
    sets = [tuple(i for i in range(n) if a >> i & 1)
            for a in range(1 << n)]
    table = {(i, d): [monomials(p[:i+1], d) for p in prefixes]
             for i in range(5) for d in range(3)}

    @lru_cache(None)
    def value(i, d, a):
        return rank(table[i, d][u] for u in sets[a])

    checks = free = 0
    for w in product((1, 2), repeat=4):
        weights = w + w[::-1]
        mass = [Q(sum(weights[u] for u in s), sum(weights)) for s in sets]
        for d in (1, 2):
            for lam in (1, 2, 3, 4, 5, 6, 7, 8, 10):
                old = (1 << n) - 1
                best = -lam
                for i in range(5):
                    obj = [value(i, d, a) - lam*mass[a]
                           for a in range(1 << n)]
                    opt = min(obj)
                    largest = 0
                    for a, v in enumerate(obj):
                        if v == opt:
                            largest |= a
                    assert obj[largest] == opt and largest & old == largest
                    assert opt >= best
                    if i:
                        delta = value(i, d, largest) - value(i-1, d, largest)
                        assert delta <= opt-best
                    if i <= 1:
                        for row in (15, 240):
                            if (largest & row).bit_count() > d:
                                assert largest & row == row
                    best, old = opt, largest
                    checks += 1
    for (a, b) in ((1, 2), (2, 2), (2, 4), (3, 4)):
        for t in (1, 2):
            for low in (0, 1):
                d = low+t
                rows, blocks = [], []
                for p in prefixes:
                    z = sum(11**j*p[j] for j in range(a, b+1))
                    zero, rest = monomials(p[:a], d), monomials(p[:a], low)
                    row = zero + tuple(z**k*m for k in range(1, t+1) for m in rest)
                    rows.append(row)
                    tests = []
                    for k in range(1, t+1):
                        start = len(zero)+(k-1)*len(rest)
                        tests.append((0,)*start+rest+(0,)*((t-k)*len(rest)))
                    blocks.append(tests)
                for mask in (255, 127, 119, 85, 15, 240, 51, 63):
                    sub = [rows[i] for i in sets[mask]]
                    size = rank(sub)
                    forced = [u for u in sets[mask]
                              if rank(sub+blocks[u]) == size]
                    gain = size-rank(monomials(prefixes[i][:a], d)
                                     for i in sets[mask])
                    assert gain >= t*rank(monomials(prefixes[i][:a], low)
                                          for i in forced)
                    free += len(forced)
    assert free > 0
    return checks, free


def check_dyadic():
    """同一前缀后面任意分叉，抵达目标层之前起始的区间要合计计数。"""
    total = 0
    for k in range(1, 5):
        n = 1 << k
        for h in range(1, 5):
            counts = {}
            for jumps_total in range(h):
                for jumps in combinations(range(1, n+1), jumps_total):
                    jumps = set(jumps)
                    roots = []

                    def visit(left, right):
                        if not any(left <= j <= right for j in jumps):
                            roots.append((left, right,
                                          1 + sum(j < left for j in jumps)))
                        elif left < right:
                            mid = (left+right)//2
                            visit(left, mid)
                            visit(mid+1, right)

                    visit(1, n)
                    assert sum(b-a+1 for a, b, _ in roots) == n-len(jumps)
                    for ell in range(1, n+1):
                        key = ell, tuple(sorted(j for j in jumps if j < ell))
                        counts.setdefault(key, set()).update(
                            (a, b, j) for a, b, j in roots if a <= ell)
            for items in counts.values():
                assert len(items) == len({(a, b) for a, b, _ in items})
                assert len(items) <= 2*h*(k+1)
                total += 1
    return total


def check_derivatives():
    """用符号恒等式复核重根、系数求导和隐函数分母次数。"""
    import sympy as s

    x, w, a, b, c = s.symbols("x w a b c")
    values = (2*x+1, x*x+3, x**3+x)
    z = sum(k*v for k, v in zip((a, b, c), values))
    for e in range(1, 5):
        poly = (w-z)**e*(w+7+x**2)
        q = s.diff(poly, w, e-1)
        den = s.diff(q, w)
        assert s.simplify(q.subs(w, z)) == 0
        for k, val in zip((a, b, c), values):
            assert s.simplify((s.diff(q, k)+den*val).subs(w, z)) == 0
    q = w**3+x*w+x**2-7
    den = s.diff(q, w)
    numer = x*w**2+w+x**3

    def tangent(f):
        return den*s.diff(f, x)-s.diff(q, x)*s.diff(f, w)

    diff = den*tangent(numer)-numer*tangent(den)
    second = den*tangent(diff)-3*diff*tangent(den)
    assert s.cancel(tangent(numer/den)/den-diff/den**3) == 0
    assert s.cancel(tangent(diff/den**3)/den-second/den**5) == 0
    assert s.Poly(second, x, w).total_degree() <= 15
    return 4

def check_prefixes():
    """检查将整组方程共用一个入样结果时，首次贡献秩的计数。"""
    rows = ((0, 1, 2, 6), (0, 3, 4, 6), (1, 3, 5, 6), (2, 4, 5, 6))
    equations = []
    first = {}
    for i, row in enumerate(rows):
        for u in row:
            if u in first:
                line = [0]*8
                line[2*i:2*i+2] = (u*u+1, 1)
                line[2*first[u]:2*first[u]+2] = (-u*u-1, -1)
                equations.append((u, line))
            else:
                first[u] = i

    @lru_cache(None)
    def dim(used):
        return rank(eq for j, (_, eq) in enumerate(equations) if used >> j & 1)

    exceptions = {}
    sum_rank = 0
    for mask in range(1 << len(first)):
        used, bad = 0, set()
        for j, (u, _) in enumerate(equations):
            other = used & sum(1 << k for k, (v, _) in enumerate(equations)
                                if v != u)
            if dim(other | (1 << j)) > dim(other):
                bad.add(u)
            if mask >> u & 1:
                used |= 1 << j
            if u not in bad:
                assert dim(used | (1 << j)) == dim(used)
        exceptions[mask] = bad
        assert sum(mask >> u & 1 for u in bad) <= dim(used)
        sum_rank += dim(used)
    for mask, bad in exceptions.items():
        for u in first:
            assert (u in bad) == (u in exceptions[mask ^ (1 << u)])
    assert sum(map(len, exceptions.values())) <= 2*sum_rank
    return len(exceptions)


def check_fixed_matrix():
    """在同一内点矩阵上复算所有外部三元组，内点不含任何目标。"""
    rho = Q(1, 2**100)
    total = 0
    for count in (4, 5, 6):
        slopes = [Q(10**4*1000**i) for i in range(count)]
        targets = [Q(j+1, count+1) for j in range(count)]
        offsets = [-x*x-s*x for x, s in zip(targets, slopes)]
        points = []
        rows = []
        out = []
        for s, b in zip(slopes, offsets):
            rows.append([len(points), len(points)+1])
            points.extend([(Q(0), b), (Q(1), b+s)])
        for i, j in combinations(range(count), 2):
            x = (offsets[j]-offsets[i])/(slopes[i]-slopes[j])
            assert 0 < x < 1
            y = slopes[i]*x+offsets[i]
            extra = rho**3 if (i, j) == (2, 3) else Q(0)
            rows[i].append(len(points))
            rows[j].append(len(points))
            points.append((x+extra, y))
        for i, x in enumerate(targets):
            f = [Q(0)]*len(points)
            f[2*i:2*i+2] = 1-x, x
            assert sum(v*y for v, (_, y) in zip(f, points)) == -x*x
            out.append(f)
        forms = [form(points, t) for row in rows for t in combinations(row, 3)]
        matrix = [vec for vec, _ in forms]
        err = max(abs(val) for _, val in forms)
        assert 0 < err < rho
        assert rank(matrix) == len(points)-2
        for triple in combinations(range(count), 3):
            coef, residual = form([(x, -x*x) for x in targets], triple)
            w = [sum(c*y for c, y in zip(coef, column)) for column in zip(*out)]
            assert sum(map(abs, w)) == 2 and sum(bool(y) for y in w) == 6
            assert sum(v*y for v, (_, y) in zip(w, points)) == residual
            assert abs(residual) > 2**80*err
            assert rank(matrix+[w]) == len(points)-2
            total += 1
    return total


if __name__ == "__main__":
    profiles, fibres = check_thresholds()
    print(f"核对秩阈值 {profiles} 项，自由纤维上的系数读数 {fibres} 项")
    print(f"核对不同跳变时间的共同历史 {check_dyadic()} 类")
    print(f"核对 {check_derivatives()} 种重根及两次隐式求导")
    print(f"核对全部 {check_prefixes()} 份标号样本的前缀秩")
    print(f"核对三张固定内点矩阵的 {check_fixed_matrix()} 个六项测试向量")
