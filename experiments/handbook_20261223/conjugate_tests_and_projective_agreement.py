"""第 1608–1613 篇的整数核验，覆盖共轭支集、导数秩、切片和射影对齐。"""

from collections import Counter
from itertools import product
from math import comb, gcd


def rank(rows):
    """用整数行运算计算有理秩。"""
    basis = {}
    for row in rows:
        x = list(row)
        for j, y in enumerate(x):
            if not y:
                continue
            if j not in basis:
                basis[j] = x
                break
            v = basis[j]
            x[:] = [v[j]*a-y*b for a, b in zip(x, v)]
            d = gcd(*x) or 1
            x[:] = [a//d for a in x]
    return len(basis)


def support_check(mat):
    """列群的成员关系在所选各行中完全相同才分在同一类。"""
    rows = [tuple(x != 0 for x in row) for row in mat]
    t = sum(rows[0])
    k = len(rows[0])
    assert all(sum(row) == t for row in rows)
    groups = Counter(zip(*rows))
    a = next(iter(groups.values()))
    assert all(any(key) and v == a for key, v in groups.items())
    selected = []
    covered = set()
    for i, row in enumerate(rows):
        used = {j for j, x in enumerate(row) if x}
        if used-covered:
            covered |= used
            selected.append(i)
    assert len(covered) == k
    keys = list(zip(*(rows[i] for i in selected)))
    for i, row in enumerate(rows):
        refined = [u+(v,) for u, v in zip(keys, row)]
        if len(set(refined)) > len(set(keys)):
            selected.append(i)
            keys = refined
    assert len(selected) < 2*k and len(set(keys)) == k//a
    r = rank(mat[i] for i in selected)
    assert r*(t+a) >= 2*k
    return r, t, a


def support_examples():
    count = 0
    for k in range(2, 9):
        for v in product((-1, 0, 1), repeat=k):
            if not any(v):
                continue
            mat = [v[i:]+v[:i] for i in range(k)]
            support_check(mat)
            # 固定支集但允许原来互为平移的非零偏导各自变化。
            perturbed = [[x*(1+(i+3*j)**2) for j, x in enumerate(row)]
                         for i, row in enumerate(mat)]
            support_check(perturbed)
            count += 2
    for a in range(1, 7):
        for l in range(1, 11):
            mat = [[i*i-j*j for j in range(l+1) for _ in range(a)]
                   for i in range(l+1)]
            assert support_check(mat) == (2, a*l, a)
            assert rank(mat) == 2
            count += 1
    return count


def determinant_orders():
    """直接数标准单项式和最便宜的不同导数，再核对累加公式。"""
    count = 0
    for n in range(2, 8):
        s = n-1
        for d in range(2, 7):
            for l in range(d, d+22):
                terms = [comb(n-1+j, j)-(comb(n-1+j-d, j-d) if j >= d else 0)
                         for j in range(l+1)]
                size = sum(terms)
                assert size == comb(n+l, n)-comb(n+l-d, n)
                w = sum(j*q for j, q in enumerate(terms))
                assert w == n*(comb(n+l, n+1)-comb(n+l-d, n+1))-d*comb(n+l-d, n)
                top = 0
                while comb(s+top, s) < size:
                    top += 1
                e = top*size-sum(comb(j+s, s) for j in range(top))
                assert e == top*size-comb(s+top, s+1)
                assert w < e
                count += 1
    return count


def drops():
    """用不等边长的代表性取值核对各层剩余维数和后缀不等式。"""
    num = 0
    for n in range(1, 7):
        for seq in product(range(n+1), repeat=n):
            if any(sum(seq[j:]) > n-j for j in range(n)):
                continue
            for j in range(n):
                powers = [1+(i >= j) for i in range(n)]
                assert sum(r*p for r, p in zip(seq, powers)) <= sum(powers)
                num += 1
    return num


def quadratic_box(h):
    """同时限制两个实嵌入，用平方消去根号。"""
    return [(a, b) for a in range(-h, h+1) for b in range(-h, h+1)
            if 2*b*b <= (h-abs(a))**2]


def conjugate_examples():
    """在二次域盒上分别检查恒等对齐、交换两轴和每行的迹方程。"""
    total = 0
    for h in range(2, 8):
        small = quadratic_box(h)
        big = quadratic_box(h*h)
        assert sum(a == 0 for a, b in small) == 1+2*max(b for a, b in small)
        identity = swap = 0
        for (a, b), (c, d) in product(small, big):
            identity += int(b == 0 and d == 0)
            swap += int((a, -b) == (c, d))
            total += 1
        assert identity == (2*h+1)*(2*h*h+1)
        assert swap == len(small)
    return total


def main():
    print("共轭支集、逐行变化的偏导与取等核验", support_examples(), "组")
    print("标准单项式和导数次数核验", determinant_orders(), "组")
    print("不等边长的维数下降核验", drops(), "组")
    print("二次域盒和两种射影对齐核验", conjugate_examples(), "组")


if __name__ == "__main__":
    main()
