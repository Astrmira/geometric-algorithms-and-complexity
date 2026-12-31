"""有理数核验对偶差分、方向数、有限与无穷参数、曲线上命中的位置数。"""
from fractions import Fraction as Q
from math import comb, factorial, prod
from random import Random


def determinant(matrix):
    a = [list(map(Q, row)) for row in matrix]
    ans = Q(1)
    for i in range(len(a)):
        pivot = next((k for k in range(i, len(a)) if a[k][i]), None)
        if pivot is None:
            return 0
        if i != pivot:
            a[pivot], a[i] = a[i], a[pivot]
            ans = -ans
        ans *= a[i][i]
        for j in range(i+1, len(a)):
            if not a[j][i]:
                continue
            r = a[j][i]/a[i][i]
            for k in range(i, len(a)):
                a[j][k] -= r*a[i][k]
    return ans


def basis(d):
    return [(n-j, j) for n in range(d+1) for j in range(n+1)]


def difference():
    count = 0
    for d in range(1, 8):
        idx = basis(d-1)
        size = d*(d+1)//2
        assert len(idx) == size == len(basis(d))-d-1
        expected = prod(factorial(i)*factorial(j) for i, j in idx)
        for h in [Q(1, 2), Q(-1, 10**3), Q(1, 10**15)]:
            rows = []
            for s, b in idx:
                row = [Q(s**i)*((b+h)**(j+1)-b**(j+1))/(j+1) for i, j in idx]
                rows.append(row)
            # 除以各行弦高以后，每个单项式只多出低次项。
            assert determinant(rows) == expected*h**size
            count += 1
        h = Q(1, 10**15)
        rows = []
        for k, (s, b) in enumerate(idx):
            r = h if not k else Q(1, 10**6)
            rows.append([Q(s**i)*((b+r)**(j+1)-b**(j+1))/(r*(j+1)) for i, j in idx])
        assert determinant(rows)
        count += 1
    return count


def homogeneous():
    rng = Random(2384)
    count = 0
    for d in range(1, 12):
        f = {(i, j):rng.randrange(-7, 8) for i, j in basis(d)}
        for x, y in [(3, -1), (0, 1), (-2, 3)]:
            q = [0]*(d+1)
            for (i, j), v in f.items():
                for k in range(j+1):
                    q[i+k] += v*comb(j, k)*(-x)**k*y**(j-k)
            for a, b in [(1, -2), (0, 1), (3, 5), (2, 0), (5, 1)]:
                left = sum(q[k]*a**(d-k)*b**k for k in range(d+1))
                right = sum(v*b**i*(a*y-b*x)**j*a**(d-i-j) for (i, j), v in f.items())
                assert left == right
                count += 1
    return count


def coincidence():
    """共根处全行可重合，远离时用不同输入检验最多有 d 个精确命中。"""
    count = 0
    for d in range(1, 15):
        row = [(Q(x), 3*x+2+Q(x*(50-x), 10**6)) for x in range(51)]
        for a, b in [(0, 1), (1, 0), (1, 4), (3, 8)]:
            z = [a*y-b*x for x, y in row]
            assert len(set(z)) == len(z)
            q = [prod(v-c for c in z[:d]) for v in z]
            assert q.count(0) == d
            count += 1
        if d > 1:
            for root in range(1, d):
                q = [(y-root*x)*prod(root-k for k in range(1, d)) for x, y in row]
                assert q.count(0) == len(row)
                count += 1
    return count


if __name__ == "__main__":
    print(f"对偶差分体积 {difference()} 组，齐次代入 {homogeneous()} 组，"
          f"分离参数与公共根 {coincidence()} 组。")
