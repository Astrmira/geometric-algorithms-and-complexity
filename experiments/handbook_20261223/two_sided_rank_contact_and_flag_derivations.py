"""复算平面旗的交替导数、截断求值秩和两端的线性限制。"""
from fractions import Fraction
from itertools import product
from math import comb


def rank(rows):
    """在有理数上依次取主元，稀疏行用字典表示。"""
    basis = {}
    for raw in rows:
        row = {j: Fraction(x) for j, x in raw.items() if x}
        while row:
            pos = min(row)
            c = row[pos]
            if pos not in basis:
                basis[pos] = {j: x / c for j, x in row.items()}
                break
            for j, x in basis[pos].items():
                v = row.get(j, 0) - c * x
                if v:
                    row[j] = v
                else:
                    row.pop(j, None)
    return len(basis)


def add(p, q, a=1):
    result = p.copy()
    for key, value in q.items():
        result[key] = result.get(key, 0) + value * a
    return {key: x for key, x in result.items() if x}


def derivative(p, op):
    """在 t、s、b 三个变量上实现 X、Y 和交换子。"""
    def partial(j, shift=0):
        result = {}
        for key, c in p.items():
            if key[j]:
                dst = list(key)
                dst[j] -= 1
                dst[0] += shift
                result[tuple(dst)] = c * key[j]
        return result

    if op == "X":
        return partial(0)
    if op == "Y":
        return add(partial(1), partial(2, 1), -1)
    if op == "Z":
        return {key: -v for key, v in partial(2).items()}
    raise ValueError("未知的微分算子")


def word(p, ops):
    for op in reversed(ops):
        p = derivative(p, op)
    return p


def flag():
    origin = (0, 0, 0)
    w = [{key: 1} for key in (origin, (1, 0, 0), (0, 1, 0), (0, 0, 1),
                               (1, 1, 0), (1, 0, 1))]
    w.extend([{(1, 2, 0): 1, (0, 1, 1): 1}, {(1, 1, 1): 1, (0, 0, 2): 1}])
    for p in w:
        assert word(p, "XX") == word(p, "YY") == {}
        assert add(word(p, "XY"), word(p, "YX"), -1) == word(p, "Z")
    rows = []
    profile = []
    for n in range(7):
        for key in product("XY", repeat=n):
            rows.append({i: word(p, key).get(origin, 0) for i, p in enumerate(w)})
        profile.append(rank(rows))
    assert profile == [1, 3, 5, 7, 8, 8, 8]
    rows = [{i: word(p, key).get(origin, 0) for i, p in enumerate(w)}
            for key in ("", "X", "Y", "XY", "Z", "ZX", "ZY", "ZZ")]
    assert rank(rows) == 8
    for s in range(-2, 3):
        for b in range(-2, 3):
            def row(t, a, c):
                y = t * a + c
                return dict(enumerate([1, t, a, c, t*a, t*c, y*a, y*c]))
            assert rank([row(t, s, b) for t in range(-3, 4)]) == 2
            assert rank([row(s, a, b - s*a) for a in range(-3, 4)]) == 2
    print("交替词累积秩", profile, "，两端各二十五组直线上的秩均为二。")


def weighted():
    """逐个加权次数求两个高阶方向导数的公共核。"""
    for d in range(1, 4):
        dims = []
        for n in range(4*d+5):
            keys = [(n-2*h-j, j, h) for h in range(n//2+1)
                    for j in range(n-2*h+1)]
            rows = []
            for key in keys:
                row = {}
                for op in "XY":
                    for z, c in word({key: 1}, op*(d+1)).items():
                        row[op, z] = c
                rows.append(row)
            dims.append(len(keys)-rank(rows))
        if d == 1:
            assert dims[:5] == [1, 2, 2, 2, 1]
        assert sum(dims) == (d+1)**3 and dims[-4:] == [0]*4
        print("单向次数", d, "，计算到加权次数", len(dims)-1, "，截断核维数", sum(dims))


def contacts():
    """在两条相交直线和抛物线上逐点评估截断接触余维。"""
    checked = 0
    for n in range(3, 7):
        for pts in ([(j, 0) for j in range(-n, n+1)]
                    + [(0, j) for j in range(-n, n+1) if j],
                    [(j, j*j) for j in range(-n, n+1)]):
            for t in range(1, 4):
                def powers(k):
                    return [(j, l-j) for l in range(k+1) for j in range(l+1)]

                def eval_at(p, keys, h=(0, 0)):
                    x, y = p
                    a, b = h
                    return {i: comb(j, a)*comb(k, b)*x**(j-a)*y**(k-b)
                            for i, (j, k) in enumerate(keys) if j >= a and k >= b}

                basis = []
                for p in pts:
                    if rank([eval_at(q, powers(t)) for q in basis+[p]]) > len(basis):
                        basis.append(p)
                for a in (1, 2):
                    keys = powers((a+1)*t+a+1)
                    ev = [eval_at(p, keys) for p in pts]
                    total = 0
                    for p in basis:
                        jets = [eval_at(p, keys, h) for h in powers(a)]
                        high = jets[3:]
                        total += 3 + rank(ev+high) - rank(ev+jets)
                    assert total <= rank(ev)
                    checked += 1
    print("截断接触与求值秩的比较通过", checked, "组。")


if __name__ == "__main__":
    flag()
    weighted()
    contacts()
