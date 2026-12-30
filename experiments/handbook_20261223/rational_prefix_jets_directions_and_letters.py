"""核对截止区间的首系数、非恒分母下的系数检验和两类长行例子。"""
from fractions import Fraction as F
from itertools import combinations, product
from math import comb, prod
from collections import Counter


def inverse(rows):
    """用有理数消元，奇异时返回空表。"""
    n = len(rows)
    a = [[F(x) for x in row] + [F(i == j) for j in range(n)]
         for i, row in enumerate(rows)]
    for i in range(n):
        pos = next((j for j in range(i, n) if a[j][i]), None)
        if pos is None:
            return []
        a[i], a[pos] = a[pos], a[i]
        a[i] = [x / a[i][i] for x in a[i]]
        for j in range(n):
            if i != j and a[j][i]:
                a[j] = [x - a[j][i] * y for x, y in zip(a[j], a[i])]
    return [row[n:] for row in a]


def mul(a, b):
    c = [0] * len(a)
    for i, x in enumerate(a):
        for j, y in enumerate(b[:len(a) - i]):
            c[i+j] += x*y
    return c


def check_prefix(a, x):
    """最低次可能严格大于零，须先除去共同消失因子。"""
    n = 8
    var = [0, 1]+[0]*(n-2)
    c1, c2 = [1, -2]+[0]*(n-2), [0, 3]+[0]*(n-2)
    q = x**a + 4
    roots = (x**a + 7, 1 - 2*x)
    tails = (x**(a+3), 4 - x**(a+2))
    for target in (F(roots[0], q), F(roots[1], q), F(7, 5)):
        w = [target]+[0]*(n-1)
        val = mul(var, var)
        for r, v in zip(roots, tails):
            val = mul(val, [q*y - r*u - q*v*s for y, u, s in zip(w, c1, c2)])
        assert val[:2] == [0, 0]
        assert val[2] == prod(q*target - r for r in roots)
    for r, v in zip(roots, tails):
        w = [F(r, q)*u + v*s for u, s in zip(c1, c2)]
        assert [q*y-r*u-q*v*s for y, u, s in zip(w, c1, c2)] == [0]*n


def directions(a, d):
    power = a+1
    bs = sorted((v for v in product(range(power+1), repeat=d)
                 if sum(v) <= power), key=sum)
    indices = [(power-sum(b),)+b for b in bs]
    mat = [[prod(x**k for x, k in zip((1,)+b, exp))
            for exp in indices] for b in bs]
    n = len(bs)
    assert n == comb(a+d+1, a+1)
    inv = inverse(mat)
    assert inv
    # 以非恒分母把每条方向的参数改成 s/(1+cs)。
    # 对所有次数至多 a 的行内多项式，分母 (1+cs)^a 都能消去。
    for i, b in enumerate(bs):
        c = (i % 4)+1
        linear = [1, c]+[0]*a
        recip = [(-c)**k for k in range(a+2)]
        delta = [0]+recip[:-1]
        q = [1]+[0]*power
        for _ in range(a):
            q = mul(q, linear)
        w = q
        assert not w[-1]
        for k in range(1, power+1):
            w = mul(w, delta)
            assert w[-1] == int(k == power)
        for j in range(n):
            assert sum(x*inv[k][j] for k, x in enumerate(mat[i]))*w[-1] == (i == j)
    return n


def words(a, q, b, length):
    """逐行检查词的划分，解插值方程核对是否有额外相合。"""
    k = (q+b-1)//b
    n = q*k**length
    total = 0
    for i in range(length):
        seen = set()
        for tail in product(range(k), repeat=length-1):
            for r in range(k):
                array = []
                for j in range(q):
                    digit = (r+j) % k
                    word = tail[:i]+(digit,)+tail[i:]
                    assert (word, j) not in seen
                    seen.add((word, j))
                    array.append(word)
                assert len({w[:i] for w in array}) == 1
                assert max(Counter(w[i] for w in array).values()) <= b
                total += 1
        assert len(seen) == n
    # 只需核对余数与位置，固定的其他字母不参与插值。
    for r in range(k):
        for picks in combinations(range(q), a+2):
            ys = [(r+j) % k for j in picks]
            if len(set(ys)) > 1:
                matrix = [[(k+2)**(j*h) for h in range(a+1)]+[y]
                          for j, y in zip(picks, ys)]
                assert inverse(matrix)
    return total


if __name__ == "__main__":
    for degree in (1, 2, 3, 4):
        for xx in range(9):
            check_prefix(degree, xx)
    counts = [directions(a, d) for a, d in [(1, 4), (2, 3), (3, 2), (4, 2)]]
    rows = sum(words(*args) for args in [(1, 12, 3, 3), (2, 11, 4, 3),
                                           (3, 9, 4, 2)])
    print("最低次消失后复原的根、各阶方向数及字母行数核验通过。")
    print("方向数为", counts, "，字母行数为", rows, "。")
