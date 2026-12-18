"""用每个交点的完整上下符号重建抛物线内区，复核 517 至 519、522、530 与 531。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations
from math import lcm
from random import Random

from verify_chord_envelopes import group, matchings


def repeated(blocks, flank, before=None):
    before = flank if before is None else before
    data = []
    wanted = {}
    for layer in range(blocks):
        origin = Q(1, 7) - Q(layer, 2**20)
        span = 36 * 4**flank * 10**layer

        def add(a, b):
            data.append((origin + a, origin + b))
            return len(data)-1

        # 把幂指数整体放大为整数，前后记录可以相隔任意多数量级。
        j = add(0, Q(2)**span)
        for r in range(-before, flank+1):
            w = 3 * 4**(flank-r) * 10**layer
            k = add(Q(2)**(span-12*w), (r+flank+1)*Q(2)**(2*span))
            i = add(-2*Q(2)**(span-8*w), Q(2)**(span-4*w))
            wanted[origin+Q(2)**(span-9*w)] = (k, j, i, r)
    return data, wanted


def check_forest(data, rows, stats):
    # 扫描森林只用共同在场次序，因此可以直接用未删减的全部上链片。
    last = {}
    marked = set()
    released = 0

    def parents():
        out = {}
        for j, k in combinations(last, 2):
            if data[j][0] > data[k][0]:
                j, k = k, j
            if data[k][0] < last[j]:
                assert last[k] <= last[j] and data[j][1] < data[k][1]
                if k not in out or data[j][0] > data[out[k]][0]:
                    out[k] = j
        assert all(out.get(k) == j for j, k in marked)
        return out

    events = [(t, row, None) for t, row in rows]
    events.extend((b, None, j) for j, (_, b) in enumerate(data))
    for t, row, dead in sorted(events):
        owner = parents()
        if row is None:
            if dead in last:
                assert dead not in owner
                freed = {(j, k) for j, k in marked if j == dead}
                marked.difference_update(freed)
                released += len(freed)
                del last[dead]
            continue
        path = row[::-1]
        assert all(j not in owner for j in path)
        last.update({j: t for j in path})
        edges = set(zip(path, path[1:]))
        assert not edges & marked
        marked.update(edges)
        owner = parents()
        assert path[0] not in owner
        assert all(owner[k] == j for j, k in edges)
        stats["扫描行"] += 1
    assert not last and not marked
    assert released == sum(len(row)-1 for _, row in rows)
    stats["标记释放"] += released


def check(data, wanted, stats):
    n = len(data)
    ends = sorted(q for p in data for q in p)
    assert len(set(ends)) == 2*n
    width = [b-a for a, b in data]
    mid = [(a+b)/2 for a, b in data]
    contact = {}

    def labels(t):
        return frozenset(i for i, (a, b) in enumerate(data) if a < t < b)

    for l, r in zip(ends, ends[1:]):
        t = (l+r)/2
        contact[labels(t)] = t
    for t, (k, j, i, r) in wanted.items():
        assert t not in ends and {k, j, i} <= labels(t)
        contact[labels(t)] = t

    # 用同一个分母把所有横坐标放大为整数，在射影坐标中判断上下次序。
    unit = lcm(*(q.denominator for q in ends))
    integral = [(int(unit*a), int(unit*b)) for a, b in data]
    lines = [(a+b, a*b) for a, b in integral]
    peaks = defaultdict(list)
    for k, j in combinations(range(n), 2):
        a, b = integral[k]
        c, d = integral[j]
        if not (a < c < b < d or c < a < d < b):
            continue
        xnum, xden = a*b-c*d, a+b-c-d
        if xden < 0:
            xnum, xden = -xnum, -xden
        heights = [m*xnum-u*xden for m, u in lines]
        z = heights[k]
        assert z*xden > xnum**2 and heights[j] == z
        if heights.count(z) != 2:
            # 小整数表中可能三线共点，整表略过，不作一般位置断言。
            assert not wanted
            stats["略过共点表"] += 1
            return
        active = frozenset(h for h, val in enumerate(heights) if val >= z)
        if active in contact:
            x = Q(xnum, xden*unit)
            peaks[contact[active]].append((x, k, j) if a > c else (x, j, k))

    stats["已查表"] += 1
    stats["有上换线的面"] += len(peaks)
    by_letter = defaultdict(list)
    first_keys = set()
    for t, row in sorted(peaks.items()):
        row.sort()
        stats["上换线"] += len(row)
        for (y, k, j), (x, h, i) in zip(row, row[1:]):
            assert j == h and y < x
            if not (y < mid[k] and x < min(mid[i], mid[j])):
                continue
            if not width[k] > 256*width[j] > 256**2*width[i]:
                continue
            if t in wanted and wanted[t][:3] == (k, j, i):
                r = wanted.pop(t)[3]
                stats["指定记录"] += 1
                if r == 0:
                    first_keys.add(group(data[j][0], data[k][0]))
            A = max(data[l][0] for l in labels(t))
            assert data[k][0] <= A < y
            by_letter[j].append((t, y, x, k, i, A))
            stats["内部记录"] += 1
    assert not wanted and len(first_keys) <= 1

    # 按接触次序核验同在场时的二字母顺序，补上没有上换线的面。
    seen = set()
    rows = []
    positions = {}
    word = []
    for active, t in sorted(contact.items(), key=lambda pair: pair[1]):
        if not active:
            continue
        row = peaks[t]
        if row:
            winners = [row[0][1], *(event[2] for event in row)]
        else:
            winners = [min(active, key=lambda k: (t-data[k][0])*(data[k][1]-t))]
        rows.append((t, winners))
        for j in winners:
            positions[t, j] = len(word)
            word.append(j)
            for k in active:
                if k == j:
                    continue
                if data[j][0] < data[k][0]:
                    assert data[j][1] < data[k][1]
                    seen.add((j, k))
                else:
                    assert (k, j) not in seen
                stats["同在场比较"] += 1

    check_forest(data, rows, stats)
    groups = defaultdict(list)
    for j, records in by_letter.items():
        for rank, (t, y, x, k, i, A) in enumerate(records):
            d = y-data[j][0]
            assert 128*(y-data[k][0]) <= d
            for t1, y1, x1, k1, i1, A1 in records[rank+1:]:
                assert y < y1 and x < x1 and t < data[k1][0] and data[i][1] < t1
                assert t < A1
                stats["中心复用对"] += 1
                # 同行的末部和首部也在两个见证之间，不只复核严格中间的行。
                for h in word[positions[t, j]+1:positions[t1, j]]:
                    assert h == j or not data[j][0]-10*d <= data[h][0] < t
                    stats["空矩形见证"] += 1
            if rank+2 < len(records):
                assert records[rank+2][1] > y+128*d
                key = group(data[j][0], data[k][0]), rank % 2
                groups[key].append((t, j, A, y))
    for records in groups.values():
        records.sort()
        for rank, (t, j, A, y) in enumerate(records):
            for t1, j1, A1, y1 in records[rank+1:]:
                assert j != j1 and data[j][1] < t1
                assert width[j1] > 255*width[j]
                assert t1-data[j1][0] > 100*(y1-data[j1][0])
                if rank:
                    assert A1 <= A and t < t1
                stats["同组退出对"] += 1


def main():
    stats = Counter()
    for table in matchings([Q(i) for i in range(10)]):
        check(table, {}, stats)
    rng = Random(519)
    for _ in range(80):
        ends = [Q(2)**i * Q(rng.randrange(100, 190), 100) for i in rng.sample(range(-72, 73), 28)]
        check([tuple(sorted(pair)) for pair in zip(ends[::2], ends[1::2])], {}, stats)
    for spec in [(1, 1), (2, 2), (3, 1), (1, 3), (3, 2, 1)]:
        table, wanted = repeated(*spec)
        check(table, wanted, stats)
    assert stats["中心复用对"] and stats["同组退出对"] and stats["指定记录"] == 41
    print("内区换线与退出次序复算通过", dict(stats))


if __name__ == "__main__":
    main()
