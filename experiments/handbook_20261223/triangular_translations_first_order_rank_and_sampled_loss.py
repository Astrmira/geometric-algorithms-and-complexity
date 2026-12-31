"""核对逐边平移、导数在核与余核间的秩、抽样坏方向的积分。"""
from fractions import Fraction as F
from math import comb
from random import Random


def rank(rows, prime=1000003):
    base = {}
    for s in rows:
        v = [x % prime for x in s]
        for j in range(len(v)):
            x = v[j]
            if not x:
                continue
            if j not in base:
                w = pow(x, -1, prime)
                base[j] = [a*w % prime for a in v]
                break
            v = [(a-x*b) % prime for a, b in zip(v, base[j])]
    return len(base)


def jets():
    rng = Random(2307)
    count = gain = 0
    for _ in range(40):
        n = rng.randrange(3, 6)
        edges = []
        for j in range(12):
            p = j % n
            q = (p+rng.randrange(1, n)) % n
            edges.append((p, q, rng.randint(-4, 4), rng.randint(-4, 4)))
        # 每个站点用一个变量。零次、一次和二次共用同一份边。
        def table(x):
            matrix = []
            for d in range(3):
                for value, (p, q, a, b) in zip(x, edges):
                    row = [0]*(3*n)
                    row[d*n+p] += a**d
                    for l in range(d+1):
                        row[l*n+q] -= comb(d, l)*b**l*value**(d-l)
                    matrix.append(row)
            return matrix

        z = [rng.randint(-10, 10) for _ in range(n)]
        x = [rng.randint(1, 9) if i < n else 0 for i in range(len(edges))]
        moved = [value+a*z[p]-b*z[q] for value, (p, q, a, b) in zip(x, edges)]
        c = table([0]*len(edges))
        assert rank(table(moved)) == rank(table(x))
        excess = rank(table(x))-rank(c)
        raw = []
        right = []
        for d in range(3):
            u, v = [], []
            for p, q, a, b in edges:
                first, second = [0]*n, [0]*n
                first[p], second[q] = a**d, b**d
                u.append([s-t for s, t in zip(first, second)])
                v.append(second)
            raw.append(u)
            right.append(v)
        deriva = 0
        for j in (1, 2):
            block = [s+[0]*n for s in raw[j-1]]
            block.extend([w*t for w in row]+s
                         for t, row, s in zip(x, right[j-1], raw[j]))
            increase = rank(block)-rank(raw[j-1])-rank(raw[j])
            low = rank(raw[j-1]+right[j-1][:n])-rank(raw[j-1])
            assert low <= rank(raw[j])-rank(raw[j][n:])+increase
            assert increase >= 0
            deriva += increase
        assert 0 <= deriva <= excess
        count += 1
        gain += deriva
    assert gain > 0
    return count, gain


def loss_integral():
    rng = Random(2309)
    count = 0
    for _ in range(12):
        vectors = [[rng.randrange(5) for j in range(4)] for i in range(6)]
        bad = [vectors[2], vectors[4]]
        n = len(vectors)
        defect = {}
        for mask in range(1 << n):
            s = [row for j, row in enumerate(vectors) if mask >> j & 1]
            defect[mask] = rank(s)+rank(bad)-rank(s+bad)
        for p in (F(1, 16), F(1, 5), F(1, 2), F(4, 5), F(1)):
            mean = integ = 0
            for mask, value in defect.items():
                l = mask.bit_count()
                mean += value*p**l*(1-p)**(n-l)
                if l == n:
                    continue
                weight = sum((-1)**b*comb(n-1-l, b)*p**(1+l+b)/(1+l+b)
                             for b in range(n-l))
                for j in range(n):
                    if mask >> j & 1:
                        continue
                    increment = defect[mask | (1 << j)]-value
                    assert increment in (0, 1)
                    integ += increment*weight
            assert mean == integ
            count += 1
    return count


if __name__ == "__main__":
    print("逐边三角平移组数与导数新增秩之和", jets())
    print("坏方向损失的逐子集精确积分核验数", loss_integral())
