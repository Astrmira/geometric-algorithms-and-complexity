"""用整数和有理数检查笔记 36g 的全支持三角形构造、匹配与分层计数。"""

from fractions import Fraction as F
from itertools import combinations, product
from random import Random


def inside(point, label, closed=False):
    x, y = point
    a, b, h = label
    return 0 < x < a and 0 < y and (y <= h if closed else y < h) and b*x+a*y > a*b


def build_family(r):
    d = [F(1, 16*8**i) for i in range(1, r+1)]
    truth = [(1-e, 2*e) for e in d]
    up = [(1-3*e/4, F(2)) for e in d[:-1]]
    right = [(2-d[-1]/2, e) for e in d[:-1]]
    clouds = [[(1-7*e/8, e*(F(1, 2)+F(j, 16*(r+1)))) for j in range(1, r+1)]
              for e in d[:-1]]
    labels = [(F(1), F(1), F(1)), (F(2), F(3), F(3))]
    labels += [(1-3*e/4, 3*e/4, 3*e/4) for e in d[:-1]]
    return truth, up, right, clouds, labels


def verify_family(r):
    truth, up, right, clouds, labels = build_family(r)
    points = set(truth + up + right + [p for cloud in clouds for p in cloud])
    expected = [set(truth), set(up + right)] + list(map(set, clouds))
    assert len(points) == r*r + 2*r - 2
    assert sum(map(len, expected)) == len(points)
    for label, intended in zip(labels, expected):
        assert {p for p in points if inside(p, label)} == intended
        assert r <= len(intended) < 2*r
    for i, j in combinations(range(r), 2):
        p, q = truth[i], truth[j]
        assert p[0] < up[i][0] < q[0] and p[1] < up[i][1]
        assert q[1] < right[i][1] < p[1] and q[0] < right[i][0]
        assert all(p[0] < x < q[0] and q[1] < y < p[1] for x, y in clouds[i])
    if r <= 8:
        for k in range(2, r+1):
            for indices in combinations(range(r), k):
                a, b = truth[indices[0]], truth[indices[-1]]
                assert sum(a[0] <= x <= b[0] and b[1] <= y <= a[1]
                           for x, y in points-set(truth)) >= (k-1)*r
                assert len({up[i] for i in indices[:-1]}) == k-1
                assert len({right[i] for i in indices[:-1]}) == k-1
    return len(points)


def verify_windows():
    # 共线、同列、同高、等于顶边或斜边的点都保留，分别检查开顶与闭顶。
    pts = list(product(range(1, 10), repeat=2))
    checks = 0
    for a, b, h, closed in product(range(3, 9), range(4, 11), [3, 5, 7], [False, True]):
        label = (a, b, h)
        T = {p for p in pts if inside(p, label, closed)}
        for axis in (0, 1):
            order = sorted(pts, key=lambda p: (p[axis], p[1-axis]))
            ids = [i for i, p in enumerate(order) if p in T]
            for left, stop in combinations(ids, 2):
                band = order[left:stop+1]
                curtain = {p for p in band if b*p[0] + a*p[1] > a*b}
                outer = {p for p in band if ((p[1] > h if closed else p[1] >= h)
                                              if axis == 0 else p[0] >= a)}
                assert curtain - T == outer
                for stride in (1, 2, 3):
                    pool = [p for p in order if p in outer or (p[0]+2*p[1]) % 3 == 0]
                    if len(set(band) & set(pool)) >= stride:
                        assert set(band) & set(pool[stride-1::stride])
                checks += 1
    return checks


def verify_error_bound():
    # 穷举三点上的两真迹与两代理，核对允许误收后的交界。
    sets = [{i for i in range(3) if mask >> i & 1} for mask in range(8)]
    for t, u, a, b in product(sets, repeat=4):
        assert len(a & b) <= len(t & u) + len(a - t) + len(b - u)


def assigns_distinct(neighbours, copies):
    owner = {}

    def augment(token, seen):
        for h in neighbours[token[0]]:
            if h in seen:
                continue
            seen.add(h)
            if h not in owner or augment(owner[h], seen):
                owner[h] = token
                return True
        return False

    for z in range(len(neighbours)):
        for i in range(copies):
            if not augment((z, i), set()):
                return False
    assert len(set(owner.values())) == len(neighbours)*copies
    return True


def verify_matching():
    # 穷举小关联表，并另测正副本数、两轴必须共用一份匹配的情形。
    count = 0
    positive = 0
    for mask in range(1 << 12):
        nb = [{j for j in range(4) if mask >> (4*z+j) & 1} for z in range(3)]
        degree = min(map(len, nb))
        size = max(1, max(sum(j in row for row in nb) for j in range(4)))
        copies = degree//size
        for bits in range(1, 8):
            rows = [z for z in range(3) if bits >> z & 1]
            assert len(set().union(*(nb[z] for z in rows))) >= copies * len(rows)
        assert assigns_distinct(nb, copies)
        count += 1
        positive += copies > 0
    pairs = list(combinations(range(8), 2))
    nb = [{j for j, pair in enumerate(pairs) if z in pair} for z in range(8)]
    # 删去覆盖整个池的一个例外标签后，点度数仍为 7，每个其余标签仅含两点。
    assert assigns_distinct(nb, 3)
    return count, positive


def hall_witness(neighbours, demand):
    # 先求请求副本到标签的最大匹配，再从全部未配副本出发作交错搜索。
    tokens = [(q, i) for q in range(len(neighbours)) for i in range(demand)]
    owner = {}

    def augment(token, seen):
        for label in neighbours[token[0]]:
            if label in seen:
                continue
            seen.add(label)
            if label not in owner or augment(owner[label], seen):
                owner[label] = token
                return True
        return False

    for token in tokens:
        augment(token, set())
    unmatched = set(tokens) - set(owner.values())
    if not unmatched:
        return None
    todo = list(unmatched)
    reached = set(unmatched)
    labels = set()
    while todo:
        token = todo.pop()
        for label in neighbours[token[0]] - labels:
            labels.add(label)
            assert label in owner
            if owner[label] not in reached:
                reached.add(owner[label])
                todo.append(owner[label])
    assert len(labels) < len(reached)
    requests = {token[0] for token in reached}
    assert set().union(*(neighbours[q] for q in requests)) == labels
    assert len(labels) < demand * len(requests)
    a, b = ({q for q in requests if q % 2 == side} for side in [0, 1])
    largest = a if len(a) >= len(b) else b
    assert len(set().union(*(neighbours[q] for q in largest))) < 2*demand*len(largest)
    return largest


def verify_cross_target():
    # 两种方向交替编号。用穷举独立核对匹配是否存在及失败子族的方向。
    failures = 0
    successes = 0
    for rows, columns in [(4, 3), (3, 4)]:
        for mask in range(1 << (rows*columns)):
            nb = [{j for j in range(columns) if mask >> (columns*q+j) & 1} for q in range(rows)]
            for demand in (1, 2):
                witness = hall_witness(nb, demand)
                exact = all(len(set().union(*(nb[q] for q in range(rows) if bits >> q & 1)))
                            >= demand*bits.bit_count() for bits in range(1, 1 << rows))
                assert exact == (witness is None)
                failures += not exact
                successes += exact
    assert successes > 0
    # 一个几何实例的两个相反方向都必须使用同一条标签。
    truth, up, right, clouds, labels = build_family(8)
    nb = [{j for j, lab in enumerate(labels) if any(inside(z, lab) for z in group)}
          for group in (up, right)]
    assert nb == [{1}, {1}] and hall_witness(nb, 1) is not None
    # 另测有解的两个方向，以及仅全用副本时才失败的边界。
    nb = [{0, 1}, {1, 2}, {2, 3}, {0, 3}]
    assert hall_witness(nb, 1) is None and hall_witness(nb, 2) is not None
    return failures, successes


def verify_separators():
    def dot(v, point):
        return sum(a*b for a, b in zip(v, point))

    def label(v):
        return (1/v[0], 1/v[1], 1/v[1])

    target = (F(1), F(1))
    count = 0
    for size in [9, 23]:
        # 每条稍微平移的圆切线只保留一个真点；没有样本点能同时被所有支持者排除。
        W = []
        for i in range(size):
            u = F(3, 8) + F(i, 16*size)
            W.append(((1-u*u)/(1+u*u), 2*u/(1+u*u)))
        gap = min(1-dot(p, q) for p, q in combinations(W, 2))
        normals = [tuple((1+gap/4)*t for t in p) for p in W]
        c = tuple(sum(p[k] for p in W)/size for k in (0, 1))
        assert all(inside(p, label(target)) for p in W)
        assert dot(target, c) > 1
        for j, v in enumerate(normals):
            assert [i for i, p in enumerate(W) if inside(p, label(v))] == [j]
            assert dot(v, c) <= 1
            for z in [(F(9, 10), F(21, 20)), (F(21, 20), F(9, 10))]:
                assert inside(z, label(v)) and not inside(z, label(target))
                assert all(p[0] <= z[0] and p[1] <= z[1] for p in W)
            count += 1
    # 两个支持者的倒数横坐标严格夹住目标，且各自实际命中相反方向的阻挡点。
    W = [(F(3, 5)+F(j, 1000), F(9, 20)-F(j, 2000)) for j in range(12)]
    c = tuple(sum(p[k] for p in W)/len(W) for k in (0, 1))
    lo, hi = (F(1, 2), F(13, 10)), (F(6, 5), F(13, 25))
    assert inside((F(11, 10), F(1, 2)), label(lo))
    assert inside((F(18, 25), F(23, 20)), label(hi))
    assert all(dot(target, p) > 1 and dot(lo, p) <= 1 and dot(hi, p) <= 1 for p in W)
    assert (lo[1]-1)/(1-lo[0]) < c[0]/c[1] < (1-hi[1])/(hi[0]-1)
    # 穷举两个方向都严格分隔时的中心比值次序，包含“另一条线上”的等号情形。
    vectors = list(product((F(1, 2), F(1), F(3, 2)), repeat=2))
    points = list(product((F(1, 4), F(1, 2), F(3, 4), F(1)), repeat=2))
    mutual = 0
    for q, h in combinations(vectors, 2):
        cq = [p for p in points if dot(q, p) > 1 >= dot(h, p)]
        ch = [p for p in points if dot(h, p) > 1 >= dot(q, p)]
        for x, y in product(cq, ch):
            assert (x[0]/x[1]-y[0]/y[1])*(q[0]-h[0]) > 0
            mutual += 1
    assert mutual > 0
    return count, mutual


def verify_deletions():
    # 此处只验证组合删除账本；每一轮允许删除任意指定标签。
    rng = Random(3607)
    rounds = 0
    for _ in range(250):
        n = rng.randrange(10, 32)
        r = rng.randrange(3, min(10, n)+1)
        m = rng.randrange(8, 45)
        D = rng.randrange(1, 9)
        traces = [set(rng.sample(range(n), r)) for _ in range(m)]
        P, Q = set(range(n)), set(range(m))
        easy = shrunk = lost = 0
        for _ in range(8):
            while True:
                weak = [z for z in P if sum(z in traces[q] for q in Q) < D]
                if weak:
                    for z in weak:
                        lost += sum(z in traces[q] for q in Q)
                        P.remove(z)
                small = [q for q in Q if 2*len(traces[q] & P) < r]
                shrunk += len(small)
                Q.difference_update(small)
                if not weak and not small:
                    break
            assert m-len(Q) == easy+shrunk and shrunk*r <= 2*lost <= 2*n*D
            rounds += 1
            if not Q:
                break
            drop = [q for q in sorted(Q) if rng.randrange(4) == 0]
            easy += len(drop)
            Q.difference_update(drop)
    return rounds


if __name__ == "__main__":
    sizes = [(r, verify_family(r)) for r in [3, 5, 8, 17, 33]]
    checks = verify_windows()
    verify_error_bound()
    matching, positive = verify_matching()
    failures, successes = verify_cross_target()
    single, mutual = verify_separators()
    rounds = verify_deletions()
    print(f"全支持有理三角形通过（目标迹重，点数）{sizes}。")
    print(f"两方向开闭边界与锚点检查 {checks} 段；代理交界穷举通过。")
    print(f"匹配核对 {matching} 张关联表，其中 {positive} 张有正副本数；跨目标匹配 {successes} 个可行、{failures} 个失败见证；删除账本 {rounds} 轮通过。")
    print(f"共同分隔通过 {single} 条有理圆切线、双侧弦斜率及 {mutual} 对互向分隔。")
