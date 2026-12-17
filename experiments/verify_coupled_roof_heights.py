"""笔记 334–335。精确核验双侧重心比较及局部极值方程的有限解。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random

from verify_local_cuttings import check

RAYS = ((3, 0), (1, 2), (-1, 4), (-2, 0), (-2, -4), (1, -4))


def det(a, b):
    return a[0]*b[1]-a[1]*b[0]


def policies(vec):
    """枚举重心在原点、支撑仿射无关的权重。"""
    out = []
    for i, j in combinations(range(len(vec)), 2):
        a, b = vec[i], vec[j]
        if det(a, b) == 0 and a[0]*b[0]+a[1]*b[1] < 0:
            k = int(a[0] == 0)
            x = Q(b[k], b[k]-a[k])
            out.append(((i, x), (j, 1-x)))
    for i, j, k in combinations(range(len(vec)), 3):
        a, b, c = vec[i], vec[j], vec[k]
        w = det(b, c), det(c, a), det(a, b)
        if min(w) > 0 or max(w) < 0:
            out.append(tuple((t, Q(v, sum(w))) for t, v in zip((i, j, k), w)))
    check(out, "邻域缺少重心权重")
    for row in out:
        for j in range(2):
            check(sum(w*vec[i][j] for i, w in row) == 0, "权重重心漂移")
        check(sum(w for _, w in row) == 1, "权重未归一")
    return out


def extreme(sign, rows, values):
    return sign*max(sign*sum(w*values[i] for i, w in row) for row in rows)


def stars():
    """六个扇区，每层为一整张面或沿一个直径终止的半张面。"""
    rng = Random(335)
    rows = policies(RAYS)
    total = Counter()
    check({len(x) for x in rows} == {2, 3}, "缺少三点支撑")
    # -1 表示全覆盖，0 至 5 指明半圆起点。最外两层为完整面。
    for state in product(range(-1, 6), repeat=4):
        start = (-1,)+state+(-1,)
        planes = [(rng.randint(-7, 7), rng.randint(-7, 7), i*200) for i in range(6)]
        active = [[j for j, x in enumerate(start) if x < 0 or (s-x) % 6 < 3] for s in range(6)]
        gaps = [list(zip(a, a[1:])) for a in active]
        up = [j for j in range(1, 6) if start[j] == -1]
        down = [j for j in range(5) if start[j] == -1]
        top, floor = {}, {}
        for j in up:
            top[j] = max(i for gs in gaps for i, k in gs if k == j)
        for i in down:
            floor[i] = min(j for gs in gaps for k, j in gs if k == i)
        above, below, x0, x1 = {}, {}, {}, {}
        for t, (rx, ry) in enumerate(RAYS):
            z = [a*rx+b*ry+c for a, b, c in planes]
            check(z == sorted(set(z)), "扇区里高度次序意外改变")
            pairs = set(gaps[t-1]+gaps[t])
            for i, j in pairs:
                lo = max(z[k] for k, h in pairs if h == j)
                hi = min(z[h] for k, h in pairs if k == i)
                x0[t, j] = lo
                x1[t, i] = hi
                above[t, j] = lo+Q(rng.randint(0, 12), 12)*(z[j]-lo)
                below[t, i] = z[i]+Q(rng.randint(0, 12), 12)*(hi-z[i])
            for i, j in pairs:
                # 同一条射线上先选相容的邻点数据，允许某一侧恰好取障碍值。
                below[t, i] = min(below[t, i], above[t, j])
                check(z[i] <= below[t, i] <= x1[t, i] and x0[t, j] <= above[t, j] <= z[j], "邻点越出可行区间")
        a, b = {}, {}
        for sign, frame, anchors, obs, values, out in (
                (1, up, top, x0, above, a), (-1, down, floor, x1, below, b)):
            for j in frame:
                hv = [obs[t, j] for t in range(6)]
                value = extreme(sign, rows, hv)
                h = planes[anchors[j]][2]
                check(sign*(value-h) >= 0, "障碍不满足重心比较")
                out[j] = extreme(sign, rows, [values[t, j] for t in range(6)])
                check(sign*(out[j]-h) >= 0 and sign*(planes[j][2]-out[j]) >= 0, "中心值越界")
                total["anchors"] += 1
        for i, j in set(g for gs in gaps for g in gs):
            if i in down and j in up:
                if j > i+1:
                    check(top[j] >= floor[i], "有中间真面时障碍未能分开")
                    total["hidden"] += 1
                else:
                    check(all((i, j) in gs for gs in gaps), "共同间隙的星形邻域不一致")
                    total["shared"] += 1
                check(b[i] <= a[j], "更新后两侧次序颠倒")
        total["cases"] += 1
    return total


def linear(a):
    """有理消元，最后一列为常数项。"""
    for j in range(len(a)):
        i = next((i for i in range(j, len(a)) if a[i][j]), None)
        check(i is not None, "确定权重后仍未唯一确定解")
        a[i], a[j] = a[j], a[i]
        a[j] = [x/a[j][j] for x in a[j]]
        for k in range(len(a)):
            if k != j and a[k][j]:
                a[k] = [x-a[k][j]*y for x, y in zip(a[k], a[j])]
    return [row[-1] for row in a]


def solve(points, options, fixed, rng):
    index = {p: j for j, p in enumerate(points)}
    action = {p: rng.choice(options[p]) for p in points}
    old, visited = {}, set()
    while True:
        key = tuple(action[p] for p in points)
        check(key not in visited, "选取等号权重时出现循环")
        visited.add(key)
        equations = []
        for p in points:
            row = [Q(0)]*(len(points)+1)
            row[index[p]] = Q(1)
            for q, w in action[p]:
                if q in fixed:
                    row[-1] += w*fixed[q]
                else:
                    row[index[q]] -= w
            equations.append(row)
        heights = dict(fixed)
        heights.update(zip(points, linear(equations)))
        improved = False
        for p in points:
            check(not old or heights[p] >= old[p], "更换权重后值降低")
            scores = [(sum(w*heights[q] for q, w in rule), rule) for rule in options[p]]
            best, rule = max(scores)
            check(best >= heights[p], "方程代回失败")
            if best > heights[p]:
                improved = True
                action[p] = rule
        if not improved:
            return heights, len(visited)
        old = heights


def grids():
    """随机翻转方格对角线。用不同的初始取等约束求同一个解。"""
    rng = Random(334)
    total = Counter()
    for _ in range(96):
        size = rng.randint(3, 6)
        allpts = list(product(range(size+1), repeat=2))
        nb = {p: set() for p in allpts}
        for i, j in product(range(size), repeat=2):
            a, b, c, d = (i, j), (i+1, j), (i+1, j+1), (i, j+1)
            diag = rng.choice([(a, c), (b, d)])
            for p, q in ((a, b), (b, c), (c, d), (d, a), diag):
                nb[p].add(q)
                nb[q].add(p)
        fixed = {p: Q(rng.randint(-75, 75)) for p in allpts
                 if 0 in p or size in p or rng.randrange(12) == 0}
        free = [p for p in allpts if p not in fixed]
        options = {}
        for p in free:
            ring = sorted(nb[p])
            rows = policies([(x-p[0], y-p[1]) for x, y in ring])
            options[p] = [tuple((ring[i], w) for i, w in row) for row in rows]
            total["constraints"] += len(rows)
        v, k = solve(free, options, fixed, rng)
        w, l = solve(free, options, fixed, rng)
        check(v == w, "不同初始权重给出了不同极限")
        # 将同一份边界向下移动后反向解方程，检查所有内部点仍然有序。
        low = {p: -h+Q(rng.randint(0, 10)) for p, h in fixed.items()}
        u, j = solve(free, options, low, rng)
        check(all(-u[p] <= v[p] for p in allpts), "两组格点极限失序")
        total.update(grids=1, systems=k+l+j, points=len(free))
    return total


if __name__ == "__main__":
    x, y = stars(), grids()
    print("扇区组合", x["cases"], "障碍比较", x["anchors"],
          "有中间面", x["hidden"], "共享空隙", x["shared"])
    print("格点剖分", y["grids"], "自由顶点", y["points"],
          "重心约束", y["constraints"], "有理方程组", y["systems"])
