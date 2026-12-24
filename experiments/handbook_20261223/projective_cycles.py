"""用整数、有理数和模素数的非零子式复算低次延拓及回路的归一化。"""
from fractions import Fraction as F
from itertools import combinations, permutations, product
from math import comb, prod


def minor_rank(rows, prime=1000003):
    # 所有传入矩阵都是整数矩阵。非零模素数子式给出有理秩下界。
    pivots = {}
    for original in rows:
        row = {j: a % prime for j, a in original.items() if a % prime}
        while row:
            q = min(row)
            if q not in pivots:
                scale = pow(row[q], -1, prime)
                pivots[q] = {j: a*scale % prime for j, a in row.items()}
                break
            w = row[q]
            for j, a in pivots[q].items():
                t = (row.get(j, 0) - w*a) % prime
                if t:
                    row[j] = t
                else:
                    row.pop(j, None)
    return len(pivots)


def grid_rows(n):
    # 从每条格点直线首点开始，横、纵、斜向的间隔各自相等。
    def inside(x, y):
        return 0 <= x < n and 0 <= y < n

    for dx, dy in [(1, 0), (0, 1), (1, 1), (1, -1), (1, 2), (2, 1)]:
        for x, y in product(range(n), repeat=2):
            if inside(x-dx, y-dy):
                continue
            line = []
            while inside(x, y):
                line.append(x*n+y)
                x, y = x+dx, y+dy
            if len(line) >= 2:
                yield (dx, dy), line


def differences(line, degree):
    p = degree+1
    for t in range(len(line)-p):
        yield {line[t+j]: (-1)**j*comb(p, j) for j in range(p+1)}


def check_grid():
    tests = 0
    for n in range(6, 12):
        rows = list(grid_rows(n))
        for d in range(4):
            rank = minor_rank(q for _, line in rows for q in differences(line, d))
            # 二元多项式给出反向的维数下界，在每个方向用高阶差分限制。
            # 六至八阶网格只有四个方向有五点长行，额外容许 x³y−xy³。
            extra = int(d == 3 and n < 9)
            assert n*n-rank == comb(d+2, 2)+extra, (n, d, rank)
            tests += 1
        motion = []
        for (u, v), line in rows:
            for col in [0, n*n]:
                motion.extend({col+i: w for i, w in q.items()} for q in differences(line, 2))
            for q in differences(line, 1):
                normal = {i: -v*w for i, w in q.items()}
                normal.update({n*n+i: u*w for i, w in q.items()})
                motion.append(normal)
        assert 2*n*n-minor_rank(motion) == 8
        tests += 1
    return tests


def det2(a, b):
    return a[0]*b[1]-a[1]*b[0]


def project(matrix, p):
    return tuple(sum(a*b for a, b in zip(row, p)) for row in matrix)


def check_joint():
    tests = 0
    for n in (10, 19, 31):
        pts = [(a, b, 1) for a, b in product(range(n), repeat=2)]
        for r in range(1, 4):
            pairs = [(i, j) for i in range(r+1) for j in range(r-i+1)]

            def values(v):
                x, y, z = v
                return [x**i*y**j*z**(r-i-j) for i, j in pairs]

            def eval_rows():
                for v in pts:
                    t = project(((1, 2, 4), (2, -1, 5), (1, 3, 1)), v)
                    yield dict(enumerate(a*b for a in values(v) for b in values(t)))

            rank = minor_rank(eval_rows())
            # 共同换图后是全体二倍次数齐次式的限制。只用横、纵两类行检查秩界。
            assert rank == comb(2*r+2, 2)
            b = 2*r+1
            assert rank*4*(n-b)**2 <= 2*n*b*n*n
            tests += 1
    return tests


def row_coordinates(x, anchors):
    xa, xb, xc = anchors
    alpha = (x-xb)/(xa-xb)
    beta = 1-alpha
    first = (xc-xb)/(xa-xb)
    second = 1-first
    t1, t2 = alpha/first, beta/second
    lam = t1 if abs(t1) >= abs(t2) else t2
    return (t1/lam, t2/lam), lam


def check_cycles():
    base = [F(i, 101) for i in range(1, 95)]
    variations = 0
    reads = 0
    for m in range(3, 12):
        # 每行经过相邻的两个圈点，再有四个不与别行共用的标号。
        rows = [[i, (i+1) % m, *(m+4*i+j for j in range(4))] for i in range(m)]
        for shift in range(7):
            labels = [[line[j] for j in list(permutations(range(6), 3))[17*shift]]
                      for line in rows]

            def calculate(xs):
                def pair(v, anchors):
                    return row_coordinates(xs[v], [xs[z] for z in anchors])

                coords = {(i, v): pair(v, labels[i])
                          for i, line in enumerate(rows) for v in line}
                ratio = prod(coords[i, i][1]/coords[i, (i+1) % m][1] for i in range(m))
                return coords, ratio

            data, cycle = calculate(base)
            for s, t in product(range(1, 5), range(-2, 4)):
                if s == 2*t:
                    continue
                image = [(s*x+t)/(2*x+1) for x in base]
                new, value = calculate(image)
                assert value == cycle
                assert all(data[key][0] == new[key][0] for key in data)
                variations += 1
            # 删去最后一条边形成树，沿主路径传播点、行的归一化因子。
            g, h = {0: F(1)}, {}
            for i, row in enumerate(rows):
                h[i] = g[i]*data[i, i][1]
                for v in row[1:]:
                    if v not in g:
                        g[v] = h[i]/data[i, v][1]

            def lift(i, v):
                t, lam = data[i, v]
                mu = g[v]*lam/h[i]
                assert mu == (1/cycle if (i, v) == (m-1, 0) else 1)
                return t[0]*mu, t[1]*mu

            # 任取一行，使第三分量服从本行的任意仿射关系。
            for i, row in enumerate(rows):
                vectors = {v: lift(i, v) for v in row}
                q = {v: (g[v]*base[v], g[v], g[v]*(3*base[v]+2)) for v in row}
                for u, z in combinations(row, 2):
                    den = det2(vectors[u], vectors[z])
                    assert den
                    for v in row:
                        cu = det2(vectors[v], vectors[z])/den
                        cz = det2(vectors[u], vectors[v])/den
                        assert all(cu*q[u][j]+cz*q[z][j] == q[v][j] for j in range(3))
                        reads += 1
    return variations, reads


if __name__ == "__main__":
    print("标量多项式和射影运动维数核验", check_grid(), "组")
    print("双齐次求值秩与行投影界核验", check_joint(), "组")
    changes, solves = check_cycles()
    print("射影换图后的逐行参数与回路乘积", changes, "组，齐次插值", solves, "次")
