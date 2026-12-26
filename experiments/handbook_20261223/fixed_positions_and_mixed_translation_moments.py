"""用整数行变换复核两组四列熵系数，并在小集合上核对全部分解的矩。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import permutations, product
from pathlib import Path

from translation_moments_and_entropy_certificate import row_form


# 按原列 A、原列 Z、移后 D、移后 R 的顺序列出主码重值的增量。
PRICES = (
    (Q(5, 8), Q(3, 4), (Q(15, 8), Q(29, 16), 0, 0),
     (Q(7, 16), Q(13, 32), Q(3, 4), Q(3, 4))),
    (Q(9, 14), Q(5, 7), (Q(51, 28), Q(51, 28), 0, 0),
     (Q(25, 56), Q(23, 56), Q(16, 21), Q(5, 7))),
)


def forms(slot):
    """将一列取零或取成平移，最后两维用于和第 1516 篇共用行消元。"""
    def add(*rows):
        return tuple(map(sum, zip(*rows, strict=True)))

    def neg(row):
        return tuple(-x for x in row)

    e = [tuple(int(i == j) for j in range(6)) for i in range(4)]
    t = e[3]
    zero = (0,)*6
    a, b, c, z = [zero, *e[:3]] if slot in "AD" else [*e[:3], zero]
    g = add(b, c, z, neg(a))
    if slot == "D":
        a = t
    if slot == "R":
        z = t
    table = dict(zip("ABCZV", (a, b, c, z, t), strict=True))
    for u, v in zip("DPQR", "ABCZ", strict=True):
        table[u] = add(table[v], neg(t))
    assert table[slot] == zero
    table["F"] = add(b, c, z, neg(a))
    table["G"] = g
    table["T"] = add(g, neg(t))
    table["U"] = add(g, neg(t), neg(t)) if slot in "AD" else add(g, t)
    table["S"] = add(c, z)
    table["J"] = add(c, z, neg(t)) if slot in "AD" else add(b, c, neg(t))
    for i, v in enumerate([b, c]):
        s = add(v, neg(a))
        table["bc"[i]] = s
        table["xy"[i]] = add(s, neg(t))
        table["rs"[i]] = add(s, t)
    return table


def check(slot, block, integral=True):
    i = "AZDR".index(slot)
    table = forms(slot)
    group = tuple(p + (3, 4, 5) for p in permutations(range(3))
                  if slot in "AD" or p[0] == 0)

    def total(terms):
        result = Counter()
        for w, word in terms:
            for p in group:
                rows = tuple(tuple(table[c][j] for j in p) for c in word)
                result[row_form(rows, integral)] += w
        result.pop((), None)
        return {s: w for s, w in result.items() if w}

    label, n1, n2, *tokens = block.split()
    assert label == slot and len(tokens) % 4 == 0
    for j, number in enumerate([int(n1), int(n2)]):
        left = []
        for k in range(0, len(tokens), 4):
            pair = list(map(int, tokens[k:k+2]))
            assert min(pair) >= 0 and max(pair) > 0
            w = pair[j]
            cond, term = tokens[k+2:k+4]
            cond = "" if cond == "-" else cond
            if len(term) == 1:
                left.extend([(w, cond+term), (-w, cond)])
            else:
                u, v = term
                left.extend([(w, cond+u), (w, cond+v), (-w, cond), (-w, cond+term)])
        l, u, hh, dd = PRICES[j]
        right = [(-1, "F"), (-hh[i], "ABCZV"), (hh[i], "ABCZ"),
                 (-dd[i], "ABCZ"), (dd[i], "F")]
        for x, y in zip("ABCZ", "DPQR", strict=True):
            price = u if x == "A" else l
            right.extend(((1-price, x), (price, y)))
        right = [(w*number, word) for w, word in right]
        expected = total(right)
        assert total(left) == expected, (slot, j, integral)
        assert total(left + [(1, "V")]) != expected
    return len(tokens)//4


def certificate():
    source, = (Path(__file__).resolve().parents[2]/"notes").glob("1752_*.md")
    text = source.read_text(encoding="utf-8")
    proof, = text.split(chr(96)*3)[1::2]
    blocks = proof.split("@")[1:]
    assert len(blocks) == 4
    sizes = [check(slot, block) for slot, block in zip("AZDR", blocks, strict=True)]
    assert sizes == [18, 26, 8, 16]
    for slot, block in zip("AZDR", blocks, strict=True):
        check(slot, block, False)
    print("四种已知位置共", sum(sizes), "项，两组权重均通过整数及有理行消元。")


def upper_root(x, n):
    """返回最小的非负整数上界，全程只作整数比较。"""
    lo, hi = -1, 1 << ((x.bit_length()+n-1)//n)
    while hi > lo+1:
        mid = (lo+hi)//2
        if mid**n < x:
            lo = mid
        else:
            hi = mid
    return hi


def check_sets(before, after):
    groups = {}
    for x in product(*before):
        choices = set.intersection(*({u-t for t in col} for u, col in zip(x, after, strict=True)))
        if not choices:
            continue
        f = sum(x)-2*x[0]
        groups.setdefault(f, []).append(len(choices))
    budget = len(before[0])**6 * len(after[0])**18
    for a, b in zip(before[1:], after[1:], strict=True):
        budget *= len(a)**11 * len(b)**13
    if budget == 1:
        assert sum(map(sum, groups.values())) <= 1
    else:
        scale = 10**12
        total = 0
        for counts in groups.values():
            inner = sum(upper_root(m**39 * scale**11, 11) for m in counts)
            total += upper_root(inner**11 * scale**13, 24)
        assert total**24 <= scale**24 * budget
    return sum(map(len, groups.values())), sum(len(v) >= 2 for v in groups.values())


def examples():
    sizes = Counter()
    family = [set(i for i in range(5) if mask >> i & 1) for mask in range(1, 32)]
    for i, a in enumerate(family):
        for j, b in enumerate(family):
            for before, after in [
                ([a]*4, [b]*4),
                ([a, b, a, family[(i+j) % 31]], [b, b, a, family[(3*i+j) % 31]]),
            ]:
                n, m = check_sets(before, after)
                sizes.update({"集合组": 1, "分解": n, "重值输出": m})
    assert sizes["集合组"] == 1922 and sizes["重值输出"] > 0
    print("四列混合矩向上取整核验", dict(sizes))


if __name__ == "__main__":
    certificate()
    examples()
