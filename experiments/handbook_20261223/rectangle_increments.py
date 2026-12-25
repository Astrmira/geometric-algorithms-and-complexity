"""第 1470–1472 篇的纵向最大值、分层裁剪及参数树复算。"""
from fractions import Fraction as F
from itertools import product
from random import Random


rng = Random(1471)


def blocks(n, starts):
    cuts = sorted(starts | {n})
    assert cuts[0] == 0
    return [(a, b-1) for a, b in zip(cuts, cuts[1:]) for _ in range(a, b)]


def starts_list(n, height):
    starts = {0}
    result = [blocks(n, starts)]
    for _ in range(height):
        starts.update(rng.sample(range(n), rng.randrange(4)))
        result.append(blocks(n, starts))
    return result


def draw_family(n, xo, xn, yo, yn):
    # 有意让多数矩形共享一个格，右边与上边无需在分割线上。
    tx, ty = rng.randrange(n), rng.randrange(n)
    family = []
    for _ in range(rng.randrange(4, 9)):
        if rng.randrange(6):
            u, v = tx, ty
        else:
            u, v = rng.randrange(n), rng.randrange(n)
        lx = xn[rng.randint(xo[u][0], u)][0]
        ly = yo[rng.randint(yn[v][0], v)][0]
        rx = rng.randint(u, xo[u][1])
        ry = rng.randint(v, yn[v][1])
        assert lx == xn[lx][0] and ly == yo[ly][0]
        assert xo[lx] == xo[rx] and yn[ly] == yn[ry]
        family.append((lx, ly, rx, ry, rng.randint(1, 7)))
    return family


def verify_layers():
    common = both = steps = levels = degenerate = 0
    for _ in range(240):
        n, height = rng.randint(6, 13), rng.randint(2, 7)
        grid = list(product(range(n), repeat=2))
        xs = starts_list(n, height)
        ys = starts_list(n, height)[::-1]
        depth = {p: 0 for p in grid}
        old = depth.copy()
        total = depth.copy()
        for i in range(1, height+1):
            xo, xn, yo, yn = xs[i-1], xs[i], ys[i-1], ys[i]
            family = draw_family(n, xo, xn, yo, yn)
            before = {p: max(depth[p[0], v] for v in range(yn[p[1]][0], p[1]+1)) for p in grid}
            arg = {p: max(range(yo[p[1]][0], p[1]+1), key=lambda v: depth[p[0], v])
                   for p in grid}
            for x, y in grid:
                assert old[x, y] == depth[x, arg[x, y]]
                if x > xo[x][0]:
                    assert before[x-1, y] >= before[x, y]
                if y > yn[y][0]:
                    assert before[x, y-1] <= before[x, y]
            for a, b, c, d, w in family:
                for p in product(range(a, c+1), range(b, d+1)):
                    depth[p] += w
                degenerate += int(a == c or b == d)
                for z in set(before.values()):
                    if before[a, b] < z <= before[c, d]:
                        for x in range(a, c+1):
                            y = next(y for y in range(yn[b][0], yn[b][1]+1) if before[x, y] >= z)
                            assert b <= y <= d
                            levels += 1
                    if before[c, d] < z <= before[a, b]:
                        for y in range(b, d+1):
                            x = max(x for x in range(xo[a][0], xo[a][1]+1) if before[x, y] >= z)
                            assert a <= x <= c
                            levels += 1
            after = {(x, y): max(depth[x, v] for v in range(yn[y][0], y+1)) for x, y in grid}
            for p in grid:
                assert old[p] <= before[p] <= after[p]
                total[p] += after[p]-old[p]
                assert total[p] == after[p] <= max(depth.values())
            # 穷举每层全部非空子族与全部并列极值选择。
            for mask in range(1, 1 << len(family)):
                group = [e for k, e in enumerate(family) if (mask >> k) & 1]
                u = min(e[2] for e in group)
                v = min(e[3] for e in group)
                if any(a > u or b > v for a, b, _, _, _ in group):
                    continue
                corners = {e[2:4] for e in group}
                weight = sum(e[4] for e in group)
                for px, py in product([p for p in corners if p[0] == u],
                                      [p for p in corners if p[1] == v]):
                    assert all(a <= u <= c and b <= arg[py] <= d for a, b, c, d, _ in group)
                    assert weight <= after[px]-old[py]
                    assert after[px]-old[py] <= (before[px]-before[py] +
                                                  (after[px]-old[px]) + (after[py]-old[py]))
                    common += 1
                    both += int(px != py)
            old = after
            steps += 1
    assert both and degenerate and levels
    print("纵向最大值层、公共点极值选择、不同终点、等值线点、退化矩形",
          steps, common, both, levels, degenerate)


def verify_rounding():
    count = 0
    for _ in range(180):
        n, h = 13, 5
        xs = starts_list(n, h)
        ys = starts_list(n, h)[::-1]
        positions = {}
        for a, b, c, d in product(range(n), repeat=4):
            if a >= c or b >= d:
                continue
            j = next((i for i in range(1, h+1) if xs[i][a] != xs[i][c]), None)
            k = next((i for i in range(h+1) if ys[i][b] == ys[i][d]), None)
            if j is None or k is None or not 1 <= k <= j:
                continue
            ax = xs[j][a][1]+1
            by = ys[k-1][b][1]+1
            assert a <= ax <= c and b <= by <= d
            assert xs[j][ax][0] == ax and ys[k-1][by][0] == by
            assert xs[j-1][ax] == xs[j-1][c] and ys[k][by] == ys[k][d]
            assert positions.setdefault((a, b, j, k), (ax, by)) == (ax, by)
            count += 1
    print("横向首分与纵向首合、逐层起点不依赖终点", count)


def verify_sums():
    steps = 0
    for height in list(range(1, 65))+[120, 240, 512, 1024, 2048]:
        kset = [min(height, 1 << (j//4)) for j in range(1, height+1)]
        assert sum(F(1, v) for v in kset) <= 9
        assert sum(F(v*v, 1 << j) for j, v in enumerate(kset, 1)) <= 8
        for j in range(1, height+1):
            k = rng.randint(1, j)
            r = j-k
            assert (1 << k)+j <= (r+2)*(1 << k)
            assert sum(1 << u for u in range(1, j+1)) <= 4*(1 << (j-1))
            steps += 1
    print("层差衰减、底档与跨档级数", steps)


def verify_paths():
    count = 0
    for s in range(2, 140):
        for _ in range(80):
            q = rng.randint(1, 1000)
            mass = rng.randint(1, q)
            size_product = F(1)
            for j in range(s.bit_length()):
                batch = rng.randint(mass, max(mass, (q << (j+1))-1))
                top = max(batch, rng.randint(q << j, (q << (j+1))-1))
                if top >= s*q:
                    break
                size_product *= F(top, max(q, batch))
                mass = top
            assert size_product <= s
            count += 1
    print("跨路径批量质量比的望远镜核验", count)


if __name__ == "__main__":
    verify_layers()
    verify_rounding()
    verify_sums()
    verify_paths()
