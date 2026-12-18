"""笔记 587–590。独立检验沿轨道接回、前缀秩、剩余截线生成系和各档费用。"""

from collections import Counter, defaultdict
from itertools import product
from random import Random

from verify_alternating_roof_thinning import runs, squares, stats
from verify_local_cuttings import check
from verify_roof_path_ranks import insert


def extend(space, vector):
    n = len(space)
    insert(space, vector)
    return len(space) > n


def parts(mask):
    """按小边顺序列出保留下来的所有非空区间。"""
    a = None
    for j, on in enumerate([*mask, False]):
        if on and a is None:
            a = j
        if not on and a is not None:
            yield a, j
            a = None


class Complex:
    """宏格的每个副本只按实际配边粘合，允许投影重叠。"""

    def __init__(self, tiles, right, up):
        self.cells = {(a, x, y) for a in tiles for x, y in product(range(2), repeat=2)}
        r, u = {}, {}
        for a, x, y in sorted(self.cells):
            if x == 0:
                r[a, x, y] = (a, 1, y)
            elif a in right:
                r[a, x, y] = (right[a], 0, y)
            if y == 0:
                u[a, x, y] = (a, x, 1)
            elif a in up:
                u[a, x, y] = (up[a], x, 0)
        self.graphs = r, u
        self.bit = {(d, a): 1 << i for i, (d, a) in enumerate(
            (d, a) for d, g in enumerate(self.graphs) for a in sorted(g))}
        self.tracks = runs(tiles, up)
        self.sections = runs(tiles, right)
        self.h = [[self.bit[1, (a, x, 0)] for a in row for x in range(2)]
                  for row in self.sections]
        self.v = [[self.bit[0, (a, 0, y)] for a in col for y in range(2)]
                  for col in self.tracks]
        self.contact = {a: (col, 2*i+1) for col, path in enumerate(self.tracks)
                        for i, a in enumerate(path)}
        self.state = self.homology(0)

    def homology(self, cut):
        # 分别用相对边链的两个矩阵、格子欧拉公式计算维数。
        graphs = [{a: b for a, b in g.items() if not cut & self.bit[d, a]}
                  for d, g in enumerate(self.graphs)]
        rank, _, interior = stats(self.cells, *graphs)
        closed = {}
        right, up = graphs
        for a in sorted(interior):
            insert(closed, self.bit[0, a] ^ self.bit[1, a]
                   ^ self.bit[0, up[a]] ^ self.bit[1, right[a]])
        faces = dict.fromkeys(self.cells, 0)
        for d, g in enumerate(graphs):
            for a, b in g.items():
                faces[a] ^= self.bit[d, a]
                faces[b] ^= self.bit[d, a]
        boundary = {}
        for vector in faces.values():
            insert(boundary, vector)
        dim = sum(map(len, graphs))-len(closed)-len(boundary)
        check(rank == dim, "欧拉公式与相对链计算不一致")
        return dim, closed, boundary

    def generators(self, rng):
        # 所有行的中线横截一遍。任取一组相对基，忽略其余行。
        rank, eq, span = self.state
        basis = dict(span)
        order = list(range(len(self.sections)))
        rng.shuffle(order)
        selected = []
        for i in order:
            v = sum(self.h[i])
            check(all((v & e).bit_count() % 2 == 0 for e in eq.values()), "原截线不闭合")
            if extend(basis, v):
                selected.append(i)
        check(len(selected) == rank, "整行集合不足以切成盘")
        return selected

    def test(self, selected, active, tally):
        ports = {}
        for i in selected:
            ports[i] = {2*j+1: self.contact[a] for j, a in enumerate(self.sections[i])
                        if self.contact[a][0] in active}
        order = sorted(selected, key=lambda i: len(ports[i]))
        old = defaultdict(list)
        number = Counter()
        h = v = 0
        beta, _, faces = self.state
        arrivals = set()
        for pos, i in enumerate(order, 1):
            route = {0: 0, len(self.h[i]): 0}
            for j, (trk, s) in ports[i].items():
                if trk not in old:
                    continue
                edges = self.v[trk]
                if (edges[s-1] | edges[s]) & v:
                    check(edges[s-1] & v and edges[s] & v, "接回段内部只有半条路")
                    route[j] = 0
                else:
                    end = min(old[trk], key=lambda t: abs(t-s))
                    route[j] = sum(edges[min(s, end):max(s, end)])
                    check(not route[j] & v, "接线中途遇到旧边")
            breaks = sorted(route)
            candidates = []
            for l, r in zip(breaks, breaks[1:]):
                piece = sum(self.h[i][l:r])
                candidates.append((l, r, piece, route[l] | route[r]))
            parity = 0
            for _, _, block, extra in candidates:
                parity ^= block | extra
            check(parity == sum(self.h[i]), "共同接线没有成对消去")
            for l, r, block, extra in candidates:
                dim, eq, space = self.homology(h | v)
                path = block | (extra & ~v)
                check(all((e & path).bit_count() % 2 == 0 for e in eq.values()),
                      "删去共有接线后端点不在边界")
                chosen = extend(space, path)
                after = self.homology(h | v | path)[0]
                check(after == dim-int(chosen), "余秩下降与相对类不符")
                tally["候选弧"] += 1
                if not chosen:
                    continue
                tally["选中弧"] += 1
                tally["共用接线"] += (extra & v).bit_count() > 0
                tally["切开旧接线"] += sum(
                    j in ports[i] and route[j] == 0 for j in (l, r))
                for j, (trk, s) in ports[i].items():
                    if l < j < r:
                        check(trk not in arrivals and trk not in old, "横穿已用轨道")
                        arrivals.add(trk)
                number[i] += 1
                h |= block
                v |= extra
            for j, (trk, s) in ports[i].items():
                if (self.h[i][j-1] | self.h[i][j]) & h:
                    old[trk].append(s)
            dim, _, space = self.homology(h | v)
            check(dim <= beta-pos, "原基向量前缀未全部消去")
            for t in order[:pos]:
                check(not extend(space, sum(self.h[t]) & ~h), "早期截线的相对类仍非零")
            tally["前缀秩"] += 1
        check(self.homology(h | v)[0] == 0, "两种切口合用后仍有非盘")
        check(sum(number.values()) == beta, "选中弧总数与亏秩不同")
        check(sum(map(len, old.values())) <= len(active)+2*beta, "横穿总量越界")
        count = 0
        for trk, edges in enumerate(self.v):
            for l, r in parts([e & v for e in edges]):
                check(l in old[trk] and r in old[trk], "沿轨道弧缺少端点")
                count += 1+sum(l < j < r for j in old[trk])
        check(count <= 2*beta, "轨道弧过多")
        tally["沿轨道弧"] += count
        dim, eq, space = self.homology(h)
        tall = len(space)
        lengths = []
        for i in order:
            edges = self.h[i]
            for l, r in parts([not (e & h) for e in edges]):
                x = sum(edges[l:r])
                check(all((e & x).bit_count() % 2 == 0 for e in eq.values()), "剩余弧未闭合")
                insert(space, x)
                lengths.append(sum(l < j < r and bool(self.v[trk][s] & v)
                                   for j, (trk, s) in ports[i].items()))
            for l, r in parts([e & h for e in edges]):
                tally["两头在内部的裂缝"] += l != 0 and r != len(edges)
        check(len(space)-tall == dim, "剩余弧未张成相对同调")
        for t in set(lengths):
            check(sum(x >= t for x in lengths) <= 2*sum(len(ports[i]) >= t for i in order),
                  "阈值尾界失败")
        tally["非空生成系"] += dim > 0
        tally["一轮选中多段"] += sum(k > 1 for k in number.values())
        tally["曲面及轨道表"] += 1
        tally["剩余弧"] += len(lengths)
        tally["剩余弧横穿"] += sum(lengths)


def build(occupied, sheets, prob, rng, refine=False):
    tiles = {(x, y, k) for x, y in occupied for k in range(sheets)}
    out = []
    for dx, dy in [(1, 0), (0, 1)]:
        g = {}
        for x, y in sorted(occupied):
            if (x+dx, y+dy) not in occupied:
                continue
            indices = list(range(sheets))
            rng.shuffle(indices)
            for k, t in enumerate(indices):
                if rng.random() < prob:
                    g[x, y, k] = (x+dx, y+dy, t)
        out.append(g)
    if refine:
        # 每对上下相邻格间加一个连接格。仅当原四角都粘合时才横向配对连接格。
        right, up = out
        mids = {(x, y, k): (x, y, k, 1) for x, y, k in up}
        r = right | {mids[a]: mids[right[a]] for a in squares(right, up)}
        u = mids | {mids[a]: b for a, b in up.items()}
        return Complex(tiles | set(mids.values()), r, u)
    return Complex(tiles, *out)


def main():
    tally = Counter()
    rng = Random(587)
    points = list(product(range(3), repeat=2))
    for i in range(1, 1 << len(points)):
        cells = {a for j, a in enumerate(points) if (1 << j) & i}
        q = build(cells, 1, 1, rng)
        basis = q.generators(rng)
        if basis:
            for mask in range(1 << len(q.v)):
                q.test(basis, {j for j in range(len(q.v)) if mask & (1 << j)}, tally)
        tally["穷举三乘三格形"] += 1
    for trial in range(140):
        width = rng.randrange(4, 10)
        height = rng.randrange(4, 10)
        sheets = 1 if trial < 80 else 2
        # 多层表只粘无完整二乘二方块的骨架，避免在顶点绕行多周。
        cells = {(x, y) for x in range(width) for y in range(height)
                 if x % 2 == 0 or y % 2 == 0 or (sheets == 1 and rng.random() < .52)}
        q = build(cells, sheets, rng.choice([1, 1, .97, .91]), rng, True)
        basis = q.generators(rng)
        tracks = set(range(len(q.v)))
        for active in [tracks, {j for j in sorted(tracks) if rng.random() < .72}]:
            rng.shuffle(basis)
            q.test(basis, active, tally)
    for key in ["非空生成系", "两头在内部的裂缝", "一轮选中多段", "切开旧接线", "剩余弧横穿"]:
        check(tally[key] > 0, "缺少非平凡样例"+key)
    print("沿轨道切开与剩余相对生成系核验通过")
    for name, count in tally.items():
        print(name, count)


if __name__ == "__main__":
    main()
