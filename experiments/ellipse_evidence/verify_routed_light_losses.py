"""用整数和有理数核验 36j 的截断、来源与按时间选择代表。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import product
from random import Random


def top_ok(y, b, closed):
    return 4*y <= b if closed else y < b


def gates(p, q, closed):
    x, y = p
    a, b = q
    return x < a and top_ok(y, b, closed)


def slant(p, q):
    x, y = p
    a, b = q
    return b*x + a*y > a*b


def hit(p, q, closed=False):
    return gates(p, q, closed) and slant(p, q)


def kind(h, q):
    return 0 if h[0] <= q[0] else 1 if h[1] <= q[1] else 2


def key(label, axis):
    a, b = label
    return (a, b)[axis] if axis < 2 else F(b, a)


def routed(p, h, q, axis, t, closed):
    a, b = q
    A, B = h
    if axis == 0:
        return A <= t <= a and top_ok(p[1], b, closed) and slant(p, q)
    if axis == 1:
        return B <= t <= b and p[0] < a and slant(p, q)
    # 将 max(a,b/t) <= min(A,B/t) 展开，不做浮点除法。
    return (a <= A and b <= B and a*t <= B and b <= A*t
            and gates(p, q, closed))


def check_proxies():
    checks = 0
    kinds = Counter()
    labels = list(product(range(2, 7), (3, 5, 8, 12)))
    for closed in (False, True):
        for h, q in product(labels, repeat=2):
            for p in product(range(1, 7), repeat=2):
                if not hit(p, h, closed):
                    continue
                for axis in range(3):
                    a, b = sorted((key(h, axis), key(q, axis)))
                    for t in {a, b, (a+b)*F(1, 2), a*F(1, 2), b+1}:
                        ok = routed(p, h, q, axis, t, closed)
                        assert not ok or hit(p, q, closed)
                        if axis == kind(h, q) and a <= t <= b and hit(p, q, closed):
                            assert ok
                            kinds[axis] += 1
                        checks += 1
    assert min(kinds.values()) > 0 and len(kinds) == 3
    for i, j, X, Y in product(range(6), repeat=4):
        assert (4**i*4**Y + 4**j*4**X <= 2*4**(X+Y)) == (i <= X and j <= Y)
    return checks


def check_common_anchor():
    checks = 0
    ground = list(product(range(1,8), repeat=2))
    for closed in (False, True):
        regions = Counter()
        for q in product(range(2,9), (4,7,8,12,16,24)):
            for z in ground:
                if not hit(z,q,closed):
                    continue
                for p in ground:
                    if p[0] <= z[0]:
                        d, test = 0, top_ok(p[1],q[1],closed) and slant(p,q)
                    elif p[1] <= z[1]:
                        d, test = 1, p[0] < q[0] and slant(p,q)
                    else:
                        d, test = 2, gates(p,q,closed)
                    assert test == hit(p,q,closed)
                    regions[d] += 1
                    checks += 1
        assert len(regions) == 3 and min(regions.values()) > 0
    return checks


def make_tree(H, weight, axis, stop):
    nodes = []

    def build(owners):
        if not owners or sum(weight[h] for h in owners) <= stop:
            return None
        owners = sorted(owners, key=lambda h: key(H[h], axis))
        total = sum(weight[h] for h in owners)
        run = 0
        for h in owners:
            run += weight[h]
            if 2*run >= total:
                t = key(H[h], axis)
                break
        left = [h for h in owners if key(H[h], axis) < t]
        right = [h for h in owners if key(H[h], axis) > t]
        assert all(2*sum(weight[h] for h in side) <= total for side in (left, right))
        i = len(nodes)
        nodes.append(None)
        children = build(left), build(right)
        nodes[i] = t, frozenset(owners), children
        return i

    root = build(list(weight))
    return nodes, root


def replay(points, H, owner, deleted, Q, removed, E, r, c, zeta, closed=False, audit=None):
    used = set().union(*E)
    lam = [{i for i in used if deleted[i] < removed[j] and hit(points[i], q, closed)}
           for j, q in enumerate(Q)]
    assert all(c*r <= len(E[j]) and E[j] <= lam[j] for j in range(len(Q)))
    assert all(hit(points[i], H[owner[i]], closed) for i in used)
    assert all(sum(hit(points[i],q,closed) for i in used)<2*r for q in Q)
    weight = Counter()
    for row in E:
        weight |= Counter(owner[i] for i in row)
    # 用整数比较实现上取整的二进对数。
    ratio = max(F(1), F(6*sum(weight.values()),1)/(zeta*c*r))
    L = 1
    while 2**(L-1) < ratio:
        L += 1
    stop = zeta*c*r/6
    e = stop/L
    trees = [make_tree(H, weight, d, stop) for d in range(3)]
    assigned = defaultdict(lambda: defaultdict(set))
    dropped = [set() for _ in Q]
    for j, q in enumerate(Q):
        for i in E[j]:
            h = owner[i]
            d = kind(H[h], q)
            nodes, v = trees[d]
            source, target = key(H[h],d), key(q,d)
            steps = 0
            while v is not None:
                steps += 1
                t, owners, children = nodes[v]
                assert h in owners and steps <= L
                if min(source,target) <= t <= max(source,target):
                    assigned[d,v][j].add(i)
                    break
                v = children[int(target>t)]
            else:
                dropped[j].add(i)
        assert len(dropped[j]) <= 3*stop
    covered = [set() for _ in Q]
    leaders = [set() for _ in Q]
    pair_charges = [0 for _ in Q]
    mixed_charges = [[0 for _ in Q] for _ in range(2)]
    def pairs(n):
        return n*(n-1)//2
    reps, reused, approximate, tiny, cost = set(), 0, 0, 0, 0
    if audit is not None:
        node_slots, transfers = {}, [dict() for _ in Q]
    for (d,v), memberships in assigned.items():
        t, owners, _ = trees[d][0][v]
        U = [i for i in used if owner[i] in owners]
        cost += len(U)
        keep = []
        for j in sorted(memberships, key=lambda j:(removed[j],j), reverse=True):
            inp = memberships[j]
            if len(inp) <= e:
                tiny += len(inp)
                continue
            G = {i for i in U if routed(points[i],H[owner[i]],Q[j],d,t,closed)}
            assert inp <= G
            assert all(hit(points[i],Q[j],closed) for i in G)
            assert len(G) < 2*r
            for leader, old in keep:
                if len(G ^ old) <= e:
                    reused += int(leader != j)
                    approximate += len(inp-old)
                    break
            else:
                leader, old = j, G
                keep.append((j,G))
                reps.add(j)
            assert (removed[j],j) <= (removed[leader],leader)
            shared = inp & old
            assert shared <= lam[leader] and len(inp-shared) <= e
            assert not (covered[j] & shared)
            if audit is not None and shared:
                transfers[j][d,v,leader] = len(shared)
            leaders[j].add(leader)
            covered[j].update(shared)
            pair_charges[j] += pairs(len(shared))
            for k, key_by in enumerate((owner, deleted)):
                counts = Counter(key_by[i] for i in shared)
                mixed_charges[k][j] += pairs(len(shared))-sum(pairs(x) for x in counts.values())
        if audit is not None:
            node_slots[d,v] = {j:i for i,(j,_) in enumerate(keep)}
    assert cost <= 3*len(used)*L
    for j in range(len(Q)):
        assert len(leaders[j]) <= 3*L and leaders[j] <= reps
        assert len(E[j]-covered[j]) <= zeta*c*r
    outsiders = set(range(len(Q))) - reps
    b0 = (1-zeta)*c*r
    assigned_to = defaultdict(list)
    for j in outsiders:
        later = [t for t in reps if (removed[t],t) >= (removed[j],j)]
        chosen = max(leaders[j], key=lambda t: (len(E[j] & lam[t]),t))
        assert 3*L*len(E[j] & lam[chosen]) >= b0
        assigned_to[chosen].append(j)
        joint = [E[j] & lam[t] for t in later]
        assert pair_charges[j] <= sum(pairs(len(s)) for s in joint)
        if b0 >= 6*L:
            assert 12*L*pair_charges[j] >= b0*b0
        for k, key_by in enumerate((owner, deleted)):
            largest = max(Counter(key_by[i] for i in E[j]).values())
            bound = sum(pairs(len(s))-sum(pairs(x) for x in Counter(key_by[i] for i in s).values())
                        for s in joint)
            assert mixed_charges[k][j] <= bound
            if b0 >= 6*L*largest:
                assert 12*L*mixed_charges[k][j] >= b0*b0
    # 分别从点和标签两侧计数，核对同一代表内的关联数及跨代表的并集大小。
    reuse = Counter()
    union_sum = 0
    for t, group in assigned_to.items():
        point_degrees = Counter(i for j in group for i in E[j])
        incidence = sum(point_degrees[i] for i in lam[t])
        assert incidence == sum(len(E[j] & lam[t]) for j in group)
        assert 3*L*incidence >= b0*len(group)
        reuse.update(point_degrees.keys())
        union_sum += len(point_degrees)
    assert union_sum == sum(reuse.values())
    if audit is not None:
        audit(trees,node_slots,transfers,outsiders,b0)
    return len(used), len(Q), len(reps), reused, approximate, tiny, sum(map(len,dropped)), L


def geometry_history(audit=None, zeta=F(1,2)):
    rng = Random(3611)
    points = list(product(range(1,76), repeat=2))
    H = list(product((24,34,44,54,68,85), (26,39,49,60,73,88)))
    owner, deleted = {}, {}
    for i,p in enumerate(points):
        allowed = [h for h, label in enumerate(H) if hit(p,label)]
        if allowed:
            h = rng.choice(allowed)
            owner[i] = h
            deleted[i] = 1 + h % 7
    Q = [(a+F(21317,100000),b) for a,b in product((43,46,54,63,69), (43,53,59,65,72))]
    # 相近真实参数用于检查不同标签实际复用同一节点代表。
    base = len(Q)
    Q += [(a+F(1,10000000),b) for a,b in Q]
    removed = [5+(j%base)%4+j//base for j in range(len(Q))]
    E = [{i for i in owner if deleted[i]<removed[j] and hit(points[i],q)
          and (i+2*(j%base))%7 != 0} for j,q in enumerate(Q)]
    for j in (4,4+base):
        rare = sorted(i for i in E[j] if kind(H[owner[i]],Q[j])==1)
        E[j].difference_update(rare[1:])
    r = 1900
    c = F(min(map(len,E)),r)
    result = replay(points,H,owner,deleted,Q,removed,E,r,c,zeta,audit=audit)
    assert result[2]<len(Q) and result[3]>0 and result[5]>0, ("未遍历到预期分支", result)
    return result


def original_example(r=128):
    # 36i 的同一份精确坐标；未进入指定损失表的点仍用于验证几何。
    e = (r+15)//16
    xscale, yscale = 100*(r+1)*20*(e+1), 2*r
    cols = [xscale+i*xscale//(2*(r+1)) for i in range(1,r-e+1)]
    ground = ([(3*xscale//4+j*xscale//(20*(e+1)),3*yscale//2) for j in range(1,e+1)]
              + [(x,y) for x in cols for y in (yscale,*[3*yscale+2*j for j in range(1,r)])])
    Q = [(2*xscale,2*yscale)]
    H = [(x+xscale//(100*(r+1)),20*(r+1)*yscale) for x in cols]
    rounds = r//2+1
    loss = {e+j*r for j in range(rounds)}
    owner = {i:(i-e)//r for i in range(e,len(ground))}
    for j,h in enumerate(H):
        assert {i for i,p in enumerate(ground) if hit(p,h)} == set(range(e+j*r,e+(j+1)*r))
    assert {i for i,p in enumerate(ground) if hit(p,Q[0])} == set(range(e))|set(range(e,len(ground),r))
    assert all(routed(ground[i],H[owner[i]],Q[0],0,2*xscale,False) for i in loss)
    result = replay(ground,H,owner,{i:h+1 for i,h in owner.items()},Q,[rounds+1],
                    [loss],r,F(1,2),F(1,2))
    # 加一条迹相同而参数不同的目标，仅用于强制触发不同源、不同轮的点对不等式。
    # 这两条目标彼此不满足小交假设，所以不将此表用作打包构造。
    twin = (Q[0][0]+1,Q[0][1])
    assert {i for i,p in enumerate(ground) if hit(p,twin)} == set(range(e))|set(range(e,len(ground),r))
    probe = replay(ground,H,owner,{i:h+1 for i,h in owner.items()},Q+[twin],
                   [rounds+1,rounds+1],[loss,loss],r,F(1,2),F(1,2))
    assert probe[2] == 1 and r//4 >= 6*probe[-1] and len({owner[i] for i in loss}) == len(loss)
    return len(loss), result[-1]


def check_chronology():
    pts = [(3,3),(4,3)]
    early, late = (5,5), (6,5)
    assert all(hit(p,q) for q in (early,late) for p in pts)
    died, removed = [1,3], [2,4]
    losses = [{i for i,p in enumerate(pts) if died[i]<t and hit(p,q)}
              for q,t in zip((early,late),removed)]
    assert losses==[{0},{0,1}] and 1 not in losses[0] and losses[0] <= losses[1]


def check_nonzero_error():
    # 用同一套真实坐标分别触发非零近似误差、带并列的源截断和轻叶略过。
    common = [(7000+i,5000) for i in range(261)]
    pts = common+[(7200,9999),(7200,5001),(7300,5003)]
    H = [(9000,12000),(9500,11000),(9000,12500)]
    Q = [(10000,10000),(10000,9990)]
    owner = [0]*262+[1,2]
    when = [1,0,3]
    deleted = [when[h] for h in owner]
    removed = [2,4]
    E = [{i for i,p in enumerate(pts) if hit(p,q) and deleted[i]<t} for q,t in zip(Q,removed)]
    result = replay(pts,H,owner,deleted,Q,removed,E,300,F(4,5),F(1,2))
    assert (result[2],result[4],result[6]) == (1,1,2), result
    return result[4],result[6]


if __name__ == "__main__":
    count = check_proxies()
    anchors = check_common_anchor()
    result = geometry_history()
    check_chronology()
    missed, light = check_nonzero_error()
    loss, depth = original_example()
    print(f"三种截断的开闭几何与端点核验 {count} 次。")
    print(f"固定公共点后三种区域的几何等价核验 {anchors} 次。")
    print(f"有限几何历史含 {result[0]} 个指定点、{result[1]} 条标签，代表并集 {result[2]} 条。")
    print(f"局部复用 {result[3]} 次，局部近似未保留 {result[4]} 点次，小组略过 {result[5]} 点次，终止叶略过 {result[6]} 点次。")
    print(f"36i 单份实例的 {loss} 个实际损失点均可用同一道墙截断；加权路径上界为 {depth}。")
    print(f"边界实例确实发生 {missed} 点次非零近似损失和 {light} 点次轻叶略过。")
