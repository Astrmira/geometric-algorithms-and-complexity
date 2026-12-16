"""对照 213–215，核验矩形条件、粗网格到细网格的构造及分层代价。"""

from collections import Counter
from itertools import combinations, permutations, product

from verify_local_cuttings import check
from verify_nested_roofs import board, red_rays, split


def violation(points):
    # 同一横坐标或纵坐标的点对免检，闭矩形内的边界点同样有效。
    if len(points) >= 40:
        return prefix_violation(points)
    for p, q in combinations(points, 2):
        a, b = sorted((p[0], q[0]))
        c, d = sorted((p[1], q[1]))
        if a == b or c == d:
            continue
        if not any(r != p and r != q and a <= r[0] <= b and c <= r[1] <= d for r in points):
            return a, b, c, d
    return None


def prefix_violation(points):
    # 大型有限网格使用二维前缀和，闭矩形内恰有两点时才违反条件。
    n = max(max(p) for p in points)
    a = [[0]*(n+1) for _ in range(n+1)]
    for x, y in points:
        a[x][y] = 1
    for x in range(1, n+1):
        for y in range(1, n+1):
            a[x][y] += a[x-1][y]+a[x][y-1]-a[x-1][y-1]
    for (x, y), (u, v) in combinations(sorted(points), 2):
        if x == u or y == v:
            continue
        lo, hi = (y, v) if y < v else (v, y)
        if a[u][hi]+a[x-1][lo-1]-a[u][lo-1]-a[x-1][hi] == 2:
            return x, u, lo, hi
    return None


def minimum(marks, s):
    # 每个未满足的矩形都必须至少加入一个新点，按这一条件分支。
    best = set(product(range(1, s+1), repeat=2))
    done = set()
    def search(pts):
        nonlocal best
        key = frozenset(pts)
        if key in done or len(pts) >= len(best):
            return
        done.add(key)
        hole = violation(pts)
        if not hole:
            best = pts.copy()
            return
        a, b, c, d = hole
        for p in product(range(a, b+1), range(c, d+1)):
            if p not in pts:
                search(pts | {p})
    search(marks)
    return best


def gaps(pts, s, red):
    for i in range(1, s+1):
        cuts = [0]+sorted((v if red else u) for u, v in pts if (u if red else v) == i)+[s+1]
        for a, b in zip(cuts, cuts[1:]):
            yield i, a, b


def greedy(pts, s):
    # 沿每列优先加入没有水平障碍的竖段。横段两端已有竖线贯通时才能撤掉。
    red = set()
    blue = set(product(range(s+1), range(1, s+1)))
    yield red.copy(), blue.copy()
    while blue:
        direct = False
        for x, a, b in gaps(pts, s, True):
            if (x, a) in red:
                continue
            if any((x-1, y) in blue or (x, y) in blue for y in range(a+1, b)):
                continue
            red.update((x, y) for y in range(a, b))
            direct = True
        if direct:
            yield red.copy(), blue.copy()
        erased = False
        for y, a, b in gaps(pts, s, False):
            if (a, y) not in blue:
                continue
            if all(x in (0, s+1) or ((x, y-1) in red and (x, y) in red) for x in (a, b)):
                blue.difference_update((x, y) for x in range(a, b))
                erased = True
        if erased:
            yield red.copy(), blue.copy()
        check(direct or erased, "补点集合没有产生下一步局部切口")
    check(len(red) == s*(s+1), "终态没有全部竖段")


def fine(pts, s, red, blue):
    # 一道粗线替换为三道细线，每个补点固定一个两格见方的方块。
    vr, hb = set(), set()
    for x, y in pts:
        vr.update(product(range(3*x-2, 3*x+1), range(3*y-2, 3*y)))
        hb.update(product(range(3*x-2, 3*x), range(3*y-2, 3*y+1)))
    def stretch(i):
        return 0 if i == 0 else 3*s+1 if i == s+1 else 3*i-1
    for x, y in red:
        vr.update(product(range(3*x-2, 3*x+1), range(stretch(y), stretch(y+1))))
    for x, y in blue:
        hb.update(product(range(stretch(x), stretch(x+1)), range(3*y-2, 3*y+1)))
    return vr, hb


def validate(w, red, blue):
    # 直通性质等价于本模型内点处不存在直角端头与悬端。
    for x, y in product(range(1, w), repeat=2):
        a, b = (x, y-1) in red, (x, y) in red
        c, d = (x-1, y) in blue, (x, y) in blue
        check(not (a or b or c or d) or (a and b) or (c and d), "局部出现拐角或悬端")


def hits(red, blue):
    vr = red | {(x, y+1) for x, y in red}
    hb = blue | {(x+1, y) for x, y in blue}
    return vr & hb


def audit(schedule, s, marks, counts, expected=None):
    w = 3*s+1
    old_v, old_h = next(schedule)
    check(len(old_h) == w*(w-1), "首轮缺少蓝线")
    validate(w, old_v, old_h)
    actual, removed, charged = set(), {}, 0
    for vr, hb in schedule:
        validate(w, vr, hb)
        check(old_v <= vr and hb <= old_h, "两种切口没有保持单调")
        actual |= hits(vr, old_h)
        # 逐段连通计算消失的旧蓝横段。一条横段对应一个三角柱。
        for x, y in old_h-hb:
            if x and (x, y) not in vr:
                check((x-1, y) in old_h-hb or (x, y-1) in vr, "消失横段没有左端点")
            if x == 0 or (x, y) in vr or (x, y-1) in vr:
                charged += 1
        for x, y in hits(vr, old_h)-hits(vr, hb):
            check((x, y) in vr and (x, y-1) in vr, "撤掉最后蓝段后红线没有贯通")
            i = x if (x, y) in old_h else x-1
            low = max(t for t in range(y) if not t or (i, t) in hb)
            high = min(t for t in range(y+1, w+1) if t == w or (i, t) in hb)
            # f(y) 与弦的纵向差为 (y-low)(high-y)。
            check((y-low)*(high-y) > 0 and (x, y) not in removed, "极点高度或归属错误")
            removed[x, y] = i
        old_v, old_h = vr, hb
        counts["局部转换"] += 1
    terminal = hits(set(product(range(1, w), range(w))), old_h)
    check(not set(removed) & terminal, "终态重复支付极点")
    actual |= terminal
    check(actual == set(removed) | terminal, "没有找到所有最后一次相遇")
    check(not violation(actual), "转移点不满足矩形条件")
    reduced = {((x+2)//3, (y+2)//3) for x, y in actual}
    check(marks <= reduced and not violation(reduced), "三线收缩后缺失见证")
    if expected is not None:
        check(reduced == expected, "三线扩张生成了额外接触")
    tets = 3*(charged+len(old_h)+2*w)
    check(len(actual) <= 4*tets and tets <= 12*(w+len(actual)), "分层四面体估计不符")
    counts["不同相遇"] += len(actual)
    counts["正厚折点"] += len(removed)
    counts["三角柱填充"] += tets//3
    return len(actual)

def reversal(k):
    s = 1 << k
    return {(1+int(f"{y:0{k}b}"[::-1], 2), 1+y) for y in range(s)}


def levels(marks, s, times):
    # 这里整条蓝线共用撤除时间，从固定例外方格的边界发射竖向切口。
    w = 3*s+1
    holes = set()
    for x, y in marks:
        holes.update(product((3*x-2, 3*x-1), (3*y-2, 3*y-1)))
    raw = board(w, w, holes)
    data = (*raw[:4], {k: k[0][1] for k in raw[4]})
    for t in range(1+max(times)):
        keep = {j for j in range(1, w) if times[j-1] > t}
        walls = red_rays(data, keep)
        groups = split(data, walls, keep)
        vr, hb = set(), set()
        for x in range(1, w):
            for y in range(w):
                a, b = (x-1, y), (x, y)
                if a in holes or b in holes or groups[a] != groups[b]:
                    vr.add((x, y))
                a, b = (y, x-1), (y, x)
                if a in holes or b in holes or groups[a] != groups[b]:
                    hb.add((y, x))
        yield vr, hb


def depths(times):
    def visit(a, b, k):
        if a >= b:
            yield a, k
            return
        p = max(range(a, b), key=times.__getitem__)
        yield from visit(a, p, k+1)
        yield from visit(p+1, b, k+1)
    return dict(visit(0, len(times), 0))


def main():
    counts = Counter()
    for s in range(1, 6):
        for p in permutations(range(1, s+1)):
            marks = set(zip(p, range(1, s+1)))
            pts = minimum(marks, s)
            check(not violation(pts), "极小补点验证失败")
            states = (fine(pts, s, *state) for state in greedy(pts, s))
            audit(states, s, marks, counts, pts)
            counts["排列极小补点"] += 1
    for k in range(1, 5):
        s = 1 << k
        ordered = {(x, x) for x in range(1, s+1)}
        steps = ordered | {(x, x+1) for x in range(1, s)}
        check(not violation(steps), "同序台阶不满足矩形条件")
        for marks in (ordered, reversal(k)):
            for seq in (tuple(range(1, 3*s+1)), (1,)*(3*s),
                        tuple((i & -i).bit_length() for i in range(1, 3*s+1))):
                total = audit(levels(marks, s, seq), s, marks, counts)
                d = depths(seq)
                height = sum(d[3*i-1] for i in range(1, s+1))
                check(height >= s*k and total >= height-3*s, "整条蓝线的深度下界不符")
                if marks != ordered:
                    check(2*total >= s*k+s+1, "位反转下界不符")
                counts["整行顺序"] += 1
    print("局部切口、矩形条件和位反转下界核验通过")
    print("，".join(f"{key} {n}" for key, n in sorted(counts.items())))


if __name__ == "__main__":
    main()
