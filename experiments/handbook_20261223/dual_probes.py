"""用整数表复核第 1481、1482 篇的探针、投影与三点约束。"""
from itertools import permutations, product
from random import Random

from target_couplings import below, dual, meet


def make_rows(z, size, rng):
    rows = []
    for p in product(range(len(z)), repeat=2):
        eligible = [i for i, point in enumerate(z) if below(p, point)]
        if len(eligible) >= size:
            rows.append((p, rng.sample(eligible, size)))
    return rows


def prices(z, rows):
    def depth(u):
        return sum(below(u, z[j]) for p, chosen in rows if below(p, u) for j in chosen)
    _, b = dual([[depth(meet(a, c)) for c in z] for a in z])
    return b


def cuts(z, b, rows):
    checks = 0
    for d in (0, 1):
        for i, zi in enumerate(z):
            for t in range(len(z)):
                choices = [v for v, zv in enumerate(z)
                           if b[v] <= b[i] and zv[d] <= t and zv[1-d] >= zi[1-d]]
                if not choices:
                    continue
                u = meet(zi, z[max(choices, key=lambda v: z[v][d])])
                contributions = 0
                for p, chosen in rows:
                    if i not in chosen or not any(j in choices for j in chosen):
                        continue
                    assert below(p, u)
                    for j in chosen:
                        if z[j][d] >= t and z[j][1-d] >= zi[1-d]:
                            assert below(u, z[j])
                            contributions += 1
                # 价格取了两倍，故这里的上界是 b[i]。
                assert contributions <= b[i]
                checks += 1
    return checks


def brackets(z, b, rows):
    groups = {}
    brackets_seen = external = 0
    for p, chosen in rows:
        best = (0, 0, 0, 0)
        eligible = [i for i, point in enumerate(z) if below(p, point)]
        for w, v in product(eligible, repeat=2):
            if z[w][0] > z[v][0] or z[w][1] < z[v][1]:
                continue
            brackets_seen += 1
            t = max(b[w], b[v])
            counted = tuple(j for j in chosen if b[j] >= t
                            and z[w][0] <= z[j][0] <= z[v][0]
                            and z[v][1] <= z[j][1] <= z[w][1])
            if len(counted) > best[0]:
                best = len(counted), w, v, counted
        count, w, v, counted = best
        if count:
            t = max(b[w], b[v])
            assert t > 0
            level = (t-1).bit_length()
            groups.setdefault(level, []).extend((w, v, j) for j in counted)
        for d in (0, 1):
            for i, j in permutations(chosen, 2):
                if z[i][d] >= z[j][d] or z[i][1-d] <= z[j][1-d]:
                    continue
                v = min((h for h in eligible if z[h][d] >= z[j][d]
                         and z[h][1-d] <= z[j][1-d]), key=lambda h: b[h])
                middle = [h for h in chosen if z[i][d] < z[h][d] < z[j][d]
                          and z[i][1-d] > z[h][1-d] > z[j][1-d]
                          and b[i] < b[h] and b[v] <= b[h]]
                assert len(middle) <= count
                external += v not in chosen
    intersections = mixed = 0
    for level, entries in groups.items():
        for q in product(range(len(z)), repeat=2):
            active = [(w, v, j) for w, v, j in entries
                      if below(meet(z[w], z[v]), q) and below(q, z[j])]
            if not active:
                continue
            i = max(active, key=lambda e: z[e[0]][0])
            j = max(active, key=lambda e: z[e[1]][1])
            a = meet(z[i[0]], z[j[1]])
            assert a == (z[i[0]][0], z[j[1]][1])
            assert all(below(meet(z[w], z[v]), a) and below(a, z[l]) for w, v, l in active)
            assert 2*len(active) <= b[i[0]]+b[j[1]] <= 2*(1 << level)
            intersections += 1
            mixed += i != j
    return brackets_seen, external, intersections, mixed


def main():
    rng = Random(1482)
    tables = lines = checks = total = outside = depths = distinct = 0
    for n in range(1, 7):
        for order in permutations(range(n)):
            z = list(enumerate(order))
            rows = make_rows(z, min(n, 3), rng)
            b = prices(z, rows)
            tables += 1
            lines += len(rows)
            checks += cuts(z, b, rows)
            a, c, d, e = brackets(z, b, rows)
            total += a
            outside += c
            depths += d
            distinct += e
    print("等行和对偶表、行数、预置分界", tables, lines, checks)
    print("探针对、行外最低价见证、投影交点、极值来自不同边", total, outside, depths, distinct)


if __name__ == "__main__":
    main()
