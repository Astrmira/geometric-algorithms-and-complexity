"""用逐层趋于无穷的参数复核笔记 532 的同组长串及前后记录。"""

from collections import Counter, defaultdict
from dataclasses import dataclass
from fractions import Fraction as Q

from verify_chord_envelopes import group


# 先比较最后加入的 U，再依次向前，最后才比较共用的 V。
# 多项式只存非零项，次数可以为负。每个参数已取公共分母次幂。
class Poly:
    def __init__(self, parts):
        self.d = {p: v for p, v in parts.items() if v}

    def __add__(self, other):
        out = self.d.copy()
        for p, v in other.d.items():
            out[p] = out.get(p, 0) + v
        return Poly(out)

    def __sub__(self, other):
        out = self.d.copy()
        for p, v in other.d.items():
            out[p] = out.get(p, 0) - v
        return Poly(out)

    def __mul__(self, other):
        if isinstance(other, int):
            return Poly({p: v*other for p, v in self.d.items()})
        out = {}
        for p, x in self.d.items():
            for q, y in other.d.items():
                r = tuple(a+b for a, b in zip(p, q))
                out[r] = out.get(r, 0) + x*y
        return Poly(out)

    def __lt__(self, other):
        return (other-self).sign() > 0

    def sign(self):
        if not self.d:
            return 0
        return 1 if self.d[max(self.d)] > 0 else -1


@dataclass(frozen=True)
class Event:
    layer: int
    col: int
    r: int
    t: Poly
    k: int
    j: int
    i: int


def instance(layers, cols, flank):
    data = []
    events = []
    levels = defaultdict(set)
    scale = 12*4**flank
    # 常数的细调不越过二进格界。各列的 c 严格递减，各层的 c 递增。
    unit = (cols+4)*(layers+1)*2**16
    for layer in range(layers):
        def mon(u=0, v=0, coeff=unit):
            p = [0]*(layers+1)
            assert int(scale*u) == scale*u and int(scale*v) == scale*v
            p[layers-1-layer] = int(scale*u)
            p[-1] = int(scale*v)
            return Poly({tuple(p): coeff})

        def add(a, b):
            data.append((a, b))
            return len(data)-1

        left = []
        main = []
        for i in range(cols+2):
            c = unit*3//2 + (cols+2-i)*(layers+1) + layer
            a = mon(0, -2-i, -c)
            left.append(a)
            main.append(add(a, mon(1, 2+i)))
            if 1 <= i <= cols:
                # 以 V 的相应幂归一化。右起点在最靠近零的负格内。
                levels[i].add(group(Q(-c, unit), Q(-1, 65536)))
        for i in range(1, cols+1):
            a = left[i]
            for r in range(-flank, flank+1):
                if not r:
                    events.append(Event(layer, i, r, mon(Q(1, 2)), main[i+1],
                                        main[i], main[i-1]))
                    continue
                w = Q(4)**(-r)

                def offset(multiplier):
                    g = multiplier*w
                    return mon(1-g) if r < 0 else mon(1, 2+i-g)

                weight = 1 + (i-1)*(2*flank+1) + r+flank
                k = add(a+offset(1), a+mon(3, 0, weight*unit))
                shift = offset(Q(2, 3)) if r > 0 else mon(1-2*w/3, i+2)
                short = add(a-shift*2, a+offset(Q(1, 3)))
                t = a+offset(Q(3, 4))
                events.append(Event(layer, i, r, t, k, main[i], short))
    assert all(len(x) == 1 for x in levels.values())
    return data, events


def verify(layers, cols, flank, stats):
    data, events = instance(layers, cols, flank)
    ends = sorted(z for pair in data for z in pair)
    assert all(x < y for x, y in zip(ends, ends[1:]))
    widths = [b-a for a, b in data]
    assert all(w.sign() > 0 for w in widths)
    lines = [(a+b, a*b) for a, b in data]
    rows = {}
    seen = defaultdict(list)

    def switch(k, j, mask):
        s, p = lines[k]
        z, q = lines[j]
        n, d = p-q, s-z
        assert d.sign() > 0
        assert widths[j]*256 < widths[k]
        for label in (k, j):
            a, b = data[label]
            assert a*d < n and n*2 < (a+b)*d
        for h, (w, v) in enumerate(lines):
            if h == k or h == j:
                continue
            val = ((w-z)*n-(v-q)*d).sign()
            assert val == (1 if h in mask else -1), (k, j, h, val)
            stats["严格上下比较"] += 1
        return n, d

    for e in events:
        t, k, j, i = e.t, e.k, e.j, e.i
        assert all((t-x).sign() for x in ends)
        mask = frozenset(h for h, (a, b) in enumerate(data) if a < t < b)
        assert {k, j, i} <= mask
        if mask in rows:
            assert (t-rows[mask]).sign() == 0 and e.r == 0
        rows[mask] = t
        y, d = switch(k, j, mask)
        x, f = switch(j, i, mask)
        assert y*f < x*d
        a = data[j][0]
        assert (y-a*d)*100 < (t-a)*d
        seen[j].append((e.r, t, y, d))
        stats["指定内部记录"] += 1
        stats["长串中的中心"] += int(e.r == 0)

    assert len(rows) == layers*(1+2*cols*flank)
    for j, uses in seen.items():
        assert [e[0] for e in uses] == list(range(-flank, flank+1))
        for (_, t, y, d), (_, u, x, f) in zip(uses, uses[1:]):
            assert t < u and y*f < x*d
            stats["同中心顺序"] += 1
    stats["弦数"] += len(data)
    stats["长串"] += layers
    stats["不同名单"] += len(rows)
    stats["参数组"] += 1


if __name__ == "__main__":
    counts = Counter()
    for params in ((2, 2, 1), (3, 4, 2), (2, 8, 3), (5, 3, 4)):
        verify(*params, counts)
    print("同组长串和两侧复用的逐层精确复核通过", dict(counts))
