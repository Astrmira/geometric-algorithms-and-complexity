"""第 1044 至 1059 篇的有限核验。只使用整数和有理数。"""

from fractions import Fraction as F
from itertools import combinations, permutations, product
from math import comb


def check_forests():
    """按所有时序逐次检查前缀图、截停箭头和窗内反链。"""
    n = 6
    count = arrows = 0
    for seed in range(4):
        contacts = []
        for v in range(n):
            row = [w for w in range(n) if w != v and
                   (v*w + v+w + seed) % 5 != 0]
            row.sort(key=lambda w: ((w*(seed+1)+v*w*w+seed*v) % 11, w))
            contacts.append(row)
        for order in permutations(range(n)):
            pos = {v: j for j, v in enumerate(order)}
            placed = {}
            parent = {}
            old = set(combinations(range(n), 2))
            for v in order:
                pending = {}
                for w in set(range(n)) - placed.keys():
                    seen = []
                    for u in contacts[w]:
                        if w in placed.get(u, ()):
                            break
                        seen.append(u)
                    pending[w] = seen
                graph = {(i, j) for i, j in combinations(sorted(pending), 2)
                         if j in pending[i] and i in pending[j]}
                assert graph <= old
                for i in pending:
                    for j in pending[i]:
                        if v == j and i in pending[v]:
                            ix = pending[i].index(j)
                            nxt = dict(placed)
                            nxt[v] = pending[v]
                            prefix = []
                            for u in contacts[i]:
                                if i in nxt.get(u, ()):
                                    break
                                prefix.append(u)
                            assert prefix == pending[i][:ix]
                            old_degree = sum(i in e for e in graph)
                            rank = sum(i in pending.get(u, ()) for u in pending[i][:ix])
                            assert old_degree > rank
                placed[v] = pending[v]
                d = len(placed[v])
                if d < len(contacts[v]):
                    u = contacts[v][d]
                    assert pos[u] < pos[v] and v in placed[u]
                    parent[v] = u
                    arrows += 1
                old = graph
            classes = {}
            for j, v in enumerate(order):
                h = v
                length = 0
                while h in parent and pos[parent[h]]//3 == j//3:
                    h = parent[h]
                    length += 1
                classes[v] = j//3, length
            mass = {v: 1+(order[v]+v) % 4 for v in order}
            total = sum(mass.values())
            for v in reversed(order):
                if v in parent:
                    u = parent[v]
                    assert classes[v] != classes[u]
                    mass[u] += mass[v]
            for key in set(classes.values()):
                assert sum(mass[v] for v in order if classes[v] == key) <= total
            count += 1
    assert arrows
    return count, arrows


def check_drift():
    """同一标签的至多三个位置必须整体结算。"""
    count = 0
    for size in range(1, 8):
        for word in product(range(3), repeat=size):
            if max(map(word.count, set(word))) > 3:
                continue
            for bits in product((1, 5), repeat=3):
                weights = [bits[i] for i in word]
                loss = sum(bits[i]*sum(weights[word.index(i):]) for i in set(word))
                assert 6*loss >= sum(weights)**2
                count += 1
    for d in range(1, 60):
        for k in range(1, 9):
            assert 2*sum(d**k-j**k for j in range(d)) >= d**(k+1)
    return count


def check_exit():
    """固定矩形带内从零高起步，用末列间隔直接复算注入重数。"""
    # 各项是起高、末高、是否有端点落在带内。外壁为正负一百。
    segments = [(-44, -14, False), (31, -12, False), (10, 41, False),
                (-87, 79, False), (66, -77, False), (19, 71, False),
                (-30, -53, False), (38, 28, False), (-65, -11, False),
                (0, 87, True), (0, -96, True), (28, 140, False)]
    n = len(segments)
    grid = range(n)
    decoded = {}
    sums = {q: [F(0)]*(n+1) for q in (F(1, 9), F(1, 3), F(4, 5))}
    for sample in range(1 << n):
        hit = {i for i in grid if sample >> i & 1}
        if any(segments[i][2] for i in hit):
            continue
        low = max([-100]+[segments[i][1] for i in hit if segments[i][0] < 0])
        high = min([100]+[segments[i][1] for i in hit if segments[i][0] > 0])
        rest = [i for i in grid if i not in hit and low < segments[i][1] < high]
        for q, table in sums.items():
            prob = q**len(hit)*(1-q)**(n-len(hit))
            for k in range(1, len(rest)+1):
                table[k] += comb(len(rest), k)*prob
        for k in range(1, len(rest)+1):
            for extra in combinations(rest, k):
                key = sample + sum(1 << i for i in extra), k
                decoded[key] = decoded.get(key, 0)+1
    for (_, k), val in decoded.items():
        assert val <= 2**k
    for q, table in sums.items():
        assert all(val <= (2*(1-q)/q)**k for k, val in enumerate(table) if k)
    assert max(decoded.values()) >= 2
    return len(decoded), max(decoded.values())


def det(a, b, c):
    return (a[0]*(b[1]*c[2]-b[2]*c[1]) +
            a[1]*(b[2]*c[0]-b[0]*c[2]) +
            a[2]*(b[0]*c[1]-b[1]*c[0]))


def signs(v):
    x, y, z = v
    return (x, y, 13-x-y, z-3*x+2*y-1)


def bits(v, mask):
    a = signs(v)
    vertical = tuple(a[i] > 0 if mask[i] else False for i in range(3))
    present = all(not mask[i] or vertical[i] for i in range(3))
    # 不起作用的边要求整只原格已在该投影半平面内部。
    return (*vertical, a[3] > 0 if present else False)


def open_hit(tet):
    """支撑截面由异号棱给出，依次裁剪三条边的正侧。"""
    val = list(map(signs, tet))
    pos = [i for i in range(4) if val[i][3] > 0]
    neg = [i for i in range(4) if val[i][3] < 0]
    if not pos or not neg:
        return False
    if len(pos) == len(neg):
        pairs = [(pos[a], neg[b]) for a, b in ((0, 0), (0, 1), (1, 1), (1, 0))]
    else:
        pairs = list(product(pos, neg))
    poly = []
    for u, v in pairs:
        b, c = val[u], val[v]
        poly.append(tuple(F(b[3]*c[j]-c[3]*b[j], b[3]-c[3]) for j in range(3)))
    for j in range(3):
        out = []
        for a, b in zip(poly, poly[1:]+poly[:1]):
            if a[j] >= 0:
                out.append(a)
            if a[j]*b[j] < 0:
                out.append(tuple((a[j]*b[h]-b[j]*a[h])/(a[j]-b[j]) for h in range(3)))
        poly = out
    area = sum(a[0]*b[1]-a[1]*b[0] for a, b in zip(poly, poly[1:]+poly[:1]))
    return area != 0


def check_readings():
    vertices = [(i, j, (5*i*i+3*j-7*i*j) % 51-22)
                for i in (-4, 2, 6, 12) for j in (-2, 1, 3, 9)]
    vertices = [v for v in vertices if all(signs(v))]
    total = hit = internal = 0
    for tet in combinations(vertices, 4):
        a = tet[0]
        if not det(*(tuple(x-y for x, y in zip(v, a)) for v in tet[1:])):
            continue
        actual = open_hit(tet)
        for mask in product((0, 1), repeat=3):
            if any(not mask[j] and signs(v)[j] < 0 for j in range(3) for v in tet):
                continue
            total += 1
            if actual:
                hit += 1
                read = set(bits(v, mask) for v in tet)
                assert len(read) >= 2
                if len({s[:3] for s in read}) == 1:
                    internal += 1
    assert 0 < internal < hit < total
    return total, hit, internal


def upper_facets(pts):
    """独立列举向上的支撑平面，保留每面全部顶点。"""
    ps = sorted(set(pts))
    result = set()
    for a, b, c in combinations(ps, 3):
        u = tuple(x-y for x, y in zip(b, a))
        v = tuple(x-y for x, y in zip(c, a))
        normal = tuple(u[j]*v[k]-v[j]*u[k] for j, k in ((1, 2), (2, 0), (0, 1)))
        if not normal[2]:
            continue
        if normal[2] < 0:
            normal = tuple(-s for s in normal)
        face = []
        for p in ps:
            d = sum(w*(x-y) for w, x, y in zip(normal, p, a))
            if d > 0:
                break
            if d == 0:
                face.append(p)
        else:
            result.add(frozenset(face))
    return result


def check_hulls():
    # 以二十倍横标保留整数。面号 k 的上界是这一族平面的逐点最小值。
    def point(x, y):
        z = min(2000 + 20*k*k - 2*k*x + 2*k*(k-1)*y for k in range(-3, 4))
        return x, y, z

    ends = [[point(s*x, y) for x, y in ((140, -4), (200, -2), (200, 2), (140, 4))]
            for s in (-1, 1)]
    folds = [[point(20*k+10+2*k*y, y) for y in (-4, 4)] for k in range(-3, 3)]
    caps = [frozenset(ends[i]+folds[i]) for i in (0, -1)]
    count = faces = 0
    for chosen in product((0, 1), repeat=4):
        kept = [folds[0]]+[folds[j+1] for j in range(4) if chosen[j]]+[folds[-1]]
        predicted = set()
        for a, b in zip(kept, kept[1:]):
            fs = upper_facets(a+b)
            assert 1 <= len(fs) <= 2
            predicted.update(fs)
        strip = sum(kept, [])
        assert upper_facets(strip) == predicted
        # 左右六边形不受任何中间横线选择的影响。
        assert all(len(c) == 6 for c in caps)
        assert upper_facets(ends[0]+strip+ends[1]) == predicted.union(caps)
        count += 2
        faces += 2*len(predicted)+len(caps)
    return count, faces


def check_gaps():
    """逐项列出三种小表及给定小表后的补回概率。"""
    checks = 0
    for d in range(1, 32):
        p = F(d, 32)
        a = p
        early = p+(1-p)*p
        real = early+(1-p)**2*p/2
        assert a/real >= F(2, 5)
        assert p <= real <= 3*p
        for t in (F(1, 9), F(1, 3), F(1, 2), F(7, 8), F(1)):
            s = t/2
            fresh = p*(t-s)/(1-p*s)
            rest = p*(1-s-(t-s)/2)/(1-p*s-p*(t-s)/2)
            assert fresh >= p*t/2
            assert p/4 <= rest <= min(4*p, 1)
            checks += 1
        b, g = p/2, p/2
        assert (b/2)/(b/2+g) == F(1, 3)
        assert (g/2)/(1-b-g/2) == p/(4-3*p) >= p/4
        small = (b/2, b/4+g/2, 1-b/2-b/4-g/2)
        assert small == (p/4, 3*p/8, 1-5*p/8)
        assert (b/4)/small[1] == F(1, 3)
        assert (b/4)/small[2] == p/(8-5*p)
        assert small[0]/sum(small[:2]) == F(2, 5)
    return checks


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("截停排列、实箭头", *check_forests())
    print("重复标签的删尾表", check_drift())
    print("末列扩大样本与阶数、最大原像数", *check_exit())
    print("四位检验、实际开穿、仅由第四位分开的开穿", *check_readings())
    print("全凸包与逐排构造、上面数", *check_hulls())
    print("到场与三种条件恢复", check_gaps())


if __name__ == "__main__":
    main()
