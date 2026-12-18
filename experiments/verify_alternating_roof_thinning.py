"""笔记 581–584。离散开缝、交替稀疏、相对链的满射与长面秩费用。"""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from random import Random

from verify_local_cuttings import check
from verify_roof_path_ranks import insert
from verify_topological_roofs import ears, edge, groups, planar_map


def runs(points, step):
    """一条接缝或一列只沿指定方向前进。"""
    starts = set(points)-set(step.values())
    result = []
    for a in sorted(starts):
        path = [a]
        while path[-1] in step:
            path.append(step[path[-1]])
        result.append(tuple(path))
    check(sum(map(len, result)) == len(points), "存在闭直线")
    return result


def squares(right, up):
    # 用四条配对独立判定一个内点。坐标重合而有开缝时不合并扇区。
    return {a for a in right.keys() & up.keys()
            if up.get(right[a]) is not None and up[right[a]] == right.get(up[a])}


def stats(cells, right, up):
    for graph in (right, up):
        check(len(graph) == len(set(graph.values())), "一侧有多次接入")
        check((graph.keys() | set(graph.values())) <= cells, "邻接指向格外")
    interior = squares(right, up)
    adj = defaultdict(set)
    for graph in (right, up):
        for a, b in graph.items():
            adj[a].add(b)
            adj[b].add(a)
    c = sum(1 for _ in groups(cells, adj.__getitem__))
    rank = c-len(cells)+len(right)+len(up)-len(interior)
    perimeter = 4*len(cells)-2*(len(right)+len(up))
    return rank, perimeter, interior


def chain_rank(cells, right, up, removed):
    """以内部小边为相对链坐标，直接检验开缝前的相对闭链是否覆盖新空间。"""
    def matrices(x, y):
        interior = squares(x, y)
        code = {(d, a): 1 << j for j, (d, a) in enumerate(
            (d, a) for d, graph in enumerate((x, y)) for a in sorted(graph))}
        faces = dict.fromkeys(cells, 0)
        for d, graph in enumerate((x, y)):
            for a, b in graph.items():
                faces[a] ^= code[d, a]
                faces[b] ^= code[d, a]
        equations = {}
        for a in sorted(interior):
            insert(equations, code[0, a] ^ code[0, y[a]] ^ code[1, a] ^ code[1, x[a]])
        return code, faces, equations

    old, old_faces, equations = matrices(right, up)
    left = [{a: b for a, b in graph.items() if (d, a) not in removed}
            for d, graph in enumerate((right, up))]
    new, faces, tests = matrices(*left)

    def project(z):
        return sum(v for e, v in new.items() if z & old[e])

    def closed(z):
        return all((z & e).bit_count() % 2 == 0 for e in tests.values())

    span = {}
    for a, f in old_faces.items():
        check(project(f) == faces[a], "面边界的限制不符")
        insert(span, faces[a])
    check(len(new)-len(tests)-len(span) == stats(cells, *left)[0], "相对维数不符")
    # 以非主元为自由列，从低位到高位解出旧闭链空间的一组基。
    for j in set(range(len(old)))-equations.keys():
        z = 1 << j
        for i in sorted(equations):
            if (z & equations[i]).bit_count() % 2:
                z ^= 1 << i
        y = project(z)
        check(closed(y), "旧闭链没有限制到新闭链")
        insert(span, y)
    check(len(span) == len(new)-len(tests), "相对闭链的限制没有满射")


def isolate(cells, right, up, counts, audit):
    # 上下或左右两侧都已露出的格一次性取出。
    exposed = (cells-right.keys()-set(right.values())) | (cells-up.keys()-set(up.values()))
    cut = {(d, a) for d, g in enumerate((right, up)) for a, b in g.items()
           if a in exposed or b in exposed}
    if audit:
        chain_rank(cells, right, up, cut)
        counts["相对满射"] += 1
    counts["零长度孤立格"] += len(exposed)
    return tuple({a: b for a, b in g.items() if (d, a) not in cut}
                 for d, g in enumerate((right, up)))


def shrink(cells, right, up, keep, counts, audit):
    rank, p, interior = stats(cells, right, up)
    rows = runs(cells, right)
    cols = runs(cells, up)
    reds = runs(right, {a: up[a] for a in interior})
    blues = runs(up, {a: right[a] for a in interior})
    red_index = {x: j for j, line in enumerate(reds) for x in line}
    check(len(reds) == len(right)-len(interior), "红接触数不符")
    check(p == 2*(len(rows)+len(cols)), "行列与周长不符")
    retained = {x for j, line in enumerate(reds) if keep(j) for x in line}
    surviving = {}
    target = []
    for line in blues:
        check(len({red_index[x] for x in line[:-1]}) == len(line)-1, "同色分隔重复")
        hits = [j for j, x in enumerate(line[:-1]) if x in retained]
        if len(hits) >= 2:
            mid = line[hits[0]+1:hits[-1]+1]
            target.append(len(hits)-2)
            surviving.update((x, up[x]) for x in mid)
    cut = {(1, x) for x in up.keys()-surviving.keys()}
    if audit:
        chain_rank(cells, right, up, cut)
        counts["相对满射"] += 1
    parts = runs(cells, {a: b for a, b in right.items() if a not in retained})
    owner = {a: j for j, segment in enumerate(parts) for a in segment}
    x2 = {owner[a]: owner[right[a]] for a in retained}
    y2 = {owner[a]: owner[b] for a, b in surviving.items()}
    cells2 = set(range(len(parts)))
    for a, b in y2.items():
        check(tuple(surviving.get(x) for x in parts[a]) == parts[b], "两侧没有整段对齐")
    check(len(x2) == len(retained), "保留红边不一一对应")
    r2, p2, i2 = stats(cells2, x2, y2)
    check(r2 == stats(cells, right, surviving)[0] <= rank, "缩排后回路秩不符")
    check(p2 <= 4*len(rows)+2*len({red_index[x] for x in retained})+4*len(blues),
          "收缩后的周长越界")
    expected = sorted(target)
    actual = sorted(len(line)-1 for line in runs(y2, {a: x2[a] for a in i2}))
    check(expected == actual, "权为零的接触或内部横穿数不符")
    check([[x for a in row for x in parts[a]] for row in sorted(runs(cells2, x2))] ==
          [list(row) for row in rows], "最终整行不符")
    # 旧整列按所有尾段小边拆开，再逐组核对新列能否只靠整侧合并。
    split = set(runs(cells, surviving))
    merges = 0
    for stack in runs(cells2, y2):
        width = len(parts[stack[0]])
        for j in range(width):
            strip = tuple(parts[a][j] for a in stack)
            check(strip in split, "整列合并时需要额外切口")
            split.remove(strip)
        merges += width-1
    check(not split and merges+len(runs(cells2, y2)) == len(cols)+len(cut), "拆合不平衡")
    counts["稀疏轮"] += 1
    counts["蓝接触"] += len(blues)
    counts["保留接触"] += len(target)
    counts["保留零权"] += target.count(0)
    counts["非平凡秩"] += r2 > 0
    return cells2, x2, y2


def grid(w, h):
    cells = set(range(w*h))
    return (cells, {a: a+1 for a in cells if a % w < w-1},
            {a: a+w for a in cells if a+w < w*h})


def test_sizes(counts, rng):
    cells, x, y = grid(3, 3)
    for mask in product((0, 1), repeat=len(x)+len(y)):
        i = iter(mask)
        a = {k: v for k, v in x.items() if next(i)}
        b = {k: v for k, v in y.items() if next(i)}
        n = len(a)-len(squares(a, b))
        for keep in product((0, 1), repeat=n):
            shrink(cells, a, b, keep.__getitem__, counts, not any(keep))
        counts["三阶开缝图"] += 1
    for j in range(200):
        w, h = rng.randrange(5, 20), rng.randrange(5, 16)
        cells, x, y = grid(w, h)
        holes = set(rng.sample(sorted(cells), rng.randrange(1, 9)))
        cells -= holes
        a, b = [{k: v for k, v in g.items() if k in cells and v in cells and rng.randrange(60)}
                for g in (x, y)]
        for step in range(5):
            audit = j % 9 == 0
            a, b = isolate(cells, a, b, counts, audit)
            sample = [rng.randrange(4) != 0 for _ in a]
            cells, b, a = shrink(cells, a, b, sample.__getitem__, counts, audit)
        counts["换色序列"] += 1


def ranks(data, marks):
    points, edges, faces = data
    points = points-marks
    levels = []
    while points:
        adj = defaultdict(set)
        for a, b in edges:
            if a in points and b in points:
                adj[a].add(b)
                adj[b].add(a)
        m = sum(len(adj[q]) for q in points)//2
        c = sum(1 for _ in groups(points, adj.__getitem__))
        active = [f for f in faces if set(f) <= points]
        p = 2*m-sum(map(len, active))
        extra = sum(len(f)-4 for f in active)
        beta = c-len(points)+m-len(active)
        levels.append((beta, p, extra))
        incident = Counter(q for f in active for q in f)
        keep = {q for q in points if incident[q] == 4}
        check(len(keep) < len(points), "非空层没有外露点")
        points = keep
    return levels+[(0, 0, 0)]


def test_layers(counts, rng):
    for j in range(90):
        n = rng.randrange(9, 58)
        red, blue = ears(range(n), rng), ears(range(n), rng)
        if j % 2 == 0:
            size = rng.randrange(2, 12)
            n = 6*size
            red, blue = set(), set()
            for shift, lines in enumerate((red, blue)):
                for i in range(3):
                    a, b = (2*i+shift)*size, (2*(i+1)+shift)*size
                    lines.add(edge(a % n, b % n))
                    for k in range(1, size):
                        lines.add(edge((a+k) % n, (b-k+1) % n))
                        lines.add(edge((a+k) % n, (b-k) % n))
        data = planar_map(n, red, blue)
        rest = sorted(data[0]-set(range(n)))
        for k in {0, min(3, len(rest)), len(rest)//16}:
            marks = set(range(n)) | set(rng.sample(rest, k))
            exc = [f for f in data[2] if len(f) != 4 or not marks.isdisjoint(f)]
            expanded = marks | {v for f in exc for v in f}
            one = ranks(data, marks)
            two = ranks(data, expanded)
            check(len(two) <= len(one), "提前挖去长面加深了剥离深度")
            two += [(0, 0, 0)]*(len(one)-len(two))
            bill = Fraction(0)
            bound = one[0][1]
            for i, ((beta, p, extra), (new, _, _)) in enumerate(zip(one, two), 1):
                check(new <= beta+extra, "长面引入的秩超额")
                if i < len(one):
                    b2, p2, s2 = one[i]
                    check(b2 <= beta and p2+s2+extra <= p+8*beta, "本层秩递推不符")
                bill += Fraction(extra, i)
                bound += Fraction(8*beta, i)
                counts["秩层数"] += 1
                counts["长面增秩层"] += new > beta
            check(bill <= bound, "调和加权费用越界")
            counts["有理弦交叠"] += 1


def main():
    counts = Counter()
    rng = Random(584)
    test_sizes(counts, rng)
    test_layers(counts, rng)
    print("整排稀疏、交替开缝与逐层计数核验通过")
    for label, value in counts.items():
        print(label, value)


if __name__ == "__main__":
    main()
