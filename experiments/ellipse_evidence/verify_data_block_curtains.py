"""精确检查数据公共区间分解、可保留迹的大小及分数对偶取样。"""

from fractions import Fraction as F
from itertools import permutations, product
from random import Random

from certify_curtain_lp import rational_pool_fixture
from verify_center_windows import construction
from verify_curtain_runs import inside
from verify_median_gap import build_dispersed


def runs(seq, chosen):
    out = []
    last = False
    for x in seq:
        if x in chosen:
            if not last:
                out.append([])
            out[-1].append(x)
        last = x in chosen
    return out


def rank_masks(points):
    n = len(points)
    orders = [sorted(range(n), key=lambda p: (points[p][i], points[p][1-i], p)) for i in (0,1)]
    return orders, [[sum(1 << p for p in order[:j]) for j in range(n+1)] for order in orders]


def children_order(kids, orders):
    return [sorted(kids, key=lambda v: min(j for j,p in enumerate(o) if (v >> p)&1))
            for o in orders]


def prefixes_in_other_order(o1, o2):
    return max(len(runs(o2,set(o1[:i]))) for i in range(len(o1)+1))


def make_tree(ys):
    """穷尽真公共区间后做区间分割，选择子节点数最少的一种分块。"""
    n = len(ys)
    tree = {}
    for k in range(2, n+1):
        for l in range(n-k+1):
            h = l+k
            if max(ys[l:h])-min(ys[l:h])+1 != k:
                continue
            ways = {l: ()}
            for i in range(l,h):
                if i not in ways:
                    continue
                for j in range(i+1,h+1):
                    mask = ((1 << (j-i))-1) << i
                    if (i,j) == (l,h) or (j-i>1 and mask not in tree):
                        continue
                    seq = ways[i]+(mask,)
                    if j not in ways or len(seq)<len(ways[j]):
                        ways[j] = seq
            tree[((1 << k)-1) << l] = ways[h]
    return tree


def audit_trace(pts, orders, pref, tree, planes, xgate, ygate):
    """直接验证每块代理在整个底集上的包含关系及并集等式。"""
    n = len(pts)
    trace = planes & xgate & ygate
    if trace.bit_count() < 2:
        return 0,0,0
    node = (1<<n)-1
    while True:
        kids = tree[node]
        smaller = next((v for v in kids if not (trace & ~v)), None)
        if smaller is None:
            break
        node = smaller
    os = children_order(kids, orders)
    gates = xgate,ygate
    costs = []
    for i in (0,1):
        full = {v for v in kids if not (v & ~gates[i])}
        assert list(os[i][:len(full)]) == [v for v in os[i] if v in full]
        costs.append(runs(os[1-i],full))
    ax = min((0,1), key=lambda i: len(costs[i]))
    def band(v,i):
        ii = [j for j,p in enumerate(orders[i]) if (v>>p)&1]
        return pref[i][ii[-1]+1] & ~pref[i][ii[0]]
    pieces = []
    for block in costs[ax]:
        sub = sum(block)
        assert band(sub,1-ax)==sub
        pieces.append(band(sub,1-ax) & gates[1-ax] & planes)
    partial = [v for v in kids if v & gates[ax] and v & ~gates[ax]]
    assert len(partial)<=1
    rect = 0
    for v in partial:
        if not (trace & v):
            continue
        if not (v & ~gates[1-ax]):
            assert band(v,ax)==v
            pieces.append(band(v,ax) & gates[ax] & planes)
        else:
            ext = trace & ~v
            assert ext
            p = (ext & -ext).bit_length()-1
            assert all(pts[p][0]<=x and pts[p][1]<=y
                       for j,(x,y) in enumerate(pts) if (v>>j)&1)
            box = xgate & ygate & sum(1<<j for j,(x,y) in enumerate(pts)
                                      if x>=pts[p][0] and y>=pts[p][1])
            assert not (trace & v & ~box)
            pieces.append(box)
            rect = 1
    got = 0
    for piece in pieces:
        assert not (piece & ~trace)
        got |= piece
    assert got==trace
    return 1,rect,len(costs[ax])


def small():
    rng = Random(3606)
    total = rect = nperm = 0
    for n in range(2,7):
        for ys in permutations(range(n)):
            nperm += 1
            pts = list(enumerate(ys))
            os,pref = rank_masks(pts)
            tree = make_tree(ys)
            # 逐个检查独立的前缀门限；斜边含等号点时按严格不等式处理。
            slopes = [(1,1),(2,1),(1,3)]
            for xgate,ygate in product(pref[0][1:],pref[1][1:]):
                a,b = rng.choice(slopes)
                h = rng.randrange(-1,(a+b)*(n-1)+1)
                hp = sum(1<<i for i,(x,y) in enumerate(pts) if a*x+b*y>h)
                c,d,_ = audit_trace(pts,os,pref,tree,hp,xgate,ygate)
                total += c
                rect += d
    # 强制两个门都切进同一块，并保留西南方向的外部真点。
    pts = [(0,0),(2,3),(3,2),(4,4)]
    os,pref = rank_masks(pts)
    tree = {15:(1,14),14:(6,8),6:(2,4)}
    assert audit_trace(pts,os,pref,tree,15,pref[0][3],pref[1][3])[1]==1
    # 并列坐标时，区间按秩限定，斜边始终使用原始坐标。
    pts = [(0,0),(1,2),(1,1),(2,2),(3,1),(3,2)]
    os,pref = rank_masks(pts)
    pts = [pts[p] for p in os[0]]
    os,pref = rank_masks(pts)
    tree = make_tree([os[1].index(p) for p in os[0]])
    for a,b,h in product(range(5),range(4),range(5)):
        masks = [sum(1<<j for j,(x,y) in enumerate(pts) if x<a),
                 sum(1<<j for j,(x,y) in enumerate(pts) if y<=b),
                 sum(1<<j for j,(x,y) in enumerate(pts) if x+2*y>h)]
        audit_trace(pts,os,pref,tree,masks[2],*masks[:2])
    for d in (2,3,4,8,12):
        y = list(range(1,2*d,2))+list(range(0,2*d,2))
        tr = make_tree(y)
        ks = tr[(1<<(2*d))-1]
        assert len(ks)==2*d
        os = children_order(ks,rank_masks(list(enumerate(y)))[0])
        assert min(prefixes_in_other_order(*os),prefixes_in_other_order(*os[::-1]))==2
    assert total and rect
    return nperm,total,rect


def curtain_best(points,hit,positive):
    """沿两种秩轴扫描，假阳性为分段屏障，返回最大同斜边窗帘迹。"""
    best = 0
    for i in (0,1):
        length = 0
        for j in sorted(range(len(points)),key=lambda p:(points[p][i],points[p][1-i],p)):
            if hit[j]:
                length += 1
            elif positive[j]:
                length = 0
            best = max(best,length)
    return best


def box_best(points, hit):
    """枚举真实横坐标端点，按纵坐标分组扫描所有无外来点的矩形。"""
    xs = sorted({x for (x,y),v in zip(points,hit) if v})
    by_y = {}
    for (x,y),v in zip(points,hit):
        by_y.setdefault(y,[]).append((x,v))
    layers = [by_y[y] for y in sorted(by_y)]
    best = 0
    for i,l in enumerate(xs):
        for h in xs[i:]:
            now = 0
            for layer in layers:
                vals = [v for x,v in layer if l<=x<=h]
                if all(vals):
                    now += len(vals)
                    best = max(best,now)
                else:
                    now = 0
    return best


def best(points, label, horn=True):
    a,b = label
    hit = [inside(p,label,horn) for p in points]
    positive = [b*(a-x)<a*y for x,y in points]
    return sum(hit),curtain_best(points,hit,positive),box_best(points,hit)


def blockers(r):
    a = F(3,2)
    ds = [F(1,16*8**i) for i in range(1,r+1)]
    ps = [(a-d,8*d) for d in ds]
    pts = list(ps)
    for i,(d,e) in enumerate(zip(ds,ds[1:])):
        x,y = ps[i]
        guard = (x+d/8,2*d)
        cap = (x+d/4,2+i)
        wall = (a+F(1,4)+F(i,16*r),4*(d+e))
        pts.extend((guard,cap,wall))
        assert x<guard[0]<cap[0]<ps[i+1][0] and ps[i+1][1]<guard[1]<y
        assert cap[1]>y and wall[0]>a and ps[i+1][1]<wall[1]<y
    assert len(pts)==4*r-3 and len({x for x,y in pts})==len({y for x,y in pts})==len(pts)
    assert best(pts,(a,4*a))==(r,1,1)
    return len(pts)


def blocker_family(J,r):
    """把全部困难迹置于同一规范化壳层，并直接验证没有跨组命中。"""
    d0 = F(1,1024*J)
    cloud, own, labels = [], [], []
    for j in range(J):
        a = F(5,4)+F(j,4*J)
        ds = [d0/8**t for t in range(1,r+1)]
        ps = [(a-d,8*d) for d in ds]
        labels.append((a,4*a))
        own.append(set(ps))
        cloud.extend(ps)
        for i,(d,e) in enumerate(zip(ds,ds[1:])):
            cloud.extend(((a-d+d/8,2*d),(a-d+d/4,F(3+i)),
                          (a+d0*(1+F(i,2*r)),4*(d+e))))
    assert len(set(cloud)) == (4*r-3)*J
    for tr,q in zip(own,labels):
        assert {p for p in cloud if inside(p,q,True)}==tr
        assert best(cloud,q)==(r,1,1)
    supported=sorted(set.union(*own))
    assert all(best(supported,q)==(r,r,r) for q in labels)
    return len(cloud)


def gate_blockers(points,label,k,horn):
    """为每组连续的 k 个真点找出严格通过斜边、但在另一门外的阻挡点。"""
    a,b=label
    hit=[inside(p,label,horn) for p in points]
    signs=[b*(a-x)<a*y for x,y in points]
    cap=lambda y: 4*y<=b if horn else y<b
    assert curtain_best(points,hit,signs)<k
    found=[]
    for axis in (0,1):
        order=sorted(range(len(points)),key=lambda p:(points[p][axis],points[p][1-axis],p))
        ii=[i for i,p in enumerate(order) if hit[p]]
        evidence=set()
        for j in range(0,len(ii)-k+1,k):
            subset=order[ii[j]:ii[j+k-1]+1]
            p=next(t for t in subset if signs[t] and not hit[t])
            x,y=points[p]
            assert (x<a and not cap(y)) if axis==0 else (cap(y) and x>=a)
            evidence.add(p)
        assert len(evidence)==len(ii)//k
        found.append(evidence)
    assert found[0].isdisjoint(found[1])
    return found


def dual_check():
    """在整个有限概率空间求期望，核对重复费用取整估计。"""
    theta=F(1,8)
    cnt=0
    for ws in product((F(0),F(1,4),F(1,2),F(1)),repeat=4):
        price=sum(ws)
        probs=[theta*w for w in ws]
        expected=0
        for zz in product((0,1),repeat=len(ws)):
            prob=F(1)
            for z,p in zip(zz,probs):
                prob *= p if z else 1-p
            expected+=prob*max(0,sum(zz)-1)
        assert expected<=theta*max(0,price-1)+theta**2*price/2
        cnt+=1
    # 在标签子集上检验整个对偶的常数松弛，以及删点删标签的两侧度数。
    rng = Random(3607)
    for _ in range(120):
        m = 6
        rows = [{i for i in range(m) if rng.randrange(3)==0} for _ in range(10)]
        ws = [F(rng.randrange(5),4) for _ in range(m)]
        L = max(sum(i in s for s in rows) for i in range(m))
        quota = F(1,2)
        dual = quota*sum(ws)-sum(max(0,sum(ws[i] for i in s)-1) for s in rows)
        subsets = [{i for i in range(m) if mask>>i&1} for mask in range(1<<m)]
        gain = max((quota+theta*L/2)*len(a)-sum(max(0,len(a&s)-1) for s in rows)
                   for a in subsets)
        assert gain >= theta*dual
        sets = [{p for p in range(12) if rng.randrange(2)} for _ in range(m)]
        sets = [s for s in sets if len(s)>=4]
        live=set(range(len(sets)))
        unused=set(range(12))
        charged=0
        while True:
            bad = {p for p in unused if sum(p in sets[i] for i in live)<3}
            if not bad:
                break
            charged+=sum(len(sets[i]&bad) for i in live)
            unused-=bad
            live={i for i in live if len(sets[i]&unused)>=2}
        assert 2*(len(sets)-len(live))<=charged<=2*12
        assert all(sum(p in sets[i] for i in live)>=3 for p in unused)
    return cnt


def fixtures():
    points,hs,_=build_dispersed()
    rows,_=construction(6,20)
    cloud=set.union(*(s for *_,s in rows))
    p0=(F(3,2),F(1))
    guarded=sorted(cloud|{(x,y/(16 if (x,y)==p0 else 4)) for x,y in cloud})
    data=[('分散表',points,[(a,4*h) for a,h in hs]),
          ('底池表',*rational_pool_fixture()),
          ('带护卫的双轴构造',guarded,[(a,4*h) for (name,_),a,h,_ in rows if name=='T'])]
    for name,pts,labels in data:
        pts = sorted(pts)
        # 只有前两张小表枚举全部矩形；第三张表的矩形上界用已有护卫证书验证。
        hist = {}
        for label in labels:
            if name=='带护卫的双轴构造':
                a,b=label
                hit=[inside(p,label,True) for p in pts]
                mass=curtain_best(pts,hit,[b*(a-x)<a*y for x,y in pts])
                low=min(p[1] for p,v in zip(pts,hit) if v)
                assert all(v==(low<=y<=b/4 and b*(a-x)<a*y)
                           for (x,y),v in zip(pts,hit))
                sig=(sum(hit),mass)
            else:
                sig=best(pts,label)
            hist[sig]=hist.get(sig,0)+1
        print(f'{name}的迹大小、最大同斜边窗帘（小表另列最大矩形）及频数为 {hist}。')
        if name=='底池表':
            supported=[p for p in pts if any(inside(p,q,True) for q in labels)]
            maxima=[max(best(supported,q)[1:]) for q in labels]
            print(f'底池表限制在 {len(supported)} 个实际命中点时，每条最优代理至少保住 {min(maxima)} 点。')
            for horn in (True,False):
                for q in labels:
                    a,b=q
                    hit=[inside(p,q,horn) for p in supported]
                    k=1+curtain_best(supported,hit,[b*(a-x)<a*y for x,y in supported])
                    for i,ev in enumerate(gate_blockers(supported,q,k,horn)):
                        for j in ev:
                            for other in labels:
                                if inside(supported[j],other,horn):
                                    assert other[1-i]>q[1-i]


if __name__=='__main__':
    num,tot,rr=small()
    print(f'检查 {num} 个排列、{tot} 个非单点真迹，其中 {rr} 次走到双门同块的矩形分支。')
    print(f'对偶取整的 {dual_check()} 个有理期望通过。')
    for r in (4,9,17,41):
        print(f'逐迹反例通过：{blockers(r)} 点、迹重 {r}，两种最重代理均只有 1 点。')
    print(f'整族反例通过：{blocker_family(9,17)} 点、9 个不交的 17 点迹。')
    fixtures()
