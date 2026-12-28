"""检查投影偏导、跨段斜率、逐轮乘法和截断档的有限恒等式。"""

from itertools import combinations, product
from math import comb
from random import Random


def dot(left, right):
    return sum(x*y for x, y in zip(left, right, strict=True))


def projected_velocities():
    # 五个提升坐标依次为 y、-sy、x(y-sx)、-sx、x。
    # 以两条投影消去 y，先对交行方向求导，再变投影的一项。
    def normal(matrix, s, x, y):
        weights = [row[0]-s*row[1]+x*row[2] for row in matrix]
        dx = [(y-2*s*x)*row[2]-s*row[3]+row[4] for row in matrix]
        a, b = weights
        return (b*dx[0]-a*dx[1], -b, a)

    matrix = [[1, 1, 2, -2, 3], [3, 2, -1, 5, 4]]
    cases = roots = 0
    for x, y, s in product(range(-3, 4), repeat=3):
        intercept = y-s*x
        w = [s, -s*s, intercept, -s, 1]
        row = [1]+[dot(v, w) for v in matrix]
        q = normal(matrix, s, x, y)
        assert dot(q, row) == 0
        if q[2] == 0:
            roots += 1
        for pos in range(5):
            # 关系对单个投影元至多二次，对称差商给精确偏导。
            vals = []
            for u in (-1, 1):
                moved = [v[:] for v in matrix]
                moved[1][pos] += u
                vals.append(dot(normal(moved, s, x, y), row))
            assert vals[0]-vals[1] == 2*q[2]*w[pos]
            cases += 1
    assert 0 < roots < cases//5
    return cases, roots


def segmented_slopes():
    cases = 0
    # 两个跳变间各有一段，重根和段内截止均保留，末段不要求完整仿射。
    for base, v, w, t, cutoff in product(range(-2, 3), repeat=5):
        cutoff += 3
        x = t
        z = [x, base+v*x, 0, 0, base*base+w*x, 0]
        z[2] = z[1]+2*z[0]
        z[3] = 3*z[2]-z[0]
        z[5] = z[4]+z[3]+z[2]
        actual = [1, v, v+2, 3*(v+2)-1, w, w+4*(v+2)-1]
        for k in range(cutoff+1, 6):
            z[k] += 3*t*t+1
        # 用两个参数压成一根时，按真实重数提取给定仿射项。
        for alpha, beta in ((1, 2), (2, -3), (3, 1)):
            a = alpha*z[2]+beta*z[3]
            p = z[1]+2*z[0]
            q = 3*p-z[0]
            if cutoff >= 3:
                assert a == alpha*p+beta*q
            elif cutoff == 2:
                assert a == alpha*p+beta*(q+3*t*t+1)
            # (W-g)^e 除去 e-1 重导数后，系数偏导比值给出前缀。
            for e in (1, 2, 3):
                def shifted_coefficient(first, second, change):
                    # 展开 (W+H-g)^e 的 H^(e-1) 系数，再分别改动两个投影参数。
                    target = first*p+second*(q if cutoff >= 3 else q+3*t*t+1)
                    return sum(comb(e, j)*(-target)**(e-j)*comb(j, e-1)
                               *(a+change)**(j-e+1) for j in range(e-1, e+1))
                if cutoff >= 2:
                    assert shifted_coefficient(alpha, beta, 0) == 0
                    denom = shifted_coefficient(alpha, beta, 1)
                    assert denom == e
                    assert -shifted_coefficient(alpha+1, beta, 0) == denom*z[2]
                    assert -shifted_coefficient(alpha, beta+1, 0) == denom*z[3]
        slopes = [1, v if cutoff >= 1 else 0]
        slopes += [slopes[1]+2, 3*slopes[1]+5]
        slopes.append(w if cutoff >= 4 else 0)
        slopes.append(sum(slopes[2:5]))
        assert slopes[:cutoff+1] == actual[:cutoff+1]
        cases += 1
    for h, k in product(range(1, 6), repeat=2):
        assert sum(sum(exps) <= k for exps in product(range(k+1), repeat=h)) == comb(k+h, h)
    return cases


def multiply(a, b):
    assert len(a) == len(b)
    return [sum(a[i]*b[j-i] for i in range(j+1)) for j in range(len(a))]


def plus(a, b, scale=1):
    return [x+scale*y for x, y in zip(a, b, strict=True)]


def stopped_rows():
    gen = Random(1924)
    cases = 0
    for k, r, start in product((1, 2, 4, 7), (1, 2, 3, 5), (0, 1, 4, 9)):
        # 取最靠后的允许阶，含只比边界少一阶的情形。
        n = start+r*k-1
        if not n:
            continue

        def sample():
            return [gen.randint(-3, 3) for _ in range(n+1)]

        def prefix(a, stop):
            return a[:stop]+sample()[stop:]

        zero = [0]*(n+1)
        c = [0]+sample()[1:k]+zero[k:]
        d = [1]+sample()[1:k]+zero[k:]
        slope, intercept = sample(), sample()
        table = []
        for x in range(-3, 4):
            e = zero[:k]+sample()[k:]
            xp = plus(plus(c, d, x), e)
            yp = plus(multiply(slope, xp), intercept)
            yp[n] += x*x
            table.append((x, e, yp, prefix(slope, start)))
        power = [1]+zero[1:]
        for j in range(r):
            nxt = multiply(power, d)
            stop = min(n, start+(j+1)*k)
            expected = multiply(nxt, slope)
            rows = []
            for x, e, yp, guess in table:
                data = plus(multiply(power, yp), multiply(guess, e), -1)
                rows.append(data)
            decoded = plus(rows[4], rows[3], -1)
            assert decoded[:stop] == expected[:stop]
            for pos, (x, e, yp, _) in enumerate(table):
                assert rows[pos][:stop] == plus(rows[3], decoded, x)[:stop]
                table[pos] = x, e, yp, prefix(decoded, stop)
                if j == r-1:
                    assert rows[pos][n]-rows[3][n]-expected[n]*x == x*x
            power = nxt
            cases += 1
    return cases


def determinant(triple, data):
    a, b, c = triple
    return (b-a)*(data[c]-data[a])-(c-a)*(data[b]-data[a])


def horizontal_blocks():
    count = 0
    for onset in (1, 3, 7, 11, 15):
        cols = [[j*x+1+(x*x if j == onset else 0) for x in range(9)] for j in range(1, 17)]
        for k in (1, 2, 4, 8, 16):
            block = cols[k-1:min(len(cols), 2*k-1)]
            packed = [sum(10000**j*col[x] for j, col in enumerate(block)) for x in range(9)]
            for triple in combinations(range(9), 3):
                assert (determinant(triple, packed) == 0) == all(
                    determinant(triple, col) == 0 for col in block)
                count += 1
    return count


if __name__ == "__main__":
    tested, exceptional = projected_velocities()
    print("投影求导等式", tested, "项，含所选分母为零的交点", exceptional, "个。")
    print("分段斜率、截止和自由参数计数通过，数据组", segmented_slopes(), "组。")
    print("逐轮清伸缩因子和末阶弯曲读数通过，共", stopped_rows(), "轮。")
    print("横向分档合并的三点共线关系通过，共", horizontal_blocks(), "项。")
