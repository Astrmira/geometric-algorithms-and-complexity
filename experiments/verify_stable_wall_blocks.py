"""核对 208–210 的共同选择、常数个保留标签及取锥面链。"""

from collections import Counter
from itertools import combinations, product
from random import Random

from verify_local_cuttings import check, subsets
from verify_nested_roofs import board, red_rays, split
from verify_roof_thinning import val, vertex


def prepared(keep, w, h, marks):
    # 外框保留，内部的竖墙既有恒定墙，也有可删除的末批墙。
    xs = sorted({0, 1, w-1, w} | set(keep))
    holes = {}
    for i, (x, u) in enumerate(zip(xs, xs[1:])):
        for y in range(h):
            for a, b in product((x, u), (y, y+1)):
                if a in (0, w) or b in (0, h):
                    holes[i, y] = frozenset()
                elif (a, b) in marks and marks[a, b] <= keep:
                    holes[i, y] = marks[a, b] | ({a} & keep)
    raw = board(len(xs)-1, h, set(holes))
    # 同一条蓝色直线只抽一次签，不同样本也用相同结果。
    data = (*raw[:4], {key: key[0][1] for key in raw[4]})
    return xs, holes, data


def proof(q, data, keep, selected, h, counts):
    a, b, c, d = q
    xs, holes, layout = data
    need = {xs[a], xs[b]} & keep
    for row, j in ((c, c-1), (d, d)):
        if row in selected:
            continue
        check(a+1 == b and (a, j) in holes, "未选蓝边旁存在多带或缺少例外面")
        need |= holes[a, j]
        counts["未选蓝边"] += 1
    lo = max({0} | {y for y in selected if y <= c})
    hi = min({h} | {y for y in selected if y >= d})
    for i in (a, b):
        # 两道相邻已选蓝线之间，保住能发射红线的一处缺口。
        choices = []
        for u in (i-1, i):
            for j in range(max(0, lo-1), min(h, hi+1)):
                if (u, j) in holes:
                    choices.append((len(holes[u, j]), j, u))
        check(choices, "红边所在区间找不到发射缺口")
        _, j, u = min(choices)
        need |= holes[u, j]
        counts["远处缺口"] += int(j < c-1 or j > d)
    check(len(need) <= 14 and need <= keep, "保留标签的常数界失效")
    return frozenset(need)


def retention(rng, counts):
    w, h = 10, 11
    labels = tuple(range(2, w-1))
    masks = tuple(frozenset(t) for t in subsets(labels))
    for _ in range(8):
        marks = {(rng.randint(1, w-1), rng.randint(1, h-1)):
                 frozenset(rng.sample(labels, rng.randrange(3))) for _ in range(9)}
        grids = {t: prepared(t, w, h, marks) for t in masks}
        for selected in (set(), set(range(1, h)), set(range(2, h, 2)),
                         set(rng.sample(range(1, h), rng.randint(2, h-2)))):
            actual, certs = {}, {}
            for keep, data in grids.items():
                xs, _, layout = data
                owner = split(layout, red_rays(layout, selected), selected)
                actual[keep] = set()
                for q in set(owner.values()):
                    a, b, c, d = q
                    box = xs[a], xs[b], c, d
                    actual[keep].add(box)
                    certs[keep, box] = proof(q, data, keep, selected, h, counts)
                    counts["实际块"] += 1
            for (keep, box), keep_min in certs.items():
                for extra in subsets(tuple(keep-keep_min)):
                    t = keep_min | frozenset(extra)
                    check(box in actual[t], "指定保留标签后，删墙导致原块未被选中")
                    counts["保块"] += 1
                    internal = {x for x in keep if box[0] < x < box[1]}
                    if internal & t and internal-t:
                        counts["内墙部分保留"] += 1
                if box not in actual[keep & set(box[:2])]:
                    counts["只保外墙失败"] += 1

def tessellate(rows):
    points = {}
    for ids in combinations(range(len(rows)), 3):
        p = vertex([rows[i] for i in ids])
        if p is None:
            continue
        vals = [val(r, p) for r in rows]
        if min(vals) >= 0:
            points[p] = {r for r, x in zip(rows, vals) if not x}
    # 顶点为极点，面上若有三个不同顶点，则这三个顶点不共线。
    planes = {r: {p for p, active in points.items() if r in active} for r in rows}
    faces = {r: pts for r, pts in planes.items() if len(pts) >= 3}
    root = min(points)
    result = set()
    for f in faces.values():
        if root in f:
            continue
        apex = min(f)
        for g in faces.values():
            e = f & g
            if len(e) == 2 and apex not in e:
                result.add((root, apex, min(e), max(e)))
    check(result, "没有取得满维单形")
    return points, result


def cone(rng, counts):
    cube = [(1, 0, 0, 0), (-1, 0, 0, 19), (0, 1, 0, 0),
            (0, -1, 0, 19), (0, 0, 1, 0), (0, 0, -1, 19)]
    def cuts():
        # 随机变更两个角部的支撑。新格可能向一个方向扩大，向另一方向收缩。
        for _ in range(2):
            coef = tuple(rng.choice([-1, 1])*rng.randint(1, 7) for _ in range(3))
            yield coef+(19*sum(max(0, -v) for v in coef)-rng.randint(4, 17),)
    for _ in range(36):
        fixed = list(dict.fromkeys(cube+list(cuts())))
        old = list(dict.fromkeys(fixed+list(cuts())))
        new = list(dict.fromkeys(fixed+list(cuts())))
        xs, before = tessellate(old)
        ys, after = tessellate(new)
        lost = any(min(val(r, x) for r in new) < 0 for x in xs)
        gained = any(min(val(r, y) for r in old) < 0 for y in ys)
        for tet in before:
            counts["原取锥"] += 1
            if not all(xs[x] <= set(new) and min(val(r, x) for r in new) >= 0 for x in tet):
                continue
            check(tet in after, "紧支撑和四点均在，原取锥却改变")
            counts["紧支撑保留"] += 1
            counts["新旧格互不包含"] += int(lost and gained)


def main():
    rng = Random(208210)
    counts = Counter()
    retention(rng, counts)
    cone(rng, counts)
    for key in ("远处缺口", "未选蓝边", "内墙部分保留", "只保外墙失败", "新旧格互不包含"):
        check(counts[key] > 0, "未覆盖"+key)
    print("实际分块与取锥面链核验通过")
    print("，".join(f"{key} {n}" for key, n in sorted(counts.items())))


if __name__ == "__main__":
    main()
