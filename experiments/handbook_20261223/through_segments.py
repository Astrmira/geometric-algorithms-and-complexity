"""笔记 940–943。非共面四角、交段换端、横切带和优先次序的精确检查。"""
from collections import Counter
from fractions import Fraction as F
from itertools import permutations, combinations
from math import factorial
from random import Random


if not __debug__:
    raise RuntimeError("请保留断言")


def tri(a, b, c):
    x0, y0, z0 = a
    x1, y1, z1 = (b[k]-a[k] for k in range(3))
    x2, y2, z2 = (c[k]-a[k] for k in range(3))
    det = x1*y2-y1*x2
    r = F(z1*y2-z2*y1, det)
    s = F(x1*z2-x2*z1, det)
    return r, s, z0-r*x0-s*y0


def value(h, x, y):
    return h[0]*x+h[1]*y+h[2]


def upper(corners):
    fs = {tri(*vs) for vs in combinations(corners, 3)}
    fs = tuple(f for f in fs if all(value(f, x, y) >= z for x, y, z in corners))
    assert len(fs) in (1, 2)
    return fs


def partitions(d):
    parent = {}
    split = {}
    def visit(node):
        a, b = node
        if b <= a+1:
            return
        low = min(d[a+1:b])
        ms = [i for i in range(a+1, b) if d[i] == low]
        z = ms[len(ms)//2]
        split[node] = z
        for kid in ((a, z), (z, b)):
            parent[kid] = node
            visit(kid)
    visit((0, len(d)-1))
    return parent, split


def exercise(rng, cnt):
    n, w = rng.randint(6, 14), rng.randint(1, 8)
    d = [0]+[rng.randint(1, 10) for _ in range(n-1)]+[0]
    parent, split = partitions(d)
    # 屋面取 z=-(2j+1)y+j(j+1)h+c_j x 的下包络，折棱的纵坐标随 x 移动。
    h = 257
    c = [rng.randint(-12, 12) for _ in range(n)]
    supports = [(c[j], -2*j-1, j*(j+1)*h) for j in range(n)]
    def vertex(j, x):
        y = j*h + (F(x*(c[j]-c[j-1]), 2) if 0 < j < n else 0)
        z = value(supports[min(j, n-1)], x, y)
        assert z == min(value(f, x, y) for f in supports)
        return x, y, z
    def roof(x, y):
        return min(value(f, x, y) for f in supports)
    def corner(node):
        l, r = node
        a = -max(d[l], d[r])
        return tuple(vertex(t, x) for t in node for x in (a, w))
    def chord(node, y):
        j, k = node
        return j*k*h-(j+k)*y
    def ht(x, y, faces):
        return min(value(f, x, y) for f in faces)
    # 随机取一棵选中的子树，交线从两侧进入；投影沿直线。
    nodes = [x for x in split if x[1]-x[0] >= 4]
    b = rng.choice(nodes)
    corners = upper(tuple(vertex(t, x) for t in b for x in (0, w)))
    y0 = rng.randrange(b[0]*h+20, b[1]*h-20)
    y1 = rng.randrange(b[0]*h+20, b[1]*h-20)
    if not y0 % h or y1 in (vertex(t, w)[1] for t in range(b[0], b[1]+1)):
        return
    v = F(y1-y0, w)
    def y(x):
        return y0+v*x
    def top(x):
        return roof(x, y(x))
    a0, a1 = (top(x)-ht(x, y(x), corners) for x in (0, w))
    if min(a0, a1) <= 0:
        return
    z0 = top(0)-a0*F(rng.randint(1, 99), 100)
    z1 = top(w)-a1*F(rng.randint(1, 99), 100)
    dz = (z1-z0)/w
    def z(x):
        return z0+dz*x
    def vertices(x0, x1, fs):
        # 在指定交线上，仿射片最小值的拐点只能在片间交点。
        pts = {F(x0), F(x1)}
        for f, g in combinations(fs, 2):
            den = f[0]-g[0]+v*(f[1]-g[1])
            if den:
                x = F(value(g, 0, y0)-value(f, 0, y0), den)
                if x0 < x < x1:
                    pts.add(x)
        return pts
    if any(z(x) <= ht(x, y(x), corners) for x in vertices(0, w, corners)):
        return
    cnt["横穿"] += 1
    cnt["斜四角"] += len(corners) == 2
    # 在新缝上独立定位负责该高度的一步。
    step = b
    while True:
        j, k = step
        m = split[step]
        kid = (j, m) if y0 < m*h else (m, k)
        if z0 < chord(kid, y0):
            break
        if z0 == chord(kid, y0):
            return
        step = kid
    assert chord(step, y0) < z0 < chord(kid, y0)
    slopes = rng.sample(range(-4*n, n), 2)
    labels = [(dz-s*v, s, z0-s*y0) for s in slopes]
    def tags(f, node):
        vs = corner(node)
        signs = {a: [value(f, x, yy)-zz for x, yy, zz in vs[2*t:2*t+2]]
                 for t, a in enumerate(node)}
        allsigns = sum(signs.values(), [])
        assert min(allsigns) <= 0 <= max(allsigns)
        hit = [a for a in node if min(signs[a]) <= 0 <= max(signs[a])]
        # 轴还可能在垂直延长的另一段上相交。
        paths = []
        for a in hit or [a for a in node if max(signs[a]) < 0]:
            x = -max(d[q] for q in node)
            seq = [value(f, *vertex(a,t)[:2])-vertex(a,t)[2] for t in (x, w)]
            assert min(seq) <= 0
            paths.append(a)
        assert paths
        return paths
    def chosen(f):
        j, k = step
        m = split[step]
        for l, r in ((j, m), (m, k)):
            gaps = [value(f, 0, t*h)-chord((l, r), t*h) for t in (l, r)]
            if min(gaps) <= 0 <= max(gaps):
                return l, r
        raise AssertionError("两个孩子都未截到该线")
    options = {f: tags(f, chosen(f)) for f in labels}
    for start in step:
        signers = [f for f in labels if start in options[f]]
        if not signers:
            continue
        node, u, jumps = step, start, 0
        while True:
            old = node
            while node != b and u in parent[node]:
                node = parent[node]
            k = node[0]+node[1]-u
            assert node[0] <= old[0] < old[1] <= node[1] and u in node
            assert node == b or d[k] <= d[u]
            left = -d[u]
            # 轴判据沿整段读，覆盖当前所属分界的左右延伸。
            axis_left = min(-max(d[t] for t in (old if jumps else chosen(signers[0]))), left)
            def near(f, t):
                x, yy, zz = vertex(u, t)
                return value(f, x, yy)-zz
            assert any(min(near(f, axis_left),near(f,w)) <= 0 for f in signers)
            fs = upper(corner(node))
            bad = z0 <= ht(0, y0, fs)
            if not bad and left:
                g = vertices(left, 0, fs) | vertices(left, 0, supports)
                for a in node:
                    s = F(vertex(a, 1)[1]-a*h)
                    if v != s:
                        x = F(a*h-y0, v-s)
                        if left < x < 0:
                            g.add(x)
                for x in sorted(g, reverse=True):
                    if z(x) >= top(x):
                        cnt["真端"] += 1
                        break
                    if z(x) <= ht(x, y(x), fs):
                        bad = True
                        break
                else:
                    assert vertex(node[0], left)[1] < y(left) < vertex(node[1], left)[1]
                if not bad and z(left) >= top(left):
                    break
            if not bad:
                cnt["到墙"] += 1
                for f in signers:
                    if near(f, left) < 0:
                        _, yy, zz = vertex(k, left)
                        assert value(f, left, yy) > zz
                        cnt["越过上沿"] += 1
                break
            cnt["双接触"] += 1
            got = {f: tags(f, node) for f in labels}
            if node == b:
                break
            signers = [f for f in labels if k in got[f]]
            if not signers:
                break
            jumps += 1
            assert jumps <= n
            u = k
            cnt["换端"] += 1
            cnt["连续换端"] += jumps > 1

def order_check(cnt):
    for n in range(2, 9):
        tot = [0]*n
        left = [0]*n
        right = [0]*n
        for rank in permutations(range(n)):
            for w in range(2, n+1):
                pref = rank[:w]
                left[w-1] += tuple(sorted(range(w), key=pref.__getitem__)[:2]) == (w-1, 0)
                right[w-1] += int(pref[-1] < pref[0] and all(t > pref[0] for t in pref[1:-1]))
            for j, a in enumerate(rank):
                tot[j] += sum(t < a for t in rank[:j]) <= 2
            cnt["次序"] += 1
        for j in range(1, n+1):
            assert tot[j-1] == F(min(j, 3), j) * factorial(n)
            if j >= 2:
                assert right[j-1] == factorial(n) // (j*(j-1))
                assert left[j-1] == right[j-1]
        # 给定一个墙点，按到两端的距离列举全部可认领自己的宽度。
        for z in range(n):
            slots = Counter()
            for a in range(z+1):
                for t in range(max(z, a+1), n):
                    width = t-a
                    slots[width.bit_length()] += F(1, width*(width+1))
            assert max(slots.values()) <= 2


def band(cnt):
    # 用平行四边形穷举横切。每个中间小条从相邻表中找首个收缩区间。
    for k in range(1, 12):
        for a in range(1, k+1):
            for b in range(a+1, k+2):
                for mask in range(1 << (k-1)):
                    steps = [0]+[i for i in range(1, k) if mask >> (i-1) & 1]+[k+2]
                    zero = [x < a or y > b for x, y in zip(steps, steps[1:])]
                    assert zero[-1]
                    target = None
                    for j in reversed(range(len(zero))):
                        if zero[j]:
                            target = j
                        else:
                            assert steps[j] >= a and steps[j+1] <= b
                            assert target is not None and j < target
                            cnt["中间细条"] += 1
                    cnt["带横切"] += 1


if __name__ == "__main__":
    summary = Counter()
    rng = Random(230943)
    for _ in range(6000):
        exercise(rng, summary)
    order_check(summary)
    band(summary)
    for key, total in summary.items():
        print(key, total)
    for key in ("横穿", "斜四角", "真端", "双接触", "到墙", "越过上沿", "换端", "连续换端", "次序", "中间细条"):
        assert summary[key] > 0
