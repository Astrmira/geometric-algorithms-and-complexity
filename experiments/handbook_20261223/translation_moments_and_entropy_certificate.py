"""逐项核验平移表的计数界及第 1516 篇中英文熵证书。"""

from collections import Counter, defaultdict
from fractions import Fraction
from functools import lru_cache
from itertools import permutations, product
from pathlib import Path
from random import Random


FORMS = {
    "B": "100000", "C": "010000", "Z": "001000",
    "V": "000100", "A": "000010", "W": "000001",
    "P": "100-00", "Q": "010-00", "R": "001-00",
    "p": "10000-", "q": "01000-", "r": "00100-",
    "a": "110-00", "e": "101-00", "g": "011-00",
    "x": "11000-", "f": "10100-", "h": "01100-",
    "b": "1000-0", "i": "0100-0", "j": "0010-0",
    "c": "1001-0", "l": "0101-0", "n": "0011-0",
    "k": "1000-1", "m": "0100-1", "o": "0010-1",
    "T": "111-00", "s": "11100-", "F": "1110-0",
    "D": "0001-0", "d": "00001-",
    # 与 B、A 合在一起给出正文中的 Y。
    "u": "010001", "v": "001001", "w": "000003",
}
VECTORS = {k: tuple(-1 if c == "-" else int(c) for c in s) for k, s in FORMS.items()}
SWAPS = tuple(p + t for p in permutations(range(3)) for t in ((3, 4, 5), (5, 4, 3)))


@lru_cache(None)
def row_form(rows, integral):
    """整数时只做可逆整行变换，有理数时独立复核行空间。"""
    a = [list(row) if integral else list(map(Fraction, row)) for row in rows]
    i = 0
    for j in range(6):
        while True:
            eligible = [r for r in range(i, len(a)) if a[r][j]]
            if not eligible:
                break
            h = min(eligible, key=lambda r: abs(a[r][j]))
            a[i], a[h] = a[h], a[i]
            if not integral:
                a[i] = [x/a[i][j] for x in a[i]]
            elif a[i][j] < 0:
                a[i] = [-x for x in a[i]]
            for r in range(i + 1, len(a)):
                q = a[r][j] // a[i][j] if integral else a[r][j]
                a[r] = [x - q*y for x, y in zip(a[r], a[i], strict=True)]
            if any(a[r][j] for r in range(i + 1, len(a))):
                continue
            for r in range(i):
                q = a[r][j] // a[i][j] if integral else a[r][j]
                a[r] = [x - q*y for x, y in zip(a[r], a[i], strict=True)]
            i += 1
            break
    return tuple(tuple(v) for v in a[:i])


def expand(tokens):
    """把每个条件熵或条件互信息展开，拒绝负乘子。"""
    assert len(tokens) == 44*3
    sums = []
    for i in range(0, len(tokens), 3):
        num, cond, term = tokens[i:i+3]
        n = int(num)
        assert n > 0
        if cond == "0":
            cond = ""
        assert not set("uvw").intersection(cond + term)
        if len(term) == 1:
            sums.extend(((n, cond + term), (-n, cond)))
        else:
            u, v = term
            sums.extend(((n, cond + u), (n, cond + v), (-n, cond), (-n, cond + u + v)))
    assert len(sums) == 168
    return sums


def total(sums, integral):
    """把十二组代换实际逐一相加，不假设三列有相同分布。"""
    out = Counter()
    for n, word in sums:
        for p in SWAPS:
            rows = tuple(tuple(VECTORS[c][j] for j in p) for c in word)
            out[row_form(rows, integral)] += n
    out.pop((), None)
    return {s: n for s, n in out.items() if n}


def certificate():
    source, = (Path(__file__).resolve().parents[2]/"notes").glob("1516_*.md")
    text = source.read_text(encoding="utf-8-sig")
    tables = text.split(chr(96)*3)[1::2]
    assert len(tables) == 2 and tables[0].split() == tables[1].split()
    sums = expand(tables[0].split())
    common = [(22, "B"), (26, "P"), (12, "D"), (4, "A"), (-16, "F"), (22, "BCZA")]
    residual = [(-20, "BCZAV"), (-2, "BCZAVW"), (2, "BuvAw"), (-2, "BuvAwV")]
    simple = [(-18, "BCZAV"), (-4, "BCZAVW")]
    for integral in (True, False):
        original = total(sums, integral)
        assert original == total(common + residual, integral)
        assert (original == total(common + simple, integral)) == (not integral)
        # 降低首项的乘子，确认对照能够发现一项错误。
        assert original != total(sums + [(-1, "Z"), (-1, "A"), (1, "ZA")], integral)
    assert -20 - 2*2 - 2 == -26
    assert 22 - 20 - 2 + 2 - 2 == 0
    print("中英文证书 44 项、168 个展开项及 12 组代换通过整数行消元和有理行消元。")


@lru_cache(None)
def ceiling_root(a, n):
    """正整数 n 次根向上取整。"""
    l, r = 0, 1 << ((a.bit_length() + n - 1)//n)
    while l + 1 < r:
        mid = (l + r)//2
        if mid**n < a:
            l = mid
        else:
            r = mid
    assert (r - 1)**n < a <= r**n
    return r


def counts(rows, mod):
    """检查交换群中的两次计数和不等长平移表。"""
    d = len(rows[0][1])
    codes = set()
    obs = [set() for _ in range(2*d + 2)]
    pairs = []
    masses = defaultdict(Counter)
    lengths = []
    for a, x, shifts in rows:
        f = (sum(x) - a) % mod
        assert f not in codes
        codes.add(f)
        assert len(set(shifts)) == len(shifts) > 0
        lengths.append(len(shifts))
        masses[x[:2]].update(shifts)
        for v in shifts:
            y = [(u-v) % mod for u in x]
            for col, value in zip(obs, (a, (v-a) % mod, *x, *y), strict=True):
                col.add(value)
            pairs.append((x[0], x[1], y[0], v, len(shifts)))
    k = list(map(len, obs))
    n = 10**12
    for num, den in [(2*d-2, d), (2*d-3, d-1)]:
        assert sum(ceiling_root(t**num*n**den, den) for t in lengths) <= n*max(k[1:])**(d+1)
    if d != 3:
        return
    a, e, b, c, z, p, q, u = k
    freq = Counter((s+t) % mod for s, t in product(obs[2], obs[6]))
    first = second = refined = 0
    for i, j, r, v, cnt in pairs:
        mul = freq[(r+j) % mod]
        assert mul > 0
        first += mul
        second += Fraction(cnt, mul)
        tab = masses[i, j]
        refined += Fraction(sum(tab.values()), mul*tab[v])
    assert first <= z*e*b*q and max(second, refined) <= p*c*u*e
    left = sum(ceiling_root(sum(tab.values())*t*n*n, 2)
               for tab in masses.values() for t in tab.values())
    assert left**2 <= n*n*e*e*b*c*z*p*q*u
    left8 = sum(ceiling_root(t**13*n**8, 8) for t in lengths)
    assert left8**24 <= n**24*a**6*e**18*(b*c*z)**11*(p*q*u)**13


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    certificate()
    gen = Random(1516)
    trials = 0
    for d, mod in product((3, 4, 6), (3, 6, 13, 37, 101)):
        for _ in range(64):
            rows = []
            for f in gen.sample(range(mod), gen.randint(1, mod)):
                x = tuple(gen.randrange(min(mod, 5)) for _ in range(d))
                a = (sum(x)-f) % mod
                shifts = gen.sample(range(mod), gen.randint(1, min(mod, 8)))
                rows.append((a, x, shifts))
            counts(rows, mod)
            trials += 1
    assert trials == 960
    print("不等长平移表的有限计数核验通过，组数", trials)


if __name__ == "__main__":
    main()
