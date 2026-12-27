"""核对两对交叉读数的恒等式、三组联合读数的歧义项及二进表的计数。"""
from collections import Counter
from functools import lru_cache
from itertools import combinations, product
from math import comb, log2, prod
from random import Random


class Formal(Counter):
    """用每个整数质量 t 对 t log t 的系数作形式比较。"""

    def __add__(self, other):
        result = Formal(self)
        result.update(other)
        return result

    def __sub__(self, other):
        result = Formal(self)
        result.subtract(other)
        return result

    def __rmul__(self, scale):
        return Formal({t: scale * count for t, count in self.items()})

    def value(self):
        return sum(count * t * log2(t) for t, count in self.items() if count)


def check_law(rows, weights, modulus):
    """原始数据依次为负号槽、三个正号槽及平移。"""
    reduce_value = (lambda z: z % modulus) if modulus else (lambda z: z)
    a, *x, v = zip(*rows)
    d = tuple(reduce_value(u - t) for u, t in zip(a, v))
    y = [tuple(reduce_value(u - t) for u, t in zip(c, v)) for c in x]
    f = tuple(reduce_value(sum(b) - u) for b, u in zip(zip(*x), a))
    w = tuple(reduce_value(sum(b) + u) for b, u in zip(zip(*y), v))
    ell = tuple(reduce_value(b - u) for b, u in zip(w, a))
    t = [v] + y
    total = sum(weights)

    @lru_cache(maxsize=None)
    def h(*columns):
        if not columns:
            return Formal()
        freq = Counter()
        for key, mass in zip(zip(*columns), weights):
            freq[key] += mass
        return Formal({total: 1}) - Formal(freq.values())

    def mi(first, second, *given):
        return (h(*first, *given) + h(*second, *given)
                - h(*first, *second, *given) - h(*given))

    def add(values):
        return sum(values, Formal())

    joint = h(*t, d)
    pm = add(h(q) for q in y)
    marginal = h(a) + 2*h(d) + add(h(q) for q in x) + 2*pm
    base = (mi([w], [a]) + mi(t, [d]) + pm + h(d) - h(*y, d)
            + mi([a], [d] + y, ell) + mi([v], [ell]))
    assert base.value() >= -1.e-8
    triples, sizes = [], []
    for k in range(3):
        i, j = [l for l in range(3) if l != k]
        z = tuple(reduce_value(b - u) for b, u in zip(w, y[k]))
        assert z == tuple(reduce_value(b + u) for b, u in zip(x[i], y[j]))
        cross = (mi([x[i]], [y[j]]) + mi([x[j]], [y[i]])
                 + mi([x[i], y[j]], [x[j], y[i]], z))
        other = (mi([y[k]], [y[i], y[j]], v) + mi([y[k]], [z])
                 + mi([y[k]], [x[k]]) - mi([y[k]], [w]))
        assert marginal - 2*joint - h(f, v) == base + cross + other
        if len(set(y[k])) == 1:
            assert (marginal - 2*joint - h(f, v)).value() >= -1.e-8
            fv = Counter(zip(f, v))
            lhs = sum(n**(2/3) for n in fv.values())**3
            rhs = len(set(a))*len(set(d))**2*prod(len(set(c)) for c in x)
            rhs *= prod(len(set(c))**2 for c in y)
            assert lhs <= rhs*(1+1.e-10)
        triples.append(h(x[k], y[i], y[j]))
        sizes.append(len(set(zip(x[k], y[i], y[j]))))

    delta = add(h(w, y[i], y[j]) for i, j in combinations(range(3), 2))
    delta = delta - 2*h(w, *y) - h(w)
    assert delta.value() >= -1.e-8
    combined = h(a) + 2*h(d) + add(triples)
    correction = mi([w], [a]) + 2*mi(t, [d]) + delta
    assert combined + h(w, a, v) - h(w, a) == h(f, a, v) + 2*joint + correction
    classes = Counter(zip(f, a, v))
    multiplicities = Counter((reduce_value(u + q - 2*z), q) for u, q, z in classes)
    lhs = sum((count**2/multiplicities[reduce_value(u + q - 2*z), q])**(1/3)
              for (u, q, z), count in classes.items())**3
    assert lhs <= len(set(a))*len(set(d))**2*prod(sizes)*(1+1.e-10)


def rank(columns):
    pivots = {}
    for z in columns:
        while z:
            k = z.bit_length()
            if k not in pivots:
                pivots[k] = z
                break
            z ^= pivots[k]
    return len(pivots)


def binary_table():
    """枚举一个小型二进矩阵的所有合格列集，实际拼出每个和与差。"""
    rng = Random(1796)
    n, k = 10, 6
    sets = [part for ell in (8, 9) for part in combinations(range(n), ell)]
    for _ in range(200):
        matrix = [rng.getrandbits(k) for _ in range(n)]
        good = [part for part in sets
                if rank(matrix[i] for i in part) == k
                and rank(matrix[i] for i in range(n) if i not in part) == n-len(part)]
        if 2*len(good) >= len(sets):
            break
    else:
        raise AssertionError("没有找到满足两项秩条件的二进矩阵")
    differences = set()
    groups = Counter()
    rows = []
    for part in good:
        mask = sum(10**i for i in part)
        for b in range(2**k):
            bits = [(c & b).bit_count() % 2 for c in matrix]
            v = sum(z * 10**i for i, z in enumerate(bits))
            d = sum((z ^ int(i in part)) * 10**i for i, z in enumerate(bits))
            assert abs(v-d) <= mask
            differences.add(v-d)
            groups[v+d, len(part)] += 1
            rows.append((v+d, 0, v, v, v))
    assert len(differences) == len(rows) == 2**k*len(good)
    assert len({a for a, _ in groups}) == len(groups)
    assert all(u == 2**(k+ell-n) for (_, ell), u in groups.items())
    check_law(rows, [1]*len(rows), 0)
    print("小型二进表的合格列集、不同差、不同和及各组歧义数",
          len(good), len(rows), len(groups), sorted(set(groups.values())))


def ranges():
    """在文中参数下直接计算二项系数和秩失败率上界。"""
    for m in (3, 5, 10, 25, 50, 100):
        n, k = 4*m*m, 2*m*m+m
        count = current = comb(n, k+2)
        for ell in range(k+2, k+m+2):
            assert 2**(k-ell) + 2**(n-ell-k) < .5
            if ell > k+2:
                current = current * (n-ell+1) // ell
                count += current
        assert count * 1000 > 2**n
        print("参数", m, "互信息上界", round(1+n-log2(count), 5),
              "歧义熵下界", 2*m+2)


def main():
    rng = Random(1795)
    number = 0
    for p in (0, 2, 3, 4, 5):
        words = list(product(range(p or 4), repeat=5))
        for s in range(9):
            rows = [r for r in words if not s or rng.randrange(11) <= s]
            if s in (1, 2, 3):
                rows = sorted({row[:s]+(row[-1],)+row[s+1:] for row in rows})
            check_law(rows, [rng.randint(1, 13) for _ in rows], p)
            number += 1
    print("整数及四种循环群中的形式熵恒等式与两项计数通过，联合律数", number)
    binary_table()
    ranges()


if __name__ == "__main__":
    main()
