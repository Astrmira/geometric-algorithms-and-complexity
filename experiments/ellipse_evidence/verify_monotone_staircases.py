"""用整数与有理数核验 36i 的阶梯、障碍链与有限半平面迹。"""

from fractions import Fraction as F
from itertools import combinations, permutations, product
from random import Random


def paths(n):
    for steps in combinations(range(2*n), n):
        right = set(steps)
        x = y = 0
        line = [(x, y)]
        for i in range(2*n):
            x += i in right
            y += i not in right
            line.append((x, y))
        yield line


def in_box(p, box):
    x, y = p
    l, u, b, t = box
    return l <= x <= u and b <= y <= t


def precedes(i, j):
    return i[1] < j[0] and i[2] > j[3]


def layers(boxes):
    height, previous = {}, {}
    for i in sorted(range(len(boxes)), key=lambda i: boxes[i][0]):
        before = [j for j in height if precedes(boxes[j], boxes[i])]
        previous[i] = max(before, key=height.get, default=None)
        height[i] = 1 if not before else 1+height[previous[i]]
    i = max(height, key=height.get)
    chain = []
    while i is not None:
        chain.append(i)
        i = previous[i]
    return height, chain[::-1]


def path_for(boxes, n):
    x = y = 0
    result = [(0, 0)]
    for x0 in range(n+1):
        end = max([y] + [b for _, u, b, _ in boxes if u <= x0])
        while x < x0:
            x += 1
            result.append((x, y))
        while y < end:
            y += 1
            result.append((x, y))
    while y < n:
        y += 1
        result.append((x, y))
    return result


def check_boxes():
    n = 3
    lines = list(paths(n))
    boxes = [(l,u,b,t) for l in range(1,n+1) for u in range(l,n+1)
             for b in range(1,n+1) for t in range(b,n+1)]
    masks = {b: sum(1 << i for i, line in enumerate(lines) if any(in_box(p,b) for p in line))
             for b in boxes}
    tested = 0
    for triple in combinations(boxes, 3):
        a, b, c = [masks[i] for i in triple]
        best = 1 if a & b & c else 2 if (a & b) or (a & c) or (b & c) else 3
        ranks, chain = layers(triple)
        assert len(chain) == best == max(ranks.values())
        for level in set(ranks.values()):
            group = [triple[i] for i in ranks if ranks[i] == level]
            line = path_for(group, n)
            assert all(any(in_box(p, box) for p in line) for box in group)
        tested += 1
    return tested


def check_exits():
    lines = list(paths(3))
    count = 0
    for x, y in product(range(1,4), repeat=2):
        ground = list(product(range(1,x+1), range(1,y+1)))
        for t in range(1,len(ground)+1):
            for witnesses in combinations(ground,t):
                xs, ys = [sorted(p[a] for p in witnesses) for a in (0,1)]
                for line in lines:
                    allowed = [g for g in line if g[0] <= x and g[1] <= y]
                    u, v = allowed[-1]
                    actual = sum(i <= u and j <= v for i,j in witnesses)
                    for k in range(1,t+1):
                        box = xs[k-1], x, ys[k-1], y
                        assert (actual >= k) == any(in_box(g, box) for g in line)
                        count += 1
    return count


def general_lines(rng, n):
    lines, crosses = [], set()
    for x in range(1,n+1):
        while True:
            y = rng.randrange(1, 10000)
            new = {F(h-y, x-a) for a,h in lines}
            if len(new) == len(lines) and new.isdisjoint(crosses):
                break
        lines.append((x,y))
        crosses.update(new)
    return lines


def check_shallow(lines, order, k):
    actual, generated = {frozenset()}, {frozenset()}
    above_sets = {}
    envelope = set()
    for t in range(1,len(order)+1):
        live = order[:t]
        initial = sorted(live, key=lambda a: lines[a][0])
        for j in range(1,min(k,t)+1):
            generated.add(frozenset(initial[:j]))
        events = sorted((F(lines[v][1]-lines[u][1], lines[u][0]-lines[v][0]), u, v)
                        for u,v in combinations(live,2))
        cuts = [s for s,_,_ in events]
        samples = ([cuts[0]-1, *[(a+b)/2 for a,b in zip(cuts,cuts[1:])], cuts[-1]+1]
                   if cuts else [F(0)])
        for s in samples:
            sequence = sorted(live, key=lambda a: s*lines[a][0]+lines[a][1], reverse=True)
            for j in range(1,min(k,t)+1):
                actual.add(frozenset(sequence[:j]))
        for s,u,v in events:
            bound = s*lines[u][0]+lines[u][1]
            above = frozenset(a for a in live if s*lines[a][0]+lines[a][1] > bound)
            key = tuple(sorted((u,v)))
            if not above:
                envelope.add(key)
            if len(above) < k:
                above_sets.setdefault(key,set()).add(above)
                generated.update((above | {u}, above | {v}))
    assert actual == generated and len(envelope) <= 2*len(order)
    assert all(len(options) <= k for options in above_sets.values())
    assert len(above_sets) <= 8*len(order)*(k+1)
    return len(actual)


def check_geometry():
    rng = Random(3609)
    n = 72
    points = [(i+1,rng.randrange(1,21)) for i in range(n)]
    ys = sorted(range(n), key=lambda i:(points[i][1],i))
    yr = {p:j+1 for j,p in enumerate(ys)}
    count = tested_pairs = 0
    for closed in (False, True):
        data = []
        for a in range(9,n+3,3):
            for h in range(3,22,2):
                d = 4*h if closed else h
                valid = lambda y: y <= h if closed else y < h
                trace = {i for i,(x,y) in enumerate(points)
                         if x<a and valid(y) and a*y+d*x>a*d}
                if len(trace) < 4:
                    continue
                X = sum(x<a for x,y in points)
                Y = sum(valid(y) for x,y in points)
                k = max(1,len(trace)//4)
                box = sorted(i+1 for i in trace)[k-1], X, sorted(yr[i] for i in trace)[k-1], Y
                data.append((box,trace,k,F(d,a),d))
        _, chain = layers([q[0] for q in data])
        assert len(chain) >= 2
        groups = []
        for j,i in enumerate(chain):
            box, trace, k, _, _ = data[i]
            prev = data[chain[j-1]][0][1] if j else 0
            after = data[chain[j+1]][0][3] if j+1 < len(chain) else 0
            S = {p for p in trace if p+1 > prev and yr[p] > after}
            assert len(trace)-len(S) <= 2*(k-1)
            groups.append(S)
        for i,q in enumerate(data):
            if i in chain:
                continue
            (_,X,_,Y),trace,_,s,d = q
            full = [j for j,S in enumerate(groups) if all(p+1<=X and yr[p]<=Y for p in S)]
            assert not full or full == list(range(full[0],full[-1]+1))
            part = [S for S in groups if S & trace and S not in [groups[j] for j in full]]
            assert len(part)<=2
            true_on_full = {p for j in full for p in groups[j] if s*points[p][0]+points[p][1]>d}
            assert true_on_full == trace.intersection(set().union(*(groups[j] for j in full)))
            overlap = max(len(trace & data[j][1]) for j in chain)
            assert len(trace.intersection(set().union(*groups))-true_on_full)<=2*overlap
            count += 1
        for q,h in combinations(data,2):
            (bx,A,by,H),T,_,s,d = q
            (cx,B,cy,J),U,_,v,e = h
            gate = {p for p in range(n) if p+1<=min(A,B) and yr[p]<=min(H,J)}
            first, second = (T-U)&gate, (U-T)&gate
            if s == v:
                assert not (first and second)
            else:
                cross = F(d-e)/(s-v)
                height = d-s*cross
                for group, sign in ((first,1),(second,-1)):
                    for p in group:
                        x,y = points[p]
                        assert sign*(s-v)*(x-cross)>0 and sign*(s-v)*(height-y)>0
            tested_pairs += 1
    return count, tested_pairs


def check_falling_example():
    for n in (2,5,12,32):
        base = [(i,2*n*n-i*i) for i in range(1,n+1)]
        other = [(3*n+j,3*n*n+n-j) for j in range(1,n+1)]
        all_traces = set()
        for center in other:
            eligible = [p for p in base+other if p[0]<=center[0] and p[1]<=center[1]]
            for i in range(1,n+1):
                tr = frozenset(p for p in eligible if 2*(p[1]+2*i*p[0])>2*(2*n*n+i*i)-1)
                assert tr == {center,base[i-1]}
                all_traces.add(tr)
        assert len(all_traces)==n*n


def check_light_losses(r=128, copies=4):
    """在真实开三角形中核查一轮一真点的损失及最长链的选法。"""
    e = (r+15)//16
    u = r-e
    sx, sy = 100*(r+1)*20*(e+1), 2*r
    wall_step = sx//(100*(r+1))
    bottom = [(3*sx//4+j*sx//(20*(e+1)), 3*sy//2) for j in range(1,e+1)]
    cols = [sx+i*sx//(2*(r+1)) for i in range(1,u+1)]
    ground = bottom + [(x, y) for x in cols for y in [sy, *[3*sy+2*j for j in range(1,r)]]]
    high = 20*(r+1)*sy

    def trace(a,b):
        return {i for i,(x,y) in enumerate(ground) if x<a and y<b and b*x+a*y>a*b}

    victim = trace(2*sx,2*sy)
    assert victim == set(range(e)) | set(range(e,len(ground),r))
    helpers = []
    for j,x in enumerate(cols):
        h = trace(x+wall_step,high)
        assert h == set(range(e+j*r,e+(j+1)*r)) and len(h & victim)==1
        helpers.append(h)
    assert max(y for x,y in ground) < high
    assert max(x for x,y in ground)<2*sx
    assert max(x for x,y in bottom)<min(cols)
    # 相邻两份的整段门限分离保证跨份全可比，份内只需检查剩余秩。
    scale = 100*(r+1)
    assert 2*sx < scale*min(x for x,y in ground)
    assert high < scale*min(y for x,y in ground)
    for j in range(r//2+1):
        lx = sorted(ground[i][0] for i in victim)[e-1]
        assert lx < cols[j]+wall_step
        if j in (0, r//4, r//2):
            ly = sorted(ground[i][1] for i in victim)[e-1]
            # 各辅助标签的见证在一列内，门值在数据坐标的严格间隙中。
            boxes = [(lx,2*sx,ly,2*sy)]+[(x,x+wall_step,3*sy+2*(e-1),high) for x in cols[j:]]
            replicated = [(l*scale**g,a*scale**g,b*scale**(copies-1-g),t*scale**(copies-1-g))
                          for g in range(copies) for l,a,b,t in boxes]
            _, longest = layers(replicated)
            assert len(longest) == copies
            chosen = replicated[1::len(boxes)]
            assert all(precedes(i,h) for i,h in zip(chosen,chosen[1:]))
        # 每份任选一个辅助标签即组成全长链；每份删掉整列。
        assert len(victim & helpers[j]) == 1
        victim -= helpers[j]
    assert len(victim) == r-r//2-1 and len(victim)<r/2
    return copies, r//2+1, len(victim)


if __name__ == "__main__":
    boxes = check_boxes()
    exits = check_exits()
    rng = Random(3610)
    lines = general_lines(rng,5)
    orders = list(permutations(range(5)))
    for order in orders:
        check_shallow(lines, order, 3)
    local, pairs = check_geometry()
    check_falling_example()
    copies, rounds, left = check_light_losses()
    print(f"阶梯最优覆盖核对 {boxes} 组三矩形，出口量词核对 {exits} 次。")
    print(f"逐点插入半平面核对 {len(orders)} 种次序，链外局部迹核对 {local} 次。")
    print(f"斜边独占点核对 {pairs} 对目标，反向阶梯构造核对到 32 个常驻点。")
    print(f"轻损失构造核对相邻份的分离条件；{copies} 份复制时经 {rounds} 轮，每份目标余 {left} 点。")
