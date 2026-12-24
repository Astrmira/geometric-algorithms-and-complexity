"""取整图投影的秩、右逆、取整残差与标记的有限核验。"""
from fractions import Fraction as F
from itertools import combinations, product

from rounded_hyperplanes import dot, rank


def dim(k):
    return k*(k+3)//2-1


def unit(i, k):
    return [int(b == i) for b in range(k)]


def image_basis(k, t, p):
    """取 T 为前 t 轴，缺少平方的方向为下一轴，J 为余下各轴。"""
    result = []
    for i in range(t+1, k):
        result.append(unit(i, k))
        for j in range(t):
            a = [0]*k
            a[i], a[j] = -p[j], -p[i]
            result.append(a)
    for i in range(t, k):
        for j in range(i, k):
            a = [0]*k
            a[i], a[j] = -p[j], -p[i]
            result.append(a)
    return result


def rank_check():
    count = 0
    for k in range(2, 21):
        for t in range(1, k):
            r = k-t
            for m in [t, t+1]:
                tangent = (m+1)*(r-1)+(k-m)*(k-m+1)//2
                assert tangent == dim(k)-dim(t+1)+t+1-m
            if k > 8:
                continue
            for dx in [(0,)*t, tuple(range(1, t+1))]:
                for n in product(range(-1, 2), repeat=r):
                    basis = image_basis(k, t, dx+n)
                    assert len(basis) == dim(k)-dim(t+1)+1
                    assert rank(basis) == (k if any(n[1:]) else r if n[0] else r-1)
                    count += 1
    print(f"二至二十维切空间计数、二至八维临界核的像秩核验 {count} 份。")


def right_inverse():
    count = 0
    for t in range(1, 5):
        for r in range(2, 5):
            x = list(range(1, t+1))
            for n in product(range(-2, 3), repeat=r):
                v = [0, *n[1:]]
                if not any(v):
                    continue
                nv = dot(v, v)
                s = dot(n, n)
                # B 取秩一，法向对称块按闭式构造，两个块分别清分母。
                a, b = x[::-1], list(range(2, r+2))
                cross = [[-i*j for j in v] for i in a]
                normal = [[-(b[i]*n[j]+b[j]*n[i])*s+dot(n, b)*n[i]*n[j]
                           for j in range(r)] for i in range(r)]
                assert [-dot(row, n) for row in cross] == [h*nv for h in a]
                assert [-dot(row, n) for row in normal] == [h*s*s for h in b]
                assert not dot([row[0] for row in cross], x)
                count += 1
    # 在两个活跃的下边界上，方向的两种符号有不同的可行性。
    for w, valid in [((3, 4), True), ((-3, 4), False), ((0, 5), True)]:
        assert any(all(sign*j >= 0 for j in w) for sign in (1, -1)) == valid
        if not valid:
            for n in product(range(15), repeat=2):
                assert dot(n, (-w[1], w[0]))**2 >= 9*dot(n, n)
    print(f"临界核的显式右逆核验 {count} 份，另核验相容、相反和相切三类边界。")


def covariance_check(m, angle):
    """用分数验证斜坐标的正则化残差，对每个共享刺点比较整组参数。"""
    groups = {}
    count = singular = 0
    i, j, h = angle
    assert i*i+j*j == h*h
    # 沿 X、Z 轴选参数，扣除基准斜率 (1/2,1/2)，再把实际参数移到网格。
    for a, c in product(range(m), (1, 2, 4)):
        p = max(0, min(m-1, (m*h+2*(a*i-c*j))//(2*h)))
        q = max(0, min(m-1, (m*h+2*(a*j+c*i))//(2*h)))
        if max(abs(2*h*p-m*h-2*(a*i-c*j)), abs(2*h*q-m*h-2*(a*j+c*i))) > 2*h:
            continue
        rows = []
        for u, v in product(range(m), repeat=2):
            x, z = F(i*u+j*v, h), F(i*v-j*u, h)
            y = (p*u+q*v)//m-F(u+v, 2)
            e = y-(a*x+c*z)/m
            assert abs(e) <= 3
            rows.append((x, z, y, x*x, x*z, x*y, z*y))
        for size in (1, 2, 3, len(rows)):
            for sample in combinations(rows, size):
                moment = tuple(sum(column)/size for column in zip(*sample))
                x, z, y, xx, xz, xy, zy = moment
                var = xx-x*x
                coef = (xz-x*z)/(var+1)
                d = zy-z*y-coef*(xy-x*y)
                residuals = [row[1]-z-coef*(row[0]-x) for row in sample]
                s = sum(u*u for u in residuals)/size+coef*coef
                assert dot(residuals, [row[0] for row in sample])/size == coef
                assert dot(residuals, [row[1] for row in sample])/size == s
                assert dot(residuals, [row[2] for row in sample])/size == d
                assert 0 <= coef*coef <= s <= 2*m*m
                assert (d-a*coef/m-c*s/m)**2 <= 9*(s-coef*coef)
                assert (d-c*s/m)**2 <= 16*s
                groups.setdefault(moment, []).append((a, c, d, s, residuals, sample))
                count += 1
                singular += not var
    varying = marked = 0
    for moment, data in groups.items():
        x, z, y, xx, xz, xy, zy = moment
        var = xx-x*x
        c0 = min(row[1] for row in data)
        assert len({row[2] for row in data}) == 1
        varying += len({row[3] for row in data}) > 1
        for a, c, d, s, residuals, sample in data:
            bound = F(16*m*m*c0, c)
            assert s <= bound
            assert any((row[0]-x)**2 <= 2*var and u*u <= 2*bound
                       for row, u in zip(sample, residuals))
            marked += 1
    assert marked == count and singular
    return count, singular, varying


def normalized_rank():
    count = 0
    for m in (7, 9, 11):
        for slopes in product(range(m), repeat=2):
            full, normalized = [], []
            for u, v in product(range(m), repeat=2):
                e = -(dot((u, v), slopes) % m)
                y = (dot((u, v), slopes)+e)//m
                common = [1, u, v, u*u, u*v, v*v]
                full.append(common+[y, u*y, v*y])
                normalized.append(common+[e, u*e, v*e])
            assert rank(full) == rank(normalized)
            if slopes == (0, 0):
                assert rank(full) == 6
            if slopes == (m//2, m//2):
                assert rank(full) == 9
            count += 1
    print(f"残差归一化前后的秩及退化行核验 {count} 份。")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    rank_check()
    right_inverse()
    normalized_rank()
    counts = [covariance_check(m, angle)
              for m in (3, 4, 5) for angle in ((1, 0, 1), (3, 4, 5), (4, -3, 5))]
    n, singular, varying = map(sum, zip(*counts))
    assert varying > 0
    print(f"核验 {n} 份有理表示，其中奇异协方差 {singular} 份，"
          f"共享矩且残差方差可变的组数为 {varying}。")
    print("取整超平面投影的有限核验通过。")
