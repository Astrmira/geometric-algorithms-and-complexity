"""在有理数上核对两侧交换子秩、方格圈和，以及分割与合并的指数。"""

from fractions import Fraction as Q
from itertools import product
from math import comb


def monomials(d):
    return [(k, j, h) for k in range(1, d+1)
            for j in range(d-k+1) for h in range(d-k-j+1)
            if h or j > k]


def rank(rows):
    basis = {}
    for row in rows:
        v = {i: Q(t) for i, t in row.items() if t}
        while v:
            j = min(v)
            if j not in basis:
                basis[j] = {i: t/v[j] for i, t in v.items()}
                break
            mult = v[j]
            for i, t in basis[j].items():
                value = v.get(i, 0) - mult*t
                if value:
                    v[i] = value
                else:
                    v.pop(i, None)
    return len(basis)


def fields(d, dual):
    matrix = {}

    def insert(key, col, value):
        a = matrix.setdefault(key, {})
        a[col] = a.get(col, 0) + value

    def add(col, a, b, l, value):
        # 横、纵和方向的幂次依次为 a,b,l。
        if not value:
            return
        if l >= 2:
            insert((l, a, b), col, value)
        elif l == 1 and a:
            insert((-1, a-1, b), col, a*value)
        elif l == 0 and b:
            insert((-1, a, b-1), col, -b*value)

    for col, (k, j, h) in enumerate(monomials(d)):
        if dual:
            sign = (-1)**(h+1)
            add(col, j-1, h, k, j*sign)
            add(col, j, h-1, k+1, h*sign)
        else:
            for t in range(h+1):
                add(col, k-1+t, h-t, j+t, k*comb(h, t)*(-1)**t)
    return rank(v for key, v in matrix.items() if key[0] >= 2), rank(matrix.values())


def cycles(d):
    # 逐行存入生成森林的向量势，已访问两端的边给出一个圈和。
    base = monomials(d)
    grid = range(d+3)
    graph = {}
    for x, s, b in product(grid, repeat=3):
        point, line = (0, x, s*x+b), (1, s, b)
        weight = [x**k*s**j*b**h for k, j, h in base]
        graph.setdefault(point, []).append((line, -1, weight))
        graph.setdefault(line, []).append((point, 1, weight))
    potential = {}
    rows = []
    for root in graph:
        if root in potential:
            continue
        potential[root] = [0]*len(base)
        stack = [root]
        while stack:
            u = stack.pop()
            for v, sign, w in graph[u]:
                z = [a+sign*b for a, b in zip(potential[u], w)]
                if v not in potential:
                    potential[v] = z
                    stack.append(v)
                elif sign == 1:
                    rows.append({j: a-b for j, (a, b) in enumerate(zip(z, potential[v])) if a != b})
    return rank(rows)


def exponents():
    count = 0
    for dim, a, u, v, w in product(range(3, 10), range(3, 21), range(7), range(7), range(7)):
        k = Q(a, 2*a-1)
        mu, nu, omega = (Q(t, 2) for t in (u, v, w))
        point, line, flags = a-mu, a-nu, a+1-omega
        h, g = flags-line, flags-point
        balance = 3*flags-2*(point+line)+(dim-2)*(h+g)
        assert balance == (2*dim-1)*flags-dim*(point+line)
        cond = 1+nu <= 1+k*(2*nu+mu-omega)
        other = 1+mu <= 1+k*(2*mu+nu-omega)
        assert cond == (omega <= mu+nu/a)
        assert other == (omega <= nu+mu/a)
        if not (cond and other and min(h, g) > 0):
            continue
        assert balance >= (2*dim-1-a)*flags/(a+1)
        if a == 2*dim-1 and balance <= 0:
            assert mu == nu and omega == (1+Q(1, a))*mu
        count += 1
    return count


if __name__ == "__main__":
    ranks = []
    for d in range(2, 10):
        n = len(monomials(d))
        left, right = fields(d, False), fields(d, True)
        assert left[1] == right[1] == n
        if d == 2:
            assert left[0] == 0 and right[0] == 1
        ranks.append(n)
    tests = [cycles(d) for d in range(2, 6)]
    assert tests == ranks[:len(tests)]
    print(f"两侧含交换子秩 {ranks}，方格圈和秩 {tests}，"
          f"分割及合并指数 {exponents()} 组，全部通过。")
