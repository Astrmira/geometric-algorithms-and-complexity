"""精确核对笔记 36b 中的几何谓词、桶计数和高度见证。"""

from bisect import bisect_right
from collections import Counter
from fractions import Fraction as F
from itertools import combinations


def row(value):
    power = value.numerator.bit_length() - value.denominator.bit_length()
    return power - (value < F(2) ** power)


def slope(horn):
    a, cap = horn
    return 4 * cap / a


def inside(p, horn):
    x, y = p
    a, cap = horn
    return x < a and 0 < y <= cap and slope(horn) * (a-x) < y


def trace(points, horn):
    return {p for p in points if inside(p, horn)}


def check_geometry():
    xs = [F(7, 8) + F(i, 32) for i in range(36)]
    grid = {(x, F(2)**j * t) for x in xs for j in range(-6, 2)
            for t in (F(1), F(3, 2))}
    horns = [(F(1) + F(i, 16), F(2)**j * t)
             for i in (0, 3, 7, 8, 12, 15)
             for j in (-4, -2, 0, 1) for t in (F(1), F(3, 2))]
    for horn in horns:
        a, h = horn
        for x in xs:
            y = slope(horn) * (a-x)
            if y > 0:
                grid.add((x, y))
        grid.add((a, h))
    xs = sorted({x for x, _ in grid})
    diameter = xs[-1] - xs[0]
    traces = [trace(grid, horn) for horn in horns]
    retained = top_edges = erased = 0
    # 窄列簇单独测试尺度上端，宽底集本身不会产生这种矩形。
    narrow = {p for p in grid if F(23, 16) <= p[0] <= F(25, 16)}
    narrow_xs = sorted({x for x, _ in narrow})
    full_xs = xs
    for xs, family_traces in ((full_xs, traces), (narrow_xs, [trace(narrow, h) for h in horns])):
        diameter = xs[-1]-xs[0]
        for horn, S in zip(horns, family_traces):
            a, h = horn
            if not S or a > xs[-1]:
                continue
            s = slope(horn)
            right = max(x for x, _ in S)
            xmin = min(x for x, _ in S)
            high = {(x, y) for x, y in S if y < h and y > s*diameter}
            if high:
                margin = min(y/s - (a-xmin) for x, y in high)
                u = xmin - margin/2
                assert all(u < x < a and s*(a-u) < y < h for x, y in high)
                erased += len(high)
            for p in S-high:
                x, y = p
                if x == right:
                    continue
                if y == h:
                    assert row(y) == row(h)
                    top_edges += 1
                    continue
                gap = xs[bisect_right(xs, x)]-x
                assert gap <= a-x < y/s <= diameter
                assert y/(4*diameter) <= h < y/(2*gap)
                lower = row(y/(4*diameter))
                upper = row(y/(2*gap))
                assert lower <= row(h) <= upper
                assert upper-lower+1 <= 3 + row(diameter/gap)+1
                retained += 1
    sides = [0, 0]
    equality = 0
    compared = 0
    for i, big in enumerate(horns):
        a, cap = big
        for j, small in enumerate(horns):
            if small[1] > cap/4:
                continue
            common = traces[i] & traces[j]
            if not common:
                continue
            rho = slope(small)/slope(big)
            for p in sorted(common)[::max(1, len(common)//5)]:
                for v in traces[i]:
                    if not p[1]/(1-rho) <= v[1] <= small[1]:
                        continue
                    compared += 1
                    equality += v[1] == small[1]
                    if v[0] <= p[0]:
                        assert v in common
                        sides[0] += 1
                    else:
                        assert p[0] < v[0] < a and slope(big)*(a-p[0]) < v[1] < cap
                        sides[1] += 1
    assert min(sides) and retained and top_edges and erased and equality
    return retained, top_edges, erased, compared, equality, sides


def check_safe_subgraphs():
    """直接比较两种三维象限与原几何谓词，并检查未选边的尺度不等式。"""
    atom_count = 0
    safe_counts = [0, 0]
    near_counts = [0, 0]
    equal_counts = [0, 0]
    for base in ([F(1)+F(i, 64) for i in range(14)],
                 [F(1)+F(2)**i/2**16 for i in range(14)],
                 [F(3, 2)-F(2)**(-i-3) for i in range(14)]):
        xs = sorted(set(base))
        left, right = xs[0], xs[-1]
        cap_list = [F(2)**j for j in (-18,-5,0,5,12)]
        walls = sorted(set(xs) | {(x+y)/2 for x,y in zip(xs,xs[1:])})
        c_left = max((x-left)/(x-previous) for previous,x in zip(xs,xs[1:]))
        c_right = max((right-x)/(nxt-x) for x,nxt in zip(xs,xs[1:]))
        if xs[1]-xs[0] > xs[2]-xs[1]:
            assert c_right <= 2
        elif xs[1]-xs[0] < xs[2]-xs[1]:
            assert c_left <= 2
        for a in walls:
            if a <= left:
                continue
            for cap in cap_list:
                horn = (a,cap)
                s = slope(horn)
                grid = set()
                for x in xs:
                    for h in (cap, s*(a-x), s*(right-x), s*(a-left), cap/256):
                        if h>0:
                            grid.update((x, h*t) for t in (F(1),F(33,32),F(31,32)))
                S = trace(grid, horn)
                if not S:
                    continue
                last = max(x for x,y in S)
                for x,y in grid:
                    if x == right:
                        continue
                    z_p = (x,y,-y/(right-x))
                    z_t = (a,cap,-s)
                    large_p = z_p[0]<z_t[0] and z_p[1]<=z_t[1] and z_p[2]<z_t[2]
                    large_t = x<a and y<=cap and -y < -s*(a-left)
                    assert large_p == (x<a and y<=cap and y > s*(right-x))
                    assert (not (large_p or large_t)) or (x,y) in S
                    atom_count += 1
                    safe_counts[0] += large_p
                    safe_counts[1] += large_t
                    if (x,y) not in S or x==last:
                        continue
                    i = xs.index(x)
                    if not large_p:
                        gap = xs[i+1]-x
                        assert gap <= a-x < y/s <= right-x
                        assert y/(4*(right-x)) <= cap < y/(2*gap)
                        near_counts[0] += 1
                        equal_counts[0] += y==s*(right-x)
                    if not large_t:
                        assert s*(a-left)/c_left < y <= s*(a-left)
                        near_counts[1] += 1
                        equal_counts[1] += y==s*(a-left)
    assert all(safe_counts) and all(near_counts) and all(equal_counts)
    return atom_count, safe_counts, near_counts, equal_counts


def check_full_kernel():
    """在完整三角形上核对两个端部的换轴、中央分段、开边和单轴行数。"""
    cases = 0
    part = [0, 0, 0]
    middle = [0, 0, 0]
    boundaries = [0, 0, 0, 0]
    for j in (-5, 0, 4):
        for k in (-6, 0, 3):
            A, B = F(2)**j, F(2)**k
            for aa in (F(1), F(9, 8), F(21, 16), F(31, 16)):
                for bb in (F(1), F(19, 16), F(31, 16)):
                    a, b = A*aa, B*bb
                    xs = {a*t/16 for t in range(1, 18)}
                    ys = {b*t/16 for t in range(1, 18)}
                    left = F(1) + (8*(aa-1))//1*F(1, 8)
                    xs.update((A*left, A*(left-F(1, 32)), 2*A))
                    ys.update((B, 2*B))
                    for x in xs:
                        for y in ys:
                            cases += 1
                            hit = x<a and y<b and x/a+y/b>1
                            right = inside((x/A,y),(aa,b/4))
                            upper = inside((y/B,x),(bb,a/4))
                            center = hit and x>a/4 and y>b/4
                            assert int(right)+int(upper)+int(center)==int(hit)
                            assert right==(hit and y<=b/4)
                            assert upper==(hit and x<=a/4)
                            if right:
                                assert 3*A/4<x<2*A
                            if upper:
                                assert 3*B/4<y<2*B
                            for i,flag in enumerate((right, upper, center)):
                                part[i] += flag
                            if center:
                                assert A/4<x<2*A and B/4<y<2*B
                            if A/4<x<2*A and B/4<y<2*B:
                                u, v = x/A, y/B
                                if v<1:
                                    branch = 0
                                    predicate = u<aa and v>(bb/aa)*(aa-u)
                                elif u<left:
                                    branch = 1
                                    predicate = v<bb and v>(bb/aa)*(aa-u)
                                else:
                                    branch = 2
                                    predicate = u<aa and v<bb
                                assert predicate==hit
                                middle[branch] += hit
                            boundaries[0] += hit and x==a/4
                            boundaries[1] += hit and y==b/4
                            boundaries[2] += not hit and x/a+y/b==1
                            boundaries[3] += not hit and (x==a or y==b)
    for xs in ([F(2)**(-i) for i in range(1, 100)],
               [F(2)**(-1000), F(2), F(3), F(4)],
               [F(2)**(-1000)+i for i in range(20)],
               [F(10)**80+i for i in range(20)]):
        xs = sorted(xs)
        diameter = xs[-1]-xs[0]
        gap = min(b-a for a,b in zip(xs,xs[1:]))
        assert len(set(map(row,xs)))<=4+row(diameter/gap)
    xs = [1-F(2)**(-3**i) for i in range(1, 7)]
    assert len(set(map(row,xs)))==1
    assert max((xs[-1]-x)/(nxt-x) for x,nxt in zip(xs,xs[1:]))<=F(64,63)
    assert all(part) and all(middle) and all(boundaries)
    return cases, part, middle, boundaries


def check_chain():
    points = {(F(7, 8)+F(i, 32), F(j, 32)) for i in range(36) for j in range(1, 65)}
    family = [(F(1)+F(i//2, 32), F(3+i//3, 16)) for i in range(40)]
    sets = [trace(points, t) for t in family]
    for p in points:
        hits = [i for i, S in enumerate(sets) if p in S]
        assert not hits or len(hits) == hits[-1]-hits[0]+1
    assert sum(map(len, sets)) == len(set.union(*sets)) + sum(len(S&T) for S,T in zip(sets, sets[1:]))
    return len(points)


def build_dispersed(r=32):
    center = (F(3, 2), F(3, 2))
    main = [(center[0] - F(2)**(-12*i)/8, F(2)**(-12*i)) for i in range(1, r+1)]
    selected = main[-8:]
    family = [center] + [(x+y/32, 5*y/4) for x, y in selected]
    walls = sorted(a for a, _ in family)
    d = min(b-a for a, b in zip(walls, walls[1:]))
    z0 = min(main[-1][1], min(map(slope, family))*d,
             min(slope(t)*(t[0]-p[0]) for t,p in zip(family[1:],selected))) / 32
    points = set(main)
    expected = [set(main)]
    for t, p in zip(family[1:], selected):
        own = set()
        for i in range(r-1):
            z = z0*F(2)**(-12*i)
            own.add((t[0]-z/(2*slope(t)), z))
        points.update(own)
        expected.append(own | {p})
    assert [trace(points,t) for t in family] == expected
    return points, family, expected


def check_density_obstruction(r=32, groups=41):
    """同时核验全体迹、护卫匹配段与所有含低点的连续秩区间。"""
    ell = r//4
    assert r==4*ell and ell>=8 and groups>40
    a = F(3, 2)
    data, guards, intervals, family = [], [], [], []
    for j in range(groups):
        s = F(2)**((3*r+8)*j)
        family.append((a, s*a/4))
        band = []
        for t in range(1, r+1):
            d = F(8)**(-t)/16
            x, y = a-d, 2*s*d
            band.append((x,y))
            guards.append((x,y/4))
            intervals.append((y/4,y))
        data.append(band)
    intervals.sort()
    assert all(v[1]<w[0] for v,w in zip(intervals,intervals[1:]))
    active = set().union(*map(set,data))
    total = active | set(guards)
    assert len(total)==2*r*groups
    assert all(trace(total,t)==set(S) for t,S in zip(family,data))
    checked = 0
    # 用前缀和的左右极值检查所有区间，无需逐个枚举区间端点。
    for universe in (active,total):
        seq = sorted(universe)
        ranks = {p:i for i,p in enumerate(seq)}
        for j,(_,cap) in enumerate(family):
            median = data[j][2*ell][1]
            sums = [0]
            for _,y in seq:
                sums.append(sums[-1]+4*int(median<=y<=cap)-1)
            lo = [sums[0]]
            hi = [sums[-1]]
            for v in sums[1:]:
                lo.append(min(lo[-1],v))
            for v in reversed(sums[:-1]):
                hi.append(max(hi[-1],v))
            hi.reverse()
            for p in data[j][3*ell:]:
                i = ranks[p]
                assert hi[i+1]-lo[i]<0
                checked += 1
    return len(total), groups, len(intervals), checked


def check_probes():
    points, family, traces = build_dispersed()
    r = 32
    assert max(len(S&T) for S,T in combinations(traces,2)) == 1
    lows, med = [], []
    for t,S in zip(family,traces):
        assert len(S) == r
        rows = Counter(row(y) for x, y in S)
        assert 8*max(rows[q]+rows[q+1] for q in list(rows)) < r
        intervals = sorted((t[0]-p[1]/slope(t),p[0]) for p in S)
        assert all(v[1] <= w[0] for v,w in zip(intervals,intervals[1:]))
        seq = sorted(S,key=lambda p:(p[1],p[0]))
        lows.append(set(seq[:r//4]))
        med.append(seq[(r-1)//2][1])
        assert med[-1] <= F(2)**row(t[1]) <= t[1]
    dictionaries = {p:set() for p in points}
    nodes = 0

    def visit(seq):
        nonlocal nodes
        nodes += 1
        heights = sorted(y for x,y in seq)
        step = max(1,len(seq)//8)
        probes = set(heights[step-1::step])
        for p in seq:
            dictionaries[p].update(probes)
        for i in range(len(family)):
            count = sum(med[i] <= y <= family[i][1] for y in heights)
            if 8*count >= len(seq):
                assert any(med[i] <= z <= family[i][1] for z in probes)
        if len(seq)>1:
            mid = len(seq)//2
            visit(seq[:mid])
            visit(seq[mid:])

    visit(sorted(points))
    # 活动范围可能变化的所有端点以及相邻端点之间的代表值。
    endpoints = sorted(set(med) | {h for a,h in family})
    probes = endpoints + [(a+b)/2 for a,b in zip(endpoints,endpoints[1:])]
    witnesses = 0
    for p in points:
        for i,T in enumerate(family):
            if p in lows[i]:
                assert not any(p in S and med[i] <= U[1] <= T[1]/4
                               for U,S in zip(family,traces))
                witnesses += any(med[i] <= z <= T[1] for z in dictionaries[p])
        for z in probes:
            valid = [T[1] for i,T in enumerate(family)
                     if p in lows[i] and med[i] <= z <= T[1]]
            if valid:
                smallest = min(U[1] for U,S in zip(family,traces) if p in S and U[1]>=z)
                assert all(smallest <= h < 4*smallest for h in valid)
                assert len({row(h) for h in valid}) <= 3
    assert witnesses > 0
    return len(points), len(family), nodes, witnesses, sum(map(len,lows))


if __name__ == '__main__':
    count, parts, center, bounds = check_full_kernel()
    print(f'完整核三分通过，{count} 项，三个分支 {parts}，中央楔形 {center}，等号边界 {bounds}。')
    cases, safe, rest, exact = check_safe_subgraphs()
    print(f"双侧正交子图通过，共 {cases} 项，子图关联 {safe}，剩余关联 {rest}，其中边界等号 {exact}。")
    keep, top, erased, hits, eq, sides = check_geometry()
    print(f'横向尺度核验通过，内部关联 {keep} 个、顶边关联 {top} 个、单矩形捕获 {erased} 个。')
    print(f'带端点的几何分割通过，核验 {hits} 个点对，左右两侧 {sides}，其中 {eq} 个恰在较低顶边。')
    print(f'参数单调链核验通过，共 {check_chain()} 个点。')
    n,m,nodes,witnessed,candidates = check_probes()
    print(f'中位禁区与分位数表核验通过，{n} 点、{m} 个范围、{nodes} 个节点，'
          f'{candidates} 个低点关联中有 {witnessed} 个获高度见证。')
    total, groups, segments, checks = check_density_obstruction()
    print(f'局部密度反例通过，{total} 点、{groups} 个实际迹、{segments} 个互不相交的护卫段；'
          f'两种底集合计 {checks} 个低点关联的全部连续块都未达到四分之一密度。')
