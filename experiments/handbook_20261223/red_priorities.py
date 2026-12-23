"""笔记 935–937：逐次序检查先后条件、父分界见证和整棵子树的并表。"""
from collections import Counter
from fractions import Fraction
from itertools import combinations, permutations, product
from math import factorial
from random import Random

from multiscale import require


def necessary_orders():
    """直接枚举新红缝、旧侧墙和其余内部红分隔的全部可能次序。"""
    count = 0
    for w in range(1, 8):
        red, root, inner = 0, 0, 0
        for order in permutations(range(w+1)):
            # 0 为当前插入，1 和 2 为旧墙。根的判据只用一面旧墙。
            red += w >= 2 and order.index(0) == 2 and set(order[:2]) == {1, 2}
            root += order[:2] == (1, 0)
            sub = tuple(j for j in order if j < w)
            inner += sub[:2] == (1, 0)
            count += 1
        size = factorial(w+1)
        require(Fraction(root, size) == Fraction(1, w*(w+1)), "根节点的次序概率不对")
        if w > 1:
            require(Fraction(red, size) == Fraction(2, (w-1)*w*(w+1)), "双旧墙概率不对")
            require(Fraction(inner, size) == Fraction(1, (w-1)*w), "父分界概率不对")
    return count


def run_map(points):
    """以所占整数位置恢复每一条相接区间。"""
    left = set(points)
    out = {}
    while left:
        x, y = min(left)
        end = y+1
        while (x, end) in left:
            end += 1
        for j in range(y, end):
            out[x, j] = (x, y, end)
            left.remove((x, j))
    return out


def contact_table(cells):
    red = run_map((x, y) for x, y in cells if (x-1, y) in cells)
    blue = run_map((y, x) for x, y in cells if (x, y-1) in cells)
    return red, blue


def blocks(cells, red, early):
    """先按已选的红分隔取行段，只把两侧均为已选横穿的同宽行段合起来。"""
    rows = {}
    for x, y in cells:
        if (x-1, y) in cells and red[x, y] not in early:
            continue
        right = x+1
        while (right, y) in cells and red[right, y] not in early:
            right += 1
        rows[x, right, y] = (red.get((x, y)), red.get((right, y)))
    result = {}
    for (l, r, y), walls in sorted(rows.items()):
        if (l, y) in result:
            continue
        end = y+1
        if set(walls) <= early:
            while rows.get((l, r, end)) == walls:
                end += 1
        for x, j in product(range(l, r), range(y, end)):
            require((x, j) not in result, "行段重叠")
            result[x, j] = (l, r, y, end)
    require(set(result) == cells, "行段不覆盖")
    return result


def cartesian(distance):
    split = {}
    stack = [(0, len(distance)-1, None)]
    while stack:
        a, b, parent = stack.pop()
        if parent is not None:
            require(parent in (a, b) and distance[parent] == max(distance[a], distance[b]),
                    "新增的父分界不是较远端")
        if a+1 == b:
            continue
        d = min(distance[a+1:b])
        candidates = [t for t in range(a+1, b) if distance[t] == d]
        z = candidates[len(candidates)//2]
        require(d >= max(distance[a], distance[b]), "延长越过短分界")
        split[a, b] = (z, parent, len(candidates))
        stack.extend(((a, z, z), (z, b, z)))
    return split


def check_batch(red, blue, old, early, e, block, counter):
    l, r, a, b = block
    x, bottom, top = e
    forward = x == l
    u = x if forward else x-1
    dividers = [j for j in range(a+1, b) if old[u, j-1] != old[u, j]]
    if not dividers:
        return
    require(x in (l, r) and bottom <= a < b <= top, "一批不完全沿着新缝")
    f = r if forward else l
    ends = [a, *dividers, b]
    distance = [0]
    for t in dividers:
        _, p, q = blue[t, x]
        require(p < x < q, "分界没有横过新缝")
        distance.append(x-p if forward else q-x)
    distance.append(0)
    split = cartesian(distance)
    used = Counter()
    for i, j, parent in [(0, len(ends)-1, None)]+[
            v for (h, k), (z, _, _) in split.items() for v in ((h, z, z), (z, k, z))]:
        d = 0 if parent is None else distance[parent]
        lo, hi = (l-d, r) if forward else (l, r+d)
        side = ends[i] if parent != j else ends[j]-1
        require(red[f, side] in early and red[x, side] == e, "根或子节点缺少所需的已插墙")
        late = [red[p, side] for p in range(lo+1, hi) if p != x]
        require(early.isdisjoint(late) and len(set(late+[red[f, side], e])) == len(late)+2,
                "第一行的必要事件不成立")
        require(len(late) == hi-lo-1-int(parent is not None), "取错了须较晚的位置数")
        if parent is not None:
            used[parent] += 1
            t = ends[parent]
            require((t, lo-1 if forward else hi) not in blue, "原端没有给出延长矩形的外墙")
            for y, p in product(range(ends[i]+1, ends[j]), range(lo, hi)):
                require((y, p) in blue, "延长矩形缺少一条蓝配对")
        counter["非根读法" if d else "根读法"] += 1
    require(all(used[h] == 2 for h in range(1, len(ends)-1)), "分界用量与子数不同")
    counter["多种距离"] += len(set(distance)) > 2
    counter["距离平局"] += any(k > 1 for z, parent, k in split.values())


def validate(cells, rng, counter, exact):
    red, blue = contact_table(cells)
    edges = sorted(set(red.values()))
    cache = {}

    def state(h):
        key = frozenset(h)
        if key not in cache:
            cache[key] = blocks(cells, red, key)
        return cache[key]

    orders = permutations(edges) if exact else (rng.sample(edges, len(edges)) for _ in range(40))
    for perm in orders:
        early = set()
        for e in perm:
            x, bottom, top = e
            old, new = state(early), state(early | {e})
            for l, r, a, b in {old[x, y] for y in range(bottom, top)}:
                require(bottom <= a < b <= top and l < x < r, "旧块内不是完整红拆")
                if b-a <= 1:
                    continue
                require(red[l, a] in early and red[r, a] in early, "多行旧块含自然行端")
                require(all(red[p, a] not in early for p in range(l+1, r)), "旧块内有早墙")
                counter["双旧墙"] += 1
            for block in {new[p, y] for p in (x-1, x) for y in range(bottom, top)}:
                check_batch(red, blue, old, early, e, block, counter)
            early.add(e)
        counter["插入次序"] += 1

def pair_sets(rng, counter):
    """给每步强行算名单内所有两两相交，同一子树按无序对去重。"""
    for h in range(2, 10):
        samples = list(product(range(1, 4), repeat=h-1)) if h <= 7 else [
            range(1, h), range(h-1, 0, -1), [1]*(h-1)]
        for seq in samples:
            d = [0, *seq, 0]
            tree = cartesian(d)
            labels = [set(rng.sample(range(18), rng.randrange(1, 8))) for _ in d]
            pairs, cheap = {}, {}
            for (a, b), (z, v, _) in tree.items():
                u = b if v is None or v == a else a
                v = a+b-u
                extra = set(rng.sample(range(18, 23), rng.randrange(4)))
                short = labels[z] | labels[v] | extra
                pairs[a, b] = set(combinations(sorted(short | labels[u]), 2))
                cheap[a, b] = len(short)**2+len(short)*len(labels[u])
            # 自根向下随机选互不为祖先的子树，亦整个取根作为对照。
            for all_at_once in (True, False):
                stack = [(0, h)]
                total, budget = 0, 2*sum(len(z)**2 for z in labels)
                while stack:
                    a, b = stack.pop()
                    if a+1 == b:
                        continue
                    if not all_at_once and not rng.randrange(2):
                        z = tree[a, b][0]
                        stack.extend(((a, z), (z, b)))
                        continue
                    inside = [i for i in tree if a <= i[0] < i[1] <= b]
                    total += len(set().union(*(pairs[i] for i in inside)))
                    budget += sum(cheap[i] for i in inside)
                require(total <= budget, "共用端线的相交对超过并表界")
                counter["并表不等式"] += 1


def main():
    rng = Random(937)
    stats = Counter()
    for heights in product(((0, 2), (1, 4), (0, 4), (2, 5)), repeat=4):
        cells = {(x, y) for x, (a, b) in enumerate(heights) for y in range(a, b)}
        validate(cells, rng, stats, True)
    for w, h in ((5, 5), (6, 7), (9, 11)):
        base = set(product(range(w), range(h)))
        for holes in ({(1, 2)}, {(x, x+1) for x in range(1, w-1)},
                      {(x, y) for x in range(1, w-1, 2) for y in range(1, h-1, 3)}):
            validate(base-holes, rng, stats, False)
    pair_sets(rng, stats)
    require(all(stats[k] > 0 for k in ("根读法", "非根读法", "双旧墙", "多种距离", "距离平局")),
            "删样所需的组合情形未覆盖")
    print("逐排列核对的先后事件样本数", necessary_orders())
    print("逐行重建、分界使用及并表核验", dict(sorted(stats.items())))


if __name__ == "__main__":
    main()
