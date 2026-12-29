"""以有理数对照乘积下标的加法关系、插入行、曲率界和标记预算。"""

from fractions import Fraction as Q
from itertools import combinations, product


def quotient(points):
    """用全部二和关系消元。每个像由自由坐标上的一行给出。"""
    n = len(points)
    equations = {}
    sums = {}
    for i in range(n):
        for j in range(i, n):
            k = tuple(a+b for a, b in zip(points[i], points[j]))
            if k not in sums:
                sums[k] = i, j
                continue
            x, y = sums[k]
            row = [Q((i == z)+(j == z)-(x == z)-(y == z)) for z in range(n)]
            for c, old in equations.items():
                if row[c]:
                    row = [u-row[c]*v for u, v in zip(row, old)]
            if any(row):
                c = next(k for k, a in enumerate(row) if a)
                equations[c] = [t/row[c] for t in row]
    free = sorted(set(range(n))-equations.keys())
    coords = {i: tuple(Q(k == i) for k in free) for i in free}
    for c, row in reversed(list(equations.items())):
        coords[c] = tuple(-sum(row[i]*coords[i][j] for i in coords) for j in range(len(free)))
    assert len(set(coords.values())) == n
    new_sums = {tuple(a+b for a, b in zip(u, v)) for u, v in product(coords.values(), repeat=2)}
    assert len(new_sums) == len(sums)
    if len(free) >= 3:
        assert len(sums) >= 3*n-3
    elif len(free) == 2:
        for i in range(n):
            diff = [x-y for x, y in zip(coords[i], coords[0])]
            basis = [x-y for x, y in zip(coords[1], coords[0])]
            c = next(j for j, x in enumerate(basis) if x)
            val = diff[c]/basis[c]
            assert diff == [val*x for x in basis]
            assert all(points[i][j]-points[0][j] == val*(points[1][j]-points[0][j])
                       for j in range(len(points[0])))
    return len(free)-1


def sumsets():
    counts = [0, 0, 0]
    for grid in (list(product(range(3), repeat=2)), [(i,) for i in range(10)]):
        for n in range(2, len(grid)+1):
            for points in combinations(grid, n):
                r = quotient(points)
                counts[min(r, 3)-1] += 1
    for a, b in product(range(1, 14), repeat=2):
        # 两条平行直线上的两段等差点集恰有三倍减三个二和。
        rows = [(i, 0) for i in range(a)]+[(i, 1) for i in range(b)]
        assert len({(x+y, i+j) for x, i in rows for y, j in rows}) == 3*(a+b)-3
    return counts


def insertions():
    counts = [0, 0, 0]
    for n, gap, left in product(range(1, 20), range(1, 15), (False, True)):
        for j in range(1, 120):
            start = Q(-j, 5) if left else gap+Q(j, 5)
            bound = 0 if left else gap
            if left:
                exponents = [start+k*Q(gap, 2) for k in range(2*n+1)]
            else:
                exponents = [start-k*Q(gap, 2) for k in range(2*n+1)]
            if bound in exponents:
                counts[0] += 1
            elif (mid := next((e for e in exponents if 0 < e < gap), None)) is not None:
                assert min(mid, gap-mid) >= Q(1, 10)
                counts[1] += 1
            else:
                assert min(abs(start), abs(start-gap)) > n*gap
                counts[2] += 1
    assert all(counts)
    return counts


def rank_budget():
    count = 0
    for d0 in range(1, 80):
        for m in range(6*d0-2, 6*d0+5):
            for s in range((2*m+1)//3+1):
                assert m-s >= d0
                if s > (m+1)//2:
                    assert 4*s > 2*m+3 and 3*s-1 > 2*m-s
                    continue
                for ell in range(1, s+1):
                    a = m-s-ell
                    b = max(0, s+2*ell-m-1)
                    assert max(a, b) >= d0
                    count += 1
    return count


def marker_count():
    total = 0
    for k in range(3, 10001):
        d = 25*k-33
        m = d-k+1
        assert m == 6*(4*k-5)-2
        assert (d+33)//25 == k and (d+32)//25 == k-1
        assert k+(d+1)//2 <= d-k
        assert 2*k-3 <= d-k and 2*(d-k) >= d
    for k in range(3, 100):
        d = 25*k-33
        for h in range(k+1):
            for inserted in range(max(1, h)):
                visible = d+1-h+inserted
                assert h+(visible+1)//2 <= d-k
                total += 1
    return total


if __name__ == "__main__":
    print("投影行二和的商空间仿射维数为一、二、至少三的点集数", *sumsets())
    print("半整数次比值依次产生读数、插入、强分离的组数", *insertions())
    print(f"错位时的指标数和两种锚点余量 {rank_budget()} 组。")
    print(f"读数行、插入行与未读行的标记数 {marker_count()} 组，另核对三至一万的全部起始维数。")
