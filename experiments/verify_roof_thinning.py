"""对照笔记 198–202 的墙面删样、边界穿越、削角及冲突概率。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random

from verify_local_cuttings import check, det, subsets
from verify_rectangular_caps import eval_at, meet, sequence, surfaces


def vertex(rows):
    # 半空间记为三个系数、常数和所属分组，非负侧保留。
    mat = tuple(r[:3] for r in rows)
    d = det(mat)
    if not d:
        return None
    return tuple(F(det(tuple(r[:i]+(-r[3],)+r[i+1:3] for r in rows)), d)
                 for i in range(3))


def val(row, x):
    return row[0]*x[0]+row[1]*x[1]+row[2]*x[2]+row[3]


def pieces(rng, counts):
    size = 32
    rows = []
    for i, s in product(range(3), (1, -1)):
        rows.append(tuple((s if i == j else 0) for j in range(3))+(0 if s > 0 else size, 0))
    # 先作不依赖候选削角的斜切。选择不使中心被去掉的平面。
    for _ in range(3):
        a = tuple(rng.randint(-8, 8) for _ in range(3))
        rows.append(a+(51-sum(a)*(size//2), 0))
    corners = rng.sample(list(product((1, -1), repeat=3)), 5)
    for i, sign in enumerate(corners):
        for w, level in (((1, 1, 1), 5), ((2, 1, 3), 10)):
            a = tuple(v*s for v, s in zip(w, sign))
            rows.append(a+(size*sum(-x for x in a if x < 0)-level, 1 << i))
    stored, witnesses = {}, {}
    for ids in combinations(range(len(rows)), 3):
        x = vertex([rows[i] for i in ids])
        if x is None:
            continue
        values = [val(row, x) for row in rows]
        if any(v < 0 and r[-1] == 0 for v, r in zip(values, rows)):
            continue
        reject = {r[-1] for v, r in zip(values, rows) if v < 0}
        check(len(reject) <= 1, "严格削去部分有交")
        tight = tuple(i for i, v in enumerate(values) if not v)
        masks, old = stored.setdefault(x, ([], sum(reject)))
        check(old == sum(reject), "顶点冲突标记不唯一")
        witnesses.setdefault(x, []).append(ids)
        masks.append((rows[ids[0]][-1] | rows[ids[1]][-1] | rows[ids[2]][-1], tight))
    polytopes = {}
    for m in range(1 << len(corners)):
        good = {}
        for x, (choices, bad) in stored.items():
            if bad & m:
                continue
            for flags, tight in choices:
                if flags & ~m == 0:
                    good[x] = tuple(i for i in tight if rows[i][-1] & ~m == 0)
                    break
        polytopes[m] = good
    raw = set(polytopes[0])
    for m, poly in polytopes.items():
        single = set(raw)
        for i in range(len(corners)):
            if m >> i & 1:
                single.update(polytopes[1 << i])
        check(set(poly) <= single, "组合削角出现不能由单带定位的顶点")
        counts["同时削角"] += 1
        counts["新顶点"] += len(set(poly)-raw)
        flags = {()}
        for here in poly.values():
            for k in (1, 2):
                flags.update(combinations(here, k))
        for flag in flags:
            # 在整格、面和棱中分别用字典序最小点核对同一结论。
            def pred(x):
                return all(i in stored[x][0][0][1] for i in flag)
            all_tight = [x for x in poly if pred(x)]
            if not all_tight:
                continue
            # 重新枚举有等式的局部极点，其他支持面即使恰好紧也不应强制保留。
            def extreme(t):
                fixed = {i for i, row in enumerate(rows) if not row[-1] & ~t} | set(flag)
                return min(x for x, (choices, reject) in stored.items()
                           if not reject & t and pred(x) and any(set(ind) <= fixed for ind in witnesses[x]))
            x0 = extreme(0)
            hit = stored[x0][1] & m
            x1 = extreme(hit) if hit else x0
            check(x1 == min(all_tight), "单次补切没有恢复同一个最低点")
            counts[("整格最低", "单等式最低", "双等式最低")[len(flag)]] += 1
            counts["最低点改变"] += int(x0 != x1)


def grid(rng, counts):
    red = sequence(rng, 6, True)
    blue = sequence(rng, 7, True)
    # 依次叠加直线以下的零项和以上的负项，得到以蓝线为折痕的凹上界。
    def roof(p):
        return F(7) + sum(min(0, a+b*p[0]-p[1]) for a, b in blue[1:-1])
    for left, right in combinations(range(7), 2):
        k, t = sorted(rng.sample(range(1, 7), 2))
        t = max(t, k+2)
        pts = [meet(red[i], blue[j]) for i, j in ((left, k), (right, k), (right, t), (left, t))]
        cap = surfaces(pts, roof, True)
        for keep in subsets(range(left+1, right)):
            walls = (left,)+keep+(right,)
            for i, j in zip(walls, walls[1:]):
                check(k < t and all(min(eval_at(f, meet(red[u], blue[v])) for f in cap)
                                    == roof(meet(red[u], blue[v])) for u, v in product((i, j), (k, t))),
                      "抽稀后原带两端的高度改变")
            for i in range(left, right):
                if {i, i+1} <= set(walls):
                    check(walls.index(i+1)-walls.index(i) == 1, "两墙均留存而红带消失")
                    counts["保留内带"] += 1
            counts["删内部墙"] += 1
        for _ in range(24):
            h = F(rng.randint(-50, 50)), F(rng.randint(-50, 50)), F(rng.randint(-20, 35), 3)
            # 真平面与两片上壳相遇时，同一平面必须碰到至少一条非对角外边。
            dif = [eval_at(h, p)-roof(p) for p in pts]
            outline = any(x*y <= 0 for x, y in zip(dif, dif[1:]+dif[:1]))
            for f in cap:
                ids = [i for i, p in enumerate(pts) if eval_at(f, p) == roof(p)]
                values = [dif[i] for i in ids]
                if min(values) <= 0 <= max(values):
                    check(outline, "真面只碰到对角线")
                    counts["取出块外边"] += 1


def probabilities(counts):
    # 沿竖列精确枚举未中、首批和末批三种状态，检查截短的几何级数。
    z = F(5, 4)
    for p in (F(1, 11), F(1, 3), F(5, 7), F(1)):
        for q in (p, p/2):
            prob = ((1-p)*(1-q), p, (1-p)*q)
            scale = prob[0]+prob[2]*z
            for size in range(1, 7):
                exact = F(0)
                for trace in product(range(3), repeat=size):
                    weight = F(1)
                    for state in trace:
                        weight *= prob[state]
                    before = trace[:trace.index(1)] if 1 in trace else trace
                    exact += weight*z**before.count(2)
                    counts["竖列状态"] += 1
                closed = p*sum(scale**j for j in range(size))+scale**size
                check(exact == closed and exact <= F(4, 3), "竖列指数矩或抽样概率错误")
        for n in range(1, 18):
            mass = (1-p)**n
            condition = (1-p/2)**n
            check(condition*(1-p/(2-p))**n == mass, "半样本补回的空冲突概率不符")
            counts["补回概率"] += 1


def main():
    rng = Random(201202)
    counts = Counter()
    probabilities(counts)
    for _ in range(6):
        grid(rng, counts)
    for _ in range(10):
        pieces(rng, counts)
    for key in ("最低点改变", "新顶点", "取出块外边", "保留内带"):
        check(counts[key] > 0, "未触发"+key)
    print("删墙、跨带恢复和有理交点核验通过")
    print("，".join(f"{key} {v}" for key, v in sorted(counts.items())))


if __name__ == "__main__":
    main()
