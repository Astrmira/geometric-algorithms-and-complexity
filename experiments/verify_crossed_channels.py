"""用有理数平扫复核通道插入、列权、换线概率、边数平方和与逐段查询。"""

from collections import Counter
from dataclasses import dataclass, field
from fractions import Fraction as F
from itertools import combinations
from math import prod
from random import Random

from verify_continuous_channels import cross, dynamic, family, value


counts = Counter()
MINUS = -2
PLUS = -1


@dataclass
class Band:
    spans: list = field(default_factory=list)
    turns: list = field(default_factory=list)
    sides: set = field(default_factory=set)

    def has(self, lines, x, y, strict=False):
        if strict and not self.spans[0][0] < x < self.spans[-1][1]:
            return False
        for a, b, lo, hi in self.spans:
            if a <= x <= b:
                l, h = value(lines[lo], x), value(lines[hi], x)
                inside = (l < y < h) if strict else (l <= y <= h)
                if inside:
                    return True
        return False

    def visit(self, lines, edge):
        """以实际线性不等式求参考段进入通道的开参数区间。"""
        first = last = None
        for a, b, lo, hi in self.spans:
            a, b = max(a, edge[0]), min(b, edge[1])
            if a >= b:
                continue
            for other, sign in ((lines[lo], 1), (lines[hi], -1)):
                m = sign * (edge[2] - other[2])
                c = sign * (edge[3] - other[3])
                if m > 0:
                    a = max(a, F(-c, m))
                elif m < 0:
                    b = min(b, F(-c, m))
                elif c <= 0:
                    a = b
            if a < b:
                if first is None:
                    first = a
                else:
                    assert last == a
                last = b
        return None if first is None else (first, last)


def window(original):
    """让所有待检段严格落在固定外框中。"""
    x = max(abs(u) for s in original.values() for u in s[:2]) + 5
    z = max(abs(value(s, u)) for s in original.values() for u in s[:2]) + 5
    return {MINUS: (-x, x, 0, -z), PLUS: (-x, x, 0, z)}


def arrangement(original, frame):
    """仅在端点分开通道。真横穿上下的两个通道各自无缝延续。"""
    lines = {**frame, **original}
    events = {x: None for s in original.values() for x in s[:2]}
    assert len(events) == 2 * len(original)
    for i, j in combinations(original, 2):
        x = cross(lines[i], lines[j])
        if x is not None:
            assert x not in events
            events[x] = (i, j)
    xs = sorted([*events, *lines[PLUS][:2]])
    prev = {}
    bands = []
    for x, y in zip(xs, xs[1:]):
        u = F(x + y, 2)
        order = sorted((i for i, s in lines.items() if s[0] < u < s[1]),
                       key=lambda i: value(lines[i], u))
        assert order[0] == MINUS and order[-1] == PLUS
        after = {}
        change = events.get(x)
        for lo, hi in zip(order, order[1:]):
            key = lo, hi
            if key in prev:
                band = prev[key]
            elif change and (lo in change) != (hi in change):
                def swap(i):
                    return change[1] if i == change[0] else change[0] if i == change[1] else i

                band = prev[swap(lo), swap(hi)]
                band.turns.append((x, change, 1 if lo in change else -1))
            else:
                band = Band()
                bands.append(band)
            band.sides.update(i for i in key if i >= 0)
            band.spans.append((x, y, lo, hi))
            after[key] = band
        prev = after
    crossings = sum(v is not None for v in events.values())
    assert len(bands) == 1 + 3 * len(original) + crossings
    assert sum(len(b.turns) for b in bands) == 2 * crossings
    for band in bands:
        for (_, _, a, b), (_, _, c, d) in zip(band.spans, band.spans[1:]):
            assert lines[a][2] <= lines[c][2] and lines[b][2] >= lines[d][2]
        assert len(band.turns) <= len(band.sides)
    return lines, bands


def contacts(lines, bands, edge):
    return [(b, entry) for b in bands if (entry := b.visit(lines, edge)) is not None]


def row(lines, bands, edge):
    chosen = contacts(lines, bands, edge)
    all_turns = [(uv, side) for b, _ in chosen for _, uv, side in b.turns]
    assert len(all_turns) == len(set(all_turns))
    direct = sum(a < x < c for b, (a, c) in chosen for x, _, _ in b.turns)
    return set(all_turns), direct


def column_check(lines, chosen, missing, vertices):
    """逐通道枚举竖列值变化的位置，核对从起始截面到最大截面的费用。"""
    for b, (a, _) in chosen:
        abscissas = {x for s in missing.values() for x in s[:2]}
        abscissas.update(x for x, _, _ in vertices)
        abscissas.update(x for seg in b.spans for x in seg[:2])

        def column(x):
            return {i for i, s in missing.items()
                    if s[0] <= x <= s[1] and b.has(lines, x, value(s, x))}

        start = column(a)
        charged = {i for i, s in missing.items()
                   if any(b.has(lines, x, value(s, x)) for x in s[:2])}
        charged.update(i for x, z, i in vertices if b.has(lines, x, z))
        for x in abscissas:
            assert column(x) <= start | charged
            counts["最重列的单列检查"] += 1


def insert_check(full, data, mask, table, chosen):
    """删掉一条或两条定义段的逆向登记，由另一份独立平扫结果检验。"""
    missing = {i: s for i, s in full.items() if i not in table}
    tagged = []
    for i, j in combinations(full, 2):
        added = [k for k in (i, j) if k in missing]
        if not added or (x := cross(full[i], full[j])) is None:
            continue
        z = value(full[i], x)
        if len(added) == 1:
            tagged.append((x, z, added[0]))
        if not any(b.has(data[mask][0], x, z) for b, _ in chosen):
            continue
        restored = mask | (1 << i) | (1 << j)
        lines, _, selected = data[restored]
        if any(b.has(lines, x, z) for b, _ in selected):
            counts["补回仍可达"] += 1
            continue
        witnesses = []
        for k in added:
            for u in full[k][:2]:
                if not any(b.has(data[mask][0], u, value(full[k], u), True) and
                           b.has(data[mask][0], x, z) for b, _ in chosen):
                    continue
                other = [t for v, s in lines.items() if v >= 0 and v != k
                         and (t := cross(full[k], s)) is not None]
                assert min(other, key=lambda t: abs(t-u)) == x
                witnesses.append(k)
        assert witnesses
        counts["仅由自由端点解释"] += 1
    column_check(data[mask][0], chosen, missing, tagged)


def self_checks(full, data, mask, table):
    lines, bands, _ = data[mask]
    ledger = Counter()
    for s in table:
        old, previous, _ = data[mask ^ (1 << s)]
        for b, _ in contacts(old, previous, full[s]):
            if any(b.has(old, x, value(full[s], x), True) for x in full[s][:2]):
                counts["含查询端点的通道"] += 1
                continue
            for turn in b.turns:
                targets = [j for j, target in enumerate(bands)
                           if s in target.sides and turn in target.turns]
                assert len(targets) == 1
                ledger[targets[0], s, turn] += 1
                counts["公用边角登记"] += 1
    assert all(v == 1 for v in ledger.values())
    assert len(ledger) <= sum(len(b.sides)**2 for b in bands)
    for b, c in combinations(bands, 2):
        assert len(b.sides & c.sides) <= 4
        counts["公共支撑上限"] += 1
    for k in range(1, len(bands) + 1):
        d = sum(sorted((len(b.sides) for b in bands), reverse=True)[:k])
        excess = max(0, d-len(table)-24*k)
        assert excess**3 <= 64 * 72 * k*k * (len(table)*(len(table)-1)//2)
        counts["前缀边数及平方和"] += 1


def costs_by_paths(table, edge, weights):
    """对每个交点的两侧分别构造小探针，连续命中的次数减去相邻对数。"""
    events = {x for s in [*table, edge] for x in s[:2]}
    pairs = [(x, i, j) for i, j in combinations(range(len(table)), 2)
             if (x := cross(table[i], table[j])) is not None]
    events.update(x for x, _, _ in pairs)
    events.update(x for s in table if (x := cross(s, edge)) is not None)
    cuts = sorted({*edge[:2]} |
                  {x for s in table for x in s[:2] if edge[0] < x < edge[1]} |
                  {x for s in table if (x := cross(s, edge)) is not None})
    probes = []
    for a, b in zip(cuts, cuts[1:]):
        u = F(a+b, 2)
        while u in events:
            u = F(a+u, 2)
        probes.append((u, value(edge, u)))
    total = vertical = 0
    for x, i, j in pairs:
        z = value(table[i], x)
        forced = [(a, 0) if k in (i, j) else (a, b)
                  for k, (a, b) in enumerate(weights)]
        if edge[0] < x < edge[1]:
            low, high = sorted((value(edge, x), z))
            vertical += prod(b if s[0] < x < s[1] and low < value(s, x) < high else a+b
                             for s, (a, b) in zip(table, forced))
        right = min(u for u in events if u > x)
        u = F(x + right, 2)
        for sign in (-1, 1):
            while True:
                floor = max(sign*value(table[k], u) for k in (i, j))
                top = min([sign*z+10] + [sign*value(s, u) for k, s in enumerate(table)
                          if k not in (i, j) and s[0] < x < s[1] and sign*value(s, x) > sign*z])
                if floor < top and all(u != p[0] for p in probes):
                    break
                u = F(x+u, 2)
            w = (u, sign*F(floor+top, 2))
            total += sum(dynamic(table, [w, y], forced) for y in probes)
            total -= sum(dynamic(table, [w, y, v], forced)
                         for y, v in zip(probes, probes[1:]))
            counts["交点单侧概率"] += 1
    return total, vertical


def verify_table(segments, edge, rng):
    full = dict(enumerate(segments))
    frame = window({**full, len(full): edge})
    weights = [(rng.randint(1, 8), rng.randint(1, 8)) for _ in segments]
    data, tables = {}, {}
    exact = direct = 0
    for mask in range(1 << len(full)):
        table = tables[mask] = {i: s for i, s in full.items() if mask >> i & 1}
        lines, bands = arrangement(table, frame)
        data[mask] = (lines, bands, contacts(lines, bands, edge))
        turns, near = row(lines, bands, edge)
        weight = prod(p[0 if i in table else 1] for i, p in enumerate(weights))
        exact += weight * len(turns)
        direct += weight * near
        counts["所有权重下的子表"] += 1
        counts["直接换线"] += near
        counts["侧向换线"] += len(turns)-near
    assert costs_by_paths(segments, edge, weights) == (exact, direct)
    counts["双重概率对照"] += 1
    for mask, table in tables.items():
        insert_check(full, data, mask, table, data[mask][2])
        self_checks(full, data, mask, table)


def main():
    rng = Random(267271)
    for n in range(4, 9):
        for _ in range(8):
            sample, _ = family(rng, n+1)
            verify_table(sample[:-1], sample[-1], rng)
    print("通道逐点登记和有理概率复核通过")
    for key in sorted(counts):
        print(f"{key} {counts[key]:,}")
    assert all(counts[k] for k in ("侧向换线", "直接换线", "仅由自由端点解释", "公用边角登记"))


if __name__ == "__main__":
    main()
