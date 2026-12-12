"""用有理数核验共同负点构造、四边矩形的分割和西北枢点计数。"""

from collections import Counter, defaultdict
from bisect import bisect_left, bisect_right
from fractions import Fraction as F
from itertools import combinations
from random import Random


def make_family(r, count, support, number, factor):
    assert r >= 129 and count >= 1 and support >= 2 and number >= 1 and factor >= 2
    g, xstar, t = r//6, F(6, 5), F(1, 100*factor)
    slopes = [(100/t)**(i+1) for i in range(count)]
    pts, owners, query, groups, sectors = {}, defaultdict(set), {}, {}, {}
    base, rows, guards, common = {}, [], [], []
    stores = {}

    def atom(name, x, y):
        pts[name] = (x, y)
        stores[name] = (name, name, 1)

    def line_group(name, length, x0, x1, height, owner=None):
        keys = [(name, j) for j in range(length)]
        for j, k in enumerate(keys):
            x = x0 + (x1-x0)*j/(length-1)
            pts[k] = (x, height(x))
        stores[name] = (keys[0], keys[-1], length)
        owners[name].add(name if owner is None else owner)
        return keys

    for i, s in enumerate(slopes):
        se = g//2
        nw = r-se
        xs = [xstar-t*(2-(j+F(i, 8*(count+1)))/(nw+1)) for j in range(1, nw+1)]
        xs += [xstar+(F(1, 3)+F(j, 3*(se+1)))/s for j in range(1, se+1)]
        b = 1+s*xstar
        root = ("根", i)
        query[root] = (s, b)
        row = []
        for j, x in enumerate(xs):
            key = ("真", i, j)
            row.append(key)
            base[key] = (x, b-s*x, 1)
            owners[key].add(root)
        for j, (a, b1) in enumerate(zip(xs, xs[1:])):
            x = (a+b1)/2
            key = ("护卫", i, j)
            base[key] = (x, b-s*x, -1)
            guards.append(key)
        rows.append(row)
        groups[root] = (row[:g], row[g:2*g], row[-g:])
    for j in range(number):
        key = ("负", j)
        common.append(key)
        base[key] = (xstar-t/20+t*(j+1)/(40*(number+1)), F(9, 10), 0)
    xs = sorted(x for x, _, _ in base.values())
    assert len(xs) == len(set(xs))
    gap = min(b-a for a, b in zip(xs, xs[1:]))
    ymax = max(y for _, y, _ in base.values())
    w = min(gap, t, 1/(slopes[-1]+1))/(10**6*(1+ymax)**2*(1+slopes[-1]))
    eps = w/1000
    for key, (x, y, flag) in base.items():
        atom(key, x, y+flag*eps)

    targets = {z:support for z in common}
    targets.update({z:support for row in rows for z in row[-g:]})
    targets.update({z:1 for z in guards})
    tails = []
    for z, copies in targets.items():
        x, y = pts[z]
        x0, rise = x-w, w/16
        big = (y/2+rise)/w
        step = rise/(100*(1+big)*(copies+1))
        for j in range(1, copies+1):
            key = ("来源", z, j)
            u = j*step
            s = big+2*u
            h = y+rise+u*u
            query[key] = (s, h+s*x0)
            owners[z].add(key)
            def ordinate(xx):
                return h-s*(xx-x0)+step**2/(100*r)
            private = line_group(key, r-1-g//3, x0+u-step/12, x0+u+step/12, ordinate)
            tails.append((key, z, private))
    for i, row in enumerate(rows):
        key = ("低顶", i)
        pivot = row[0]
        x, y = pts[pivot]
        a = 4*x/3-t/10
        tau = w*w/(100*r)
        s = (y-tau)/(a-x)
        query[key] = (s, s*a)
        owners[pivot].add(key)
        private = line_group(key, r-1, a-w, a-w/2, lambda xx: s*(a-xx)+2*tau)
        order = [pivot]+private
        groups[key] = (order[:g], order[g:2*g], order[-g:])

    walls = sorted(b/s for s,b in query.values())
    assert len(set(walls)) == len(walls)
    slope_min = min(s for s,_ in query.values())
    slope_max = max(s for s,_ in query.values())
    width = min(w, min(b-a for a,b in zip(walls, walls[1:]))) * min(1,slope_min)/(100*(1+slope_max))
    for key, z, private in tails:
        s,b = query[key]
        a = b/s
        tail = line_group(("尾组", key), g//3, a-width, a-width/2,
                          lambda x: s*(a-x)+s*width/(100*r), owner=key)
        order = private+[z]+tail
        groups[key] = (order[:g], order[g:2*g], order[-g:])
    deg = Counter(z for _, _, partners in groups.values() for z in partners)
    high = {z for z in deg if deg[z] >= support}
    assert high == set(common) | {z for row in rows for z in row[-g:]}
    for key, (s, b) in query.items():
        a = b/s
        assert 1 <= a < 2
        left, middle, right = groups[key]
        def ok(first, second):
            return (max(pts[p][0] for p in first) < min(pts[p][0] for p in second)
                    and min(pts[p][1] for p in first) > max(pts[p][1] for p in second))
        assert ok(left, middle) and ok(middle, right)
        assert max(pts[p][1]+s*pts[p][0] for p in left) <= min(
            pts[p][1]+s*pts[p][0] for p in middle)
        sectors[key] = (sorted(pts[p][0] for p in middle)[(r-1)//128], a)
    k = (r+119)//120
    trimmed_deg = Counter(z for _,_,rr in groups.values() for z in
                          sorted(rr, key=lambda z: pts[z][1])[k-1:])
    assert all(trimmed_deg[z] >= support for z in common)
    spans = []
    for i, row in enumerate(rows):
        key = ("根", i)
        s, b = query[key]
        low = min(query[v][1] for p in groups[key][0] for v in owners[p])
        assert low == query["低顶", i][1] and low*factor < b
        assert not any(low < 4*pts[z][1] <= b for z in high)
        rr = groups[key][2]
        # 先去最低的若干伙伴，再在这一份固定余集上同时作四端截断。
        remove_low = set(sorted(rr, key=lambda z: pts[z][1])[:k-1])
        cut = set(rr)-remove_low
        for axis, reverse in ((0, False), (0, True), (1, True), (1, False)):
            cut -= set(sorted(set(rr)-remove_low, key=lambda z: pts[z][axis],
                              reverse=reverse)[:k-1])
        spans.append((min(pts[p][0] for p in cut), max(pts[p][0] for p in cut)))
        for z in common:
            xx, yy = pts[z]
            assert all(min(pts[p][j] for p in cut) < pts[z][j] <
                       max(pts[p][j] for p in cut) for j in (0, 1))
            assert b/s-low/(4*s) < xx < b/s and yy < low/4 and yy+s*xx < b
            assert sectors[key][0] < xx < sectors[key][1]
        for j, (u, v) in enumerate(zip(row, row[1:])):
            x, y = pts["护卫", i, j]
            assert pts[u][0] < x < pts[v][0] and pts[v][1] < y < pts[u][1]

    # 每个专属组是共线等距点。全部通过看两个端点，全部排除要求整段违反同一道门。
    segments = [(name, pts[first], pts[last], num) for name,(first,last,num) in stores.items()]
    interactions = 0
    total_hits = Counter()
    for q, (s, b) in query.items():
        a, top = b/s, b/4
        for name, (x0,y0), (x1,y1), num in segments:
            own = q in owners[name]
            if own:
                assert x1 < a and max(y0,y1) <= top
                assert min(y0+s*x0,y1+s*x1) > b
                total_hits[q] += num
            elif not (x0 >= a or min(y0,y1) > top):
                assert y0+s*x0 <= b and y1+s*x1 <= b, (q,name)
            interactions += 1
    assert set(total_hits.values()) == {r}
    pairs = Counter(pair for os in owners.values() for pair in combinations(sorted(os), 2))
    assert max(pairs.values()) == 1
    print(f"有理数构造共 {len(pts)} 点、{len(query)} 条真实查询，逐条认证 {interactions} 个查询与线段组的组合。")
    print(f"{count} 条中心共享 {number} 个指定负点，每点有 {support} 条来源；上下顶高之间均无高次数点。")

    # 西南处添加互不相交且实际命中数据的查询。等距模板整体核验，不展开百万个点。
    eta = F(1, r)
    copies = len(pts)+1
    padding = r*copies
    walls_gap = F(1, 32*(copies+1))
    firstwall, lastwall = 1+walls_gap, 1+copies*walls_gap
    padw = min(walls_gap, min(y for x,y in pts.values()),
               min(b-s*F(17,16) for s,b in query.values()), F(1,1000))/100
    assert 0 < padw < walls_gap/2 and 1 < firstwall-padw and lastwall < F(17,16)
    maxy = padw+padw/(100*r)
    assert lastwall < min(x for x,y in pts.values()) and maxy < min(y for x,y in pts.values())
    assert maxy < min(firstwall/4, walls_gap) and all(maxy < b-s*lastwall for s,b in query.values())
    rank = [{p:i+1+padding for i,p in enumerate(sorted(pts, key=lambda p:pts[p][j]))} for j in (0,1)]
    vals = [sorted(pt[j] for pt in pts.values()) for j in (0,1)]
    for q,(s,b) in query.items():
        L,_,R = groups[q]
        for j, witnesses, cap in ((0,L,b/s),(1,R,b/4)):
            h = padding+(bisect_left(vals[j],cap) if j == 0 else bisect_right(vals[j],cap))
            ell = sorted(rank[j][p] for p in witnesses)[k-1]
            assert h-ell+1 < eta*h
    wide = 0
    for i, (lo,hi) in enumerate(spans):
        left = groups["根",i][0]
        u = sorted((rank[0][p] for p in left),reverse=True)[(r+31)//32-1]
        v = padding+bisect_right(vals[0], hi)
        length = v-padding-bisect_left(vals[0], lo)
        if length*r*r >= v-u+1:
            wide += 1
    assert wide == count
    edges, checked = 0, 0
    for z in common:
        zx,zy = pts[z]
        X,Y = [padding+bisect_right(vals[j],pts[z][j]) for j in (0,1)]
        used = set()
        for q in owners[z] | {("根",i) for i in range(count)}:
            L,_,R = groups[q]
            pivots = sorted(L,key=rank[0].__getitem__)[k-1:]
            assert used.isdisjoint(pivots)
            used.update(pivots)
            assert all(pts[p][0]<zx and pts[p][1]>zy and rank[0][p]>(1-eta)*X
                       and rank[1][p]<=Y/(1-eta) for p in pivots)
            if q in owners[z]:
                continue
            witnesses = [p for p in sorted(R,key=rank[1].__getitem__)[k-1:] if pts[p][1]<=zy
                         and trimmed_deg[p]>=support]
            assert len(witnesses) >= k
            for v in witnesses:
                vx,vy = pts[v]
                assert vx>zx and rank[1][v]>(1-eta)*Y and rank[0][v]<=X/(1-eta)
                for p in pivots:
                    px,py = pts[p]
                    assert (vx-zx)*py+(zx-px)*vy > (vx-px)*zy
                    if edges % 751 == 0:
                        num = sum(1 for ax,ay in pts.values() if px<=ax<=vx and vy<=ay<=py
                                  and (ay-py)*(vx-px)>=(vy-py)*(ax-px))
                        assert num<2*r
                        checked += 1
                    edges += 1
    print(f"另以等距模板认证 {padding} 个有真实来源的西南点。原查询全部通过双轴秩筛选，核对 {edges} 个弦见证，其中 {checked} 个逐点清点浅度。")
    print(f"{wide} 条中心全部满足横向排名区间的宽度条件。")


def split_checks():
    rng = Random(36220)
    count = 0
    for _ in range(40):
        pts = sorted({(rng.randrange(16), rng.randrange(15)) for _ in range(38)})
        order = sorted(pts, key=lambda p:(p[1],p[0]))
        for _ in range(200):
            a,b = sorted(rng.sample(range(17), 2))
            c,d = sorted(rng.sample(range(16), 2))
            box = [p for p in order if a <= p[0] < b and c <= p[1] < d]
            if len(box) < 2:
                continue
            node = order
            while True:
                cut = len(node)//2
                left, right = node[:cut], node[cut:]
                if box[-1] in left:
                    node = left
                elif box[0] in right:
                    node = right
                else:
                    break
            leftpart = [p for p in left if a <= p[0] < b and c <= p[1]]
            rightpart = [p for p in right if a <= p[0] < b and p[1] < d]
            assert set(box) == set(leftpart+rightpart)
            count += 1
    print(f"四边矩形在高度秩树上的三边分解通过 {count} 项，含坐标并列。")


def interval_checks():
    rng = Random(36221)
    examples, covers = 0, 0
    for n in range(1, 70):
        for u in range(1, n+1):
            for v in range(u, n+1):
                size = v-u+1
                length = 1 << (size-1).bit_length()
                first = ((u-1)//length)*length+1
                last = min(n, first+2*length-1)
                assert first<=u<=v<=last and last-first+1 < 4*size
                covers += 1
    for _ in range(2000):
        i,eta = rng.randrange(8, 401), F(1,rng.randrange(2, 12))
        top = (i/(1-eta)).__ceil__()-1
        terms = F(0)
        pos = i+1
        while pos<=top:
            end = rng.randrange(pos,top+1)
            h = rng.randrange(end,top+1)
            terms += F(end-pos+1,h)
            pos = end+rng.randrange(1,5)
        assert terms <= eta/(1-eta)
        examples += 1
    print(f"横秩连续库逐一覆盖 {covers} 个区间，另核对 {examples} 份不交区间的加权和。")
    assert F(1,6)-F(1,129)-F(5,120)-F(1,256) > F(14,128)
    for r in range(129, 20001):
        k = (r+119)//120
        reserved = k-1+(r+239)//240
        assert (r+15)//16 >= 6*(k-1)+reserved
        assert r//6 >= 19*(k-1)+1
    # 以大整数实现严格收缩的六层秩距，不把有限样例当作迭代次数的证明。
    for r in (129, 241, 480, 3073):
        last = r**11
        spans = [last]
        for _ in range(6):
            spans.append((4*spans[-1]-1)//r)
        width = (spans[-1]-1)//(r*r)
        assert 0 < width and width*r**8 < 4**6*last
    print("六次横向与十九次纵向收缩的组大小，以及横向最终幂次通过整数核对。")


if __name__ == "__main__":
    make_family(129, 3, 2, 7, 64)
    split_checks()
    interval_checks()
