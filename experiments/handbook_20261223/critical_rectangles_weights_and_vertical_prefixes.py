"""用精确有理数核验临界矩形、配权、前缀体积和竖直方向。"""
from fractions import Fraction as Q
from itertools import combinations, product
from math import prod


def dot(u, v):
    return sum(x*y for x, y in zip(u, v, strict=True))


def transpose(a):
    return list(map(list, zip(*a, strict=True)))


def multiply(a, b):
    cols = transpose(b)
    return [[dot(row, col) for col in cols] for row in a]


def reduce_matrix(a):
    """返回秩和主元乘积，方阵满秩时后者为行列式。"""
    t = [list(map(Q, row)) for row in a]
    r, value = 0, Q(1)
    for j in range(len(a[0])):
        i = next((k for k in range(r, len(t)) if t[k][j]), None)
        if i is None:
            continue
        if r != i:
            t[r], t[i] = t[i], t[r]
            value = -value
        value *= t[r][j]
        for k in range(r+1, len(t)):
            ratio = t[k][j]/t[r][j]
            if ratio:
                t[k] = [x-ratio*y for x, y in zip(t[k], t[r], strict=True)]
        r += 1
    return r, value


def determinant(a):
    r, v = reduce_matrix(a)
    return v if r == len(a) else Q(0)


def rectangle():
    count = 0
    for a in [Q(5, 2), Q(3), Q(5), Q(101)]:
        kappa, q = a/(2*a-1), a/(a-1)
        for x, y, z in product(range(15), repeat=3):
            assert max(y+z, q*(x-z)) >= kappa*(x+y)
            alpha, beta = max(0, kappa*(x+y)-x), max(0, kappa*(x+y)-y)
            assert x <= (a-1)*alpha+a*beta and y <= a*alpha+(a-1)*beta
            assert min(x+alpha, y+beta) <= a*(alpha+beta)
            count += 1
        for t in range(12):
            h = Q(1, 25)
            loss = a
            for _ in range(t):
                loss = (1-1/a)*loss+(2-1/a)*h
            assert loss+(1+t)*h <= a*(1-1/a)**t+(2*a+t)*h
    return count


def weights():
    """核对换行、行列式分布的边缘概率及端点少数边总量。"""
    count = 0
    for k in range(1, 5):
        g = 2*k+1
        rows = [[Q((j-3)**l) for l in range(k)] for j in range(g)]
        u = [Q(2**j, j+1) for j in range(g)]
        gram = multiply(transpose(rows), [[x*w for x in v] for w, v in zip(u, rows, strict=True)])
        den = determinant(gram)
        prob = {s:determinant([rows[j] for j in s])**2*prod(u[j] for j in s)/den
                for s in combinations(range(g), k)}
        assert sum(prob.values()) == 1
        for j, v in enumerate(rows):
            enlarged = [[x+u[j]*v[i]*v[l] for l, x in enumerate(row)] for i, row in enumerate(gram)]
            assert determinant(enlarged)/den-1 == sum(p for s, p in prob.items() if j in s)
        for l in range(g+1):
            assert min(k, l)*g-k*l >= k*min(l, g-l)
            high = set(range(g-l, g))
            more = high | {max(g-l-1, 0)}
            for s, p in prob.items():
                if len(more.intersection(s)) >= min(l, k):
                    continue
                j, i = min(high.difference(s)), min(set(s).difference(more))
                new = tuple(sorted(set(s).difference({i}) | {j}))
                ratio = determinant([rows[r] for r in new])/determinant([rows[r] for r in s])
                assert prob[new]*u[i] == p*ratio**2*u[j]
                count += 1
    edges = [(i, 3+j) for i, j in product(range(3), repeat=2)]
    for mask in range(1 << len(edges)):
        cnt = [sum(bool(mask >> j & 1) for j, e in enumerate(edges) if i in e) for i in range(6)]
        loss = sum(min(k, 3-k) for k in cnt)
        assert abs(3*sum(k >= 2 for k in cnt)-2*mask.bit_count()) <= loss
        assert loss >= sum((cnt[a] >= 2) != (cnt[b] >= 2) for a, b in edges)
    return count


def prefix():
    """加行时用 Gram 行列式检验体积增量，容许先有一段真核。"""
    count = 0
    for k in range(2, 9):
        mat = [[int(i == j) for j in range(k)] for i in range(k-1)]
        v = list(range(1, k))+[10**42]
        for j in range(23):
            new = [Q((-1)**i*(i+j)) for i in range(k-1)]+[Q(13**j, 10**34)]
            if j:
                den = determinant(multiply(transpose(mat), mat))
                num = determinant(multiply(transpose(mat+[new]), mat+[new]))
                energy = sum(dot(row, v)**2 for row in mat)
                assert dot(new, v)**2 > 100*energy
                assert num*energy >= den*(energy+dot(new, v)**2)
                count += 1
            mat.append(new)
    return count


def vertical():
    """三乘三格，固定横坐标。用四个锚点读回九点，微调横坐标消去非仿射真核。"""
    grid = list(product(range(3), repeat=2))
    rows = [[3*i+j for j in range(3)] for i in range(3)]
    cols = [[3*i+j for i in range(3)] for j in range(3)]
    lines = rows+cols+[[0, 4, 8], [2, 4, 6]]
    seed = [0, 2, 6, 8]
    y = [Q(j) for i, j in grid]
    count = 0
    for power in [0, 12, 53, 131]:
        t = Q(1, 10**power) if power else Q(0)
        x = [Q(i+4*j)+t*(a == 4) for a, (i, j) in enumerate(grid)]
        matrix = []
        for triple in lines:
            a, b, c = sorted(triple, key=lambda j:x[j])
            row = [Q(0)]*9
            row[b], row[a], row[c] = 1, -(x[c]-x[b])/(x[c]-x[a]), -(x[b]-x[a])/(x[c]-x[a])
            assert sum(row) == dot(row, x) == 0 and abs(dot(row, y)) <= t
            matrix.append(row)
        u = [None]*9
        for i, j in enumerate(seed):
            u[j] = [Q(i == k) for k in range(4)]
        for a, b, c in [rows[0], rows[2]]+cols:
            u[b] = [((x[c]-x[b])*s+(x[b]-x[a])*v)/(x[c]-x[a])
                    for s, v in zip(u[a], u[c], strict=True)]
        assert [u[j] for j in seed] == [[Q(i == k) for k in range(4)] for i in range(4)]
        assert reduce_matrix(matrix)[0] == 6+bool(power)
        assert reduce_matrix(multiply(matrix, u))[0] == 1+bool(power)
        for chosen in [matrix[:6], matrix[:7], matrix]:
            assert 9-reduce_matrix(chosen)[0] == 4-reduce_matrix(multiply(chosen, u))[0]
            count += 1
    return count


if __name__ == "__main__":
    print(f"矩形幂次 {rectangle()} 组，配权换行 {weights()} 次，"
          f"体积比较 {prefix()} 次，种子与竖直核 {vertical()} 组。")
