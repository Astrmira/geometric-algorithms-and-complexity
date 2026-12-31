"""精确核对转动横坐标后的行内展开、子式拼接与弯曲点阵的真核。"""

from fractions import Fraction as F
from itertools import combinations, permutations, product
from math import comb, prod


def det(rows):
    n = len(rows)
    return sum((-1)**sum(i > j for i, j in combinations(p, 2))
               * prod(row[j] for row, j in zip(rows, p))
               for p in permutations(range(n)))


def transpose(m):
    return list(zip(*m))


def multiply(a, b):
    return [[sum(x*y for x, y in zip(row, col)) for col in transpose(b)] for row in a]


def adj(m):
    return [[(-1)**(i+j)*det([[x for h, x in enumerate(row) if h != i]
                               for k, row in enumerate(m) if k != j])
             for j in range(len(m))] for i in range(len(m))]


def check_minors():
    count = 0
    for t in range(-2, 3):
        j = [[1, 3*t, t], [-3, t*t, 4], [1, t, 2], [0, 2, -5]]
        c = [[1, t*t, 1], [t, t, 0], [-3, 1, t], [2, 1, 7]]
        g = multiply(transpose(j), j)
        for i in range(len(g)):
            g[i][i] += F(1, 49)
        a = adj(g)
        m = multiply(multiply(c, a), transpose(c))
        for l in range(1, 4):
            for h in combinations(range(len(c)), l):
                k = [[m[i][u] for u in h] for i in h]
                ch = [c[i] for i in h]
                v = multiply(multiply(a, transpose(ch)), adj(k))
                assert multiply(ch, v) == [[det(k)*int(i == u) for i in range(l)]
                                           for u in range(l)]
                assert multiply(multiply(transpose(v), g), v) == [
                    [det(g)*det(k)*x for x in row] for row in adj(k)]
                count += 1
    return count


def check_rotation():
    count = 0
    for d in range(1, 5):
        n = d+2
        x = [F(i, n-1) for i in range(n)]
        v = [a*(a-1)*(a+2) for a in x]
        s, b, r = F(-3, 7), F(4, 5), F(1, 701)
        for u in (F(-2), F(1, 7), F(9, 8)):
            y = [s*a+b+r*w for a, w in zip(x, v)]
            z = [a**(d+1)+(s+u)*w**2 for a, w in zip(x, v)]

            def test(values):
                return det([[a**i for i in range(d+1)]+[c] for a, c in zip(values, z)])

            left = test([h-(s+u)*a for a, h in zip(x, y)])
            right = (-u)**(d*(d+1)//2)*test([a-r*w/u for a, w in zip(x, v)])
            assert left == right and left
            count += 1
    return count


def rank(rows):
    basis = {}
    for row in rows:
        v = {j: F(x) for j, x in row.items() if x}
        while v:
            p = min(v)
            if p not in basis:
                basis[p] = {j: u/v[p] for j, u in v.items()}
                break
            a = v[p]
            for j, u in basis[p].items():
                y = v.get(j, 0)-a*u
                if y:
                    v[j] = y
                else:
                    v.pop(j, None)
    return len(basis)



def jet_dimension(x, v, d, k):
    # 常数项的原多项式略去，自一次项开始每阶允许任意 d 次式。
    columns = [(b, j) for b in range(k+1) for j in range(d+1) if b+j]
    rows = []
    for a in range(1, k+1):
        for z, w in zip(x, v):
            rows.append({i: comb(j, a-b)*z**(j-a+b)*w**(a-b)
                         for i, (b, j) in enumerate(columns) if 0 <= a-b <= j})
    return len(columns)-rank(rows)


def check_jets():
    x = [F(i) for i in range(-7, 8)]
    count = 0
    for v in ([a*a-49 for a in x], [1/(a+10)-(10-a)/51 for a in x],
              [int(a == 0) for a in x], [a**3-49*a for a in x]):
        assert v[0] == v[-1] == 0
        for d in range(1, 7):
            for k in range(1, d+1):
                value = jet_dimension(x, v, d, k)
                assert value <= d-k
                if v[7] != 0:
                    assert value == d-k
                count += 1
    return count


def rank_mod(rows, modulus):
    # 约化后仍非零的子式给出有理秩的下界。
    basis = {}
    for row in rows:
        v = {j: x % modulus for j, x in row.items() if x % modulus}
        while v:
            p = min(v)
            if p not in basis:
                inv = pow(v[p], -1, modulus)
                basis[p] = {j: u*inv % modulus for j, u in v.items()}
                break
            a = v[p]
            for j, u in basis[p].items():
                y = (v.get(j, 0)-a*u) % modulus
                if y:
                    v[j] = y
                else:
                    v.pop(j, None)
    return len(basis)


def check_curved_grid():
    modulus = 1000000007
    dims = []
    for d in range(1, 5):
        size = 4*d+6
        p = list(product(range(size), repeat=2))
        x = [a+size*b for a, b in p]
        # 保留同一个横坐标，把原方格的每条斜行压成严格凹的二次曲线。
        y = [10**6*b-z*z for (a, b), z in zip(p, x)]
        groups = []
        for da, db in [(0, 1)]+[(1, i) for i in range(-2, d+1)]:
            for a, b in p:
                if a+da*(d+1) < size and 0 <= b+db*(d+1) < size:
                    groups.append([(a+i*da)*size+b+i*db for i in range(d+2)])
        result = []
        for u in (x, [w-3*10**6*z for w, z in zip(y, x)]):
            rows = []
            for ids in groups:
                rows.append({i: pow(prod(u[i]-u[j] for j in ids if i != j), -1, modulus)
                             for i in ids})
            result.append(len(p)-rank_mod(rows, modulus))
        # 第一列有原方格的全部二元式，第二列有全部一元式，给出反向维数界。
        assert result == [(d+1)*(d+2)//2, d+1], (d, result)
        dims.append(tuple(result))
    return dims


if __name__ == "__main__":
    print(f"子式拼接 {check_minors()} 项，转动行列式 {check_rotation()} 项，"
          f"单行截断维数 {check_jets()} 项，弯曲方格转向前后核维数 {check_curved_grid()}，全部通过。")
