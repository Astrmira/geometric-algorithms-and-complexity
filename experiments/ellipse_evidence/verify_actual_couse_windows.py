"""用整数及有理数复核 36m 的窗口、删点量和真正共用的代表对。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random

from verify_routed_light_losses import gates, hit, key, kind, replay, slant, top_ok


def check_windows():
    labels = list(product(range(2, 8), (3, 5, 8, 12)))
    counts = Counter()
    for closed in (False, True):
        for h, q in product(labels, repeat=2):
            for p in product(range(1, 7), repeat=2):
                if not hit(p, h, closed):
                    continue
                a, b = q
                for mode, eligible, proxy in (
                    (0, h[0] <= a, top_ok(p[1], b, closed) and slant(p, q)),
                    (1, h[1] <= b, p[0] < a and slant(p, q)),
                    (2, key(h, 2) <= key(q, 2), h[1] >= b and gates(p, q, closed)),
                    (3, key(h, 2) >= key(q, 2), h[0] >= a and gates(p, q, closed)),
                ):
                    if not eligible:
                        continue
                    assert not proxy or hit(p, q, closed)
                    assigned = kind(h, q)
                    if assigned == 2 and key(h, 2) > key(q, 2):
                        assigned = 3
                    if mode == assigned and hit(p, q, closed):
                        assert proxy
                    counts[mode, closed] += 1
    assert len(counts) == 8 and min(counts.values()) > 0
    return sum(counts.values())


def check_trimming():
    rng = Random(3613)
    count = tested = 0
    for _ in range(60):
        P = rng.sample(list(product(range(1, 12), repeat=2)), 15)
        a, b = rng.randrange(5, 15), rng.randrange(5, 15)
        features = [(x, y, -(a*y+b*x)) for x, y in P]
        A = [i for i, p in enumerate(P) if hit(p, (a, b))][:9]
        if not A:
            continue

        def box(S):
            return tuple(max(features[i][j] for i in S) for j in range(3))

        def hits(bounds):
            return {i for i, f in enumerate(features) if all(x <= y for x, y in zip(f, bounds))}

        sets = [(set(S), len(hits(box(S)))) for k in range(1, len(A)+1)
                for S in combinations(A, k)]
        boxes = [hits(t) for t in product(*[{features[i][j] for i in A} for j in range(3)])]
        for d in (0, 1, 2, 3):
            best = max([0]+[len(S) for S, n in sets if n <= 2*d])
            boxbest = max([0]+[len(B.intersection(A)) for B in boxes if len(B) <= 2*d])
            bad = [S for S, n in sets if len(S) <= 3 and n > 2*d]
            independent = max([0]+[len(S) for S, n in sets if not any(T <= S for T in bad)])
            assert best == boxbest == independent
            tested += int(0 < best < len(A))
            count += 1
    assert tested
    return count, tested


def check_greedy():
    # 用真实墙截断的联合底集核对两次贪心，同时保留完整底集计算强制点。
    rng = Random(3614)
    skipped = 0
    positive = 0
    for closed in (False, True):
        for _ in range(50):
            P = rng.sample(list(product(range(1, 24), repeat=2)), 72)
            B = {i for i, (x, y) in enumerate(P) if x < 10}
            Q = sorted(rng.sample(list(product(range(10, 18), range(11, 28))), 9),
                       key=lambda q: (F(q[1], q[0]), q))
            T = [{i for i, p in enumerate(P) if hit(p, q, closed)} for q in Q]
            local = [t & B for t in T]
            var = set.union(*local) - set.intersection(*local)
            d = max(len(a & b) for a, b in combinations(T, 2))
            for e in (0, 1, 2):
                def cover(order):
                    keep, near = [], {}
                    for j in order:
                        k = next((k for k in keep if len((local[k] ^ local[j]) & var) <= e), None)
                        if k is None:
                            keep.append(j)
                        else:
                            near[j] = k
                    return near

                lo, hi = cover(range(len(Q))), cover(reversed(range(len(Q))))
                for j in lo.keys() & hi.keys():
                    assert lo[j] < j < hi[j]
                    S = local[j] & local[lo[j]] & local[hi[j]]
                    assert len(local[j]-S) <= 2*e
                    skipped += 1
                    if not S:
                        continue
                    a, b = Q[j]
                    X, Y = max(P[i][0] for i in S), max(P[i][1] for i in S)
                    z = min(a*P[i][1]+b*P[i][0] for i in S)
                    forced = {i for i, (x, y) in enumerate(P) if x<=X and y<=Y and a*y+b*x>=z}
                    assert forced <= T[j] & (T[lo[j]] | T[hi[j]]) and len(forced) <= 2*d
                    positive += 1
    assert positive
    return skipped, positive


def construct(J, r=10):
    ell = r//2+1
    M = 4*ell*2**ell
    G = M//ell-1
    sizes = [2*ell-1]+[ell]*(G-2)+[ell+1]
    assert sum(sizes) == M
    marked = {M-(M >> i) for i in range(1, ell+1)}
    xs = 40000*(G+1)*(r+1)
    B, big, ys = 100*(G+1), 200*xs, 100*r*xs
    D = 100*J*xs
    U = 100*(D+1)*(big+1)*(ys+1)
    K = 10*(2*xs*U*(D+J)+1)*(big*ys+1)
    anchor = lambda g: xs+(g+1)*xs//(4*(G+1))
    guardx = [3*xs//4+i for i in range(1, r-ell+1)]
    X, Y, region, walls, guards = [], [], [], [], []
    for g, size in enumerate(sizes):
        walls.append(anchor(g)+4*r+10)
        start = len(X)+1
        assert not (marked & set(range(start+1, start+size)))
        X.extend(anchor(g)+k for k in range(1, size+1))
        Y.extend((1 if k in marked else 3)*ys for k in range(start, start+size))
        region.extend([g]*size)
        guards.extend((anchor(g)+k, 3*ys, g) for k in range(size+1, size+r-ell+1))
    order = sorted(marked)+sorted(set(range(1, M+1))-marked)
    time = {i: t+1 for t, i in enumerate(order)}
    # 一份内核验区域斜边的两个极值、前一块的最高数据和本块的最低填充。
    # 各块内按横坐标单调，故边界检查覆盖该块的所有柱与常驻点。
    for g, w in enumerate(walls):
        xx = [x for x, h in zip(X, region) if h==g] + [x for x, y, h in guards if h==g]
        assert hit((min(xx), ys), (w, B*ys))
        assert not slant((max(xx), r-1), (w, B*ys))
        prev = guardx[-1] if g==0 else walls[g-1]
        assert not slant((prev, 3*ys), (w, B*ys))
        assert g+1==G or w<anchor(g+1)
    assert all(hit((x, 3*ys//2), (2*xs, 2*ys)) for x in guardx)
    assert all(hit((x, y), (2*xs, 2*ys)) == (i+1 in marked) for i,(x,y) in enumerate(zip(X,Y)))
    assert all(not hit((x, r-1), (2*xs, 2*ys)) for x in X)
    assert all(not hit((x, y), (2*xs, 2*ys)) for x,y,g in guards)
    Q, H, pts, removed, E, tags = [], [], [], [], [], []
    all_x = sorted(X+guardx+[x for x,y,g in guards])
    prev = dict(zip(all_x[1:], all_x))
    for j in range(J):
        K_j, D_j = K**(J-1-j), D+j
        target = lambda w, b: (w*U*D_j, b*ys*K_j)
        local_ids = [[] for _ in range(G)]
        qpts = set()
        for i,(x,y,g) in enumerate(zip(X,Y,region), 1):
            h = ((x*U+1)*D_j, big*ys*K_j)
            assert hit((x*U*D_j, K_j), h)
            assert not slant((prev[x]*U*D_j, 3*ys*K_j), h)
            assert h[0] < (x+1)*U*D_j
            if j+1<J:
                assert h[0] < x*U*(D_j+1)
            p = len(pts)
            pts.append((x*U*D_j, y*K_j))
            H.append(h)
            local_ids[g].append(p)
            if i in marked:
                qpts.add(p)
        Q.append(target(2*xs,2))
        removed.append(ell+1)
        E.append(qpts)
        tags.append((j,-1))
        for g, ids in enumerate(local_ids):
            Q.append(target(walls[g],B))
            removed.append(1+max(time[1+p%M] for p in ids))
            E.append(set(ids))
            tags.append((j,g))
    # 横坐标为整数，只要过墙留下一单位间距，纵向倍率即足以分离所有份。
    assert K > max(h[0] for h in H)*(3*ys+1)
    assert K > big*ys and (J-1)*2*xs < D//10
    return pts, H, Q, E, removed, tags, [time[i%M+1] for i in range(len(pts))], ell


def actual_history(J, r=10):
    points,H,Q,E,removed,tags,deleted,ell = construct(J, r)
    measured = []
    def audit(trees, slots, transfers, outsiders, b0):
        origins = {j for j, (_,g) in enumerate(tags) if g==-1}
        assert outsiders == origins
        nodes, root = trees[0]
        child = nodes[root][2][1]
        pairs = set()
        bottom = set()
        for j in outsiders:
            row = transfers[j]
            assert len(row)==ell and set(row.values())=={1}
            leaders = {v:k for (axis,v,k) in row if axis==0}
            assert len(leaders)==ell and all(tags[k][0]==tags[j][0] and tags[k][1]>=0 for k in leaders.values())
            path = []
            v = root
            while v is not None:
                path.append(v)
                v = nodes[v][2][1]
            bottom.add(max(leaders, key=path.index))
            pairs.add((leaders[root], leaders[child]))
        assert len(pairs)==J and len({a for a,b in pairs})==len({b for a,b in pairs})==J
        assert len(bottom)==1
        # 同一全路径组的每个点至少被一条目标真正转交。
        B = set().union(*(E[j] for j in outsiders))
        local = [{i for i in B if top_ok(points[i][1],Q[j][1],False) and slant(points[i],Q[j])} for j in outsiders]
        variable = set.union(*local)-set.intersection(*local)
        assert set.union(*local)==B and len(variable)==(ell*J if J>1 else 0)
        measured.append(len(variable))
    result = replay(points,H,range(len(points)),deleted,Q,removed,E,r,F(1,2),F(1,4),audit=audit)
    assert result[2] == len(Q)-J
    return len(points), len(Q), J**2, J, measured[0]


if __name__ == "__main__":
    print(f"四类合并截断核对 {check_windows()} 次。", flush=True)
    n, strict = check_trimming()
    print(f"删点量三种算法相符 {n} 次，其中 {strict} 次需要部分删点。", flush=True)
    skipped, positive = check_greedy()
    print(f"双向都略过 {skipped} 次，其中 {positive} 次保留非空共同见证。", flush=True)
    for r, J in ((10, 1), (10, 2), (10, 4), (12, 2)):
        N, labels, cart, actual, psi = actual_history(J, r)
        print(f"壳层尺度 {r}，{J} 份完整转交复算，指定点 {N}，目标 {labels}，两层候选配对 {cart}，实际 {actual}，全路径组变化点 {psi}。", flush=True)

