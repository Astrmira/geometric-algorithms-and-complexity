"""用多项式最高非零项复核笔记 525 至 527 中抛物线弦的分叉构造。"""

from collections import Counter, defaultdict
from dataclasses import dataclass
from fractions import Fraction as Q
from itertools import combinations
from math import lcm

from verify_chord_envelopes import group


# 坐标共用同一正分母。单项式以下标在前、系数在后的二元组表示。
def sign(poly):
    for power in sorted(poly, reverse=True):
        value = poly[power]
        if value:
            return 1 if value > 0 else -1
    return 0


def diff(pos, neg):
    result = pos.copy()
    for power, value in neg.items():
        result[power] = result.get(power, 0)-value
    return result


def cross(a, b, c, d):
    result = {}
    for l, r, s in ((a, b, 1), (c, d, -1)):
        for u, x in l.items():
            for v, y in r.items():
                result[u+v] = result.get(u+v, 0)+s*x*y
    return sign(result)


def line(a, b):
    slope = {a[0]: a[1]}
    slope[b[0]] = slope.get(b[0], 0)+b[1]
    return slope, {a[0]+b[0]: a[1]*b[1]}


@dataclass(frozen=True)
class Event:
    t: tuple
    k: int
    j: int
    i: int
    number: int
    tag: object
    previous: bool


def instance(branches, depth):
    nodes = sum(branches**i for i in range(depth+1))
    unit = (32*nodes+5)*4096
    raw = []
    events = []
    count = 0
    last = 2
    scale = {(): 1}

    def add(a, b):
        raw.append((a, b))
        return len(raw)-1

    def block(e, height, name, previous=False, child=None):
        nonlocal count
        count += 1
        c = (e, unit//4096) if previous else (0, count)
        j = add(c, (height, unit))
        for r in range(7 if child is not None else 3):
            step = Q(height-e, 4**r)
            h = height-step
            k = add((h, 5*unit//4+unit//4096-(1 if previous else count+1)), (2*height-e, (r+1)*unit))
            i = add((height-2*step/3, -2*unit), (height-step/3, unit))
            tag = name if r == 0 else child if r == 4 else None
            events.append(Event((height-3*step/4, unit), k, j, i, r, tag, previous))

    def grow(name, levels):
        nonlocal last
        if levels:
            for index in range(branches):
                child = name+(index,)
                last *= 1024
                e = scale[name]
                d = last-Q(last-e, 256)
                scale[child] = d
                block(e, last, name, child=child)
                block(d, d+(last-d)/100, child, previous=True)
                grow(child, levels-1)
        last *= 1024
        block(scale[name], last, name)

    block(1, 2, (), previous=True)
    grow((), depth)
    assert count == 3*nodes-1 and len(raw) == 29*nodes-15

    # 同时清除指数分母，这相当于对共同大参数作一次换元。
    denominator = lcm(*(p.denominator for pair in raw for p, _ in pair),
                      *(x.t[0].denominator for x in events))

    def mono(m):
        p, v = m
        assert (p*denominator).denominator == 1
        return int(p*denominator), v

    data = [(mono(a), mono(b)) for a, b in raw]
    table = [Event(mono(x.t), x.k, x.j, x.i, x.number, x.tag, x.previous)
             for x in events]
    indices = {name: int(p*denominator) for name, p in scale.items()}
    return unit, data, sorted(table, key=lambda x: x.t), indices


def verify(branches, depth, stats):
    unit, data, table, indices = instance(branches, depth)
    assert len(set(x for pair in data for x in pair)) == len(data)*2
    assert len(set(x.t for x in table)) == len(table)
    lines = [line(a, b) for a, b in data]
    widths = [diff(dict([b]), dict([a])) for a, b in data]
    assert all(sign(w) > 0 for w in widths)
    groups = defaultdict(list)
    centres = defaultdict(list)
    masks = set()
    starts = {}
    fixed = set()

    def below(mono, n, d):
        return cross(n, {0: 1}, dict([mono]), d) > 0

    def switch(high, low, mask):
        s, u = lines[high]
        z, v = lines[low]
        n, d = diff(u, v), diff(s, z)
        assert sign(d) > 0 and sign(n) > 0
        for label in (low, high):
            assert below(data[label][0], n, d)
            assert cross(lines[label][0], d, n, {0: 2}) > 0
        for label, (a, b) in enumerate(lines):
            if label in (low, high):
                continue
            expected = 1 if label in mask else -1
            assert cross(diff(a, z), n, diff(b, v), d) == expected, (high, low, label)
        stats["严格上下比较"] += len(data)-2
        return n, d

    for x in table:
        t, k, j, i = x.t, x.k, x.j, x.i
        # 右端全为正。负左端一定位于接触左侧，其余单项式按次数和系数排序。
        assert not any(t in pair for pair in data)
        mask = frozenset(l for l, (a, b) in enumerate(data)
                         if (a[1] < 0 or a < t) and t < b)
        assert {i, j, k} <= mask and mask not in masks
        masks.add(mask)
        starts[t] = max(data[l][0] for l in mask if data[l][0][1] > 0)
        for h, l in ((k, j), (j, i)):
            assert sign(diff(widths[h], {u: 256*v for u, v in widths[l].items()})) > 0
        y, dy = switch(k, j, mask)
        z, dz = switch(j, i, mask)
        assert cross(z, dy, y, dz) > 0 and below(starts[t], y, dy)
        assert cross(dict([t]), dy, y, {0: 101}) > 0
        stats["指定内部记录"] += 1
        if x.tag is None:
            continue
        assert x.number in (0, 4)
        h = indices[x.tag]
        assert data[k][0][0] == h and data[j][0][0] <= h
        # 除掉同一组所用的二进尺度后，趋于零的正起点仍在首格内部。
        a = Q(data[j][0][1], unit) if data[j][0][0] == h else Q(1, 65536)
        b = Q(data[k][0][1], unit)
        key = group(a, b)
        assert key == (False, 1, 0, 0, 640)
        fixed.add((h, key))
        groups[x.tag].append(x)

    assert len(fixed) == len(groups) == len(indices)
    ordered = []
    for name, records in groups.items():
        assert records[0].previous and not any(x.previous for x in records[1:])
        for x, y in zip(records[1:], records[2:]):
            assert starts[y.t] <= starts[x.t] < x.t < data[x.j][1] < y.t
        for x in records[1:]:
            ordered.append(x)
            centres[x.j].append(x)
    assert len(ordered) == 3*len(groups)-2
    stats["保留记录"] += len(ordered)

    entries = {}
    for name, records in groups.items():
        t = records[-1].t
        entries[name] = (starts[t], t)
    edges = 0
    for name, records in groups.items():
        for ix, x in enumerate(records[1:-1], start=1):
            if x.number != 0:
                continue
            following = [z for z in centres[x.j] if z.t > x.t]
            assert len(following) == 1
            child = following[0].tag
            assert child[:-1] == name
            l, r = entries[child]
            assert x.t < l < data[x.j][1] < r < records[ix+1].t
            edges += 1
    assert edges == len(groups)-1
    stats["整组嵌入间隙"] += edges

    # 仅用余表建立包含森林，独立复算秩和两种后继的计数。
    times = sorted(x.t for x in ordered)
    children = defaultdict(list)
    for t, u in combinations(times, 2):
        assert starts[u] > t or starts[u] <= starts[t]
    for t in times:
        parent = next((u for u in times if u > t and starts[u] <= starts[t]), None)
        children[parent].append(t)
    ranks = {}
    for t in times:
        values = sorted((ranks[z] for z in children[t]), reverse=True)
        ranks[t] = 0 if not values else values[0]+int(values.count(values[0]) > 1)
    height = max(ranks.values())
    assert height >= depth or branches == 1
    stats["最高分叉秩"] = max(stats["最高分叉秩"], height)
    stats["已查树"] += 1
    stats["原弦"] += len(data)


if __name__ == "__main__":
    totals = Counter()
    for b, h in ((2, 0), (1, 8), (2, 1), (2, 2), (2, 3), (3, 2), (4, 2)):
        verify(b, h, totals)
    print("抛物线分叉树复核通过", dict(totals))
