"""用有理数检查共同见证的斜率区间、端点收费、代表元组和祖先计数。"""

from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement, product
from math import ceil
from random import Random


def strict_interval(lines):
    """求 s>0 且每个 m*s+k>0 的开区间，以 None 表示无穷上端。"""
    lo, hi = F(0), None
    for m, k in lines:
        if m > 0:
            lo = max(lo, F(-k, m))
        elif m < 0:
            upper = F(-k, m)
            hi = upper if hi is None else min(hi, upper)
        elif k <= 0:
            return None
    return (lo, hi) if hi is None or lo < hi else None


def intervals(points, w, lam):
    X = max(x for x,y in w)
    Y = max(y for x,y in w)
    base = [(x-X,y) for x,y in w] + [(x,y-lam*Y) for x,y in w]
    J = strict_interval(base)
    box = [p for p in points if p[0]<=X and p[1]<=Y]
    return J,box,[strict_interval(base+[(x-z[0],y-z[1]) for x,y in w]) for z in box]


def inside(t, interval):
    return interval is not None and interval[0]<t and (interval[1] is None or t<interval[1])


def sample_slopes(J, holes):
    endpoints = sorted({x for iv in [J,*holes] if iv is not None for x in iv if x is not None})
    vals = [(x+y)/2 for x,y in zip(endpoints,endpoints[1:])]+[endpoints[-1]+1]
    return [t for t in vals if inside(t,J)]


def minimal_masks(J, holes):
    masks = {sum(1<<i for i,iv in enumerate(holes) if not inside(t,iv))
             for t in sample_slopes(J,holes)}
    return [m for m in masks if not any(other!=m and other&m==other for other in masks)]


def min_joint(masks, k):
    values = set(masks)
    for _ in range(1,k):
        values = {a & b for a in values for b in masks}
    return min(n.bit_count() for n in values)


def hit(p,s,b,lam):
    x,y = p
    return s*x<b and (y<b if lam==1 else 4*y<=b) and b<y+s*x


def geom_tables(points, lam):
    # 独立枚举斜率与截距的所有直线排列面，保留斜率端点及截距等号。
    lines = {(x,y) for x,y in points} | {(x,0) for x,y in points} | {(0,lam*y) for x,y in points}
    knots = sorted({F(0)} | {F(b-a,m-n) for (m,a),(n,b) in combinations(lines,2)
                             if m!=n and F(b-a,m-n)>0})
    slopes = sorted(set(knots[1:]+[(x+y)/2 for x,y in zip(knots,knots[1:])]+[knots[-1]+1]))
    rows = []
    for s in slopes:
        cuts = sorted({F(0)} | {a+s*m for m,a in lines})
        bs = cuts[1:]+[(x+y)/2 for x,y in zip(cuts,cuts[1:])]+[cuts[-1]+1]
        rows.append((s,{sum(1<<i for i,p in enumerate(points) if hit(p,s,b,lam)) for b in bs}))
    return rows


def check_intervals():
    pts = [(1,3),(2,2),(2,4),(3,1),(3,3),(4,2),(5,1),(5,4)]
    total = cmp = 0
    for lam in (1,4):
        by_s = geom_tables(pts,lam)
        for k in range(1,4):
            for w in combinations(pts,k):
                J,box,holes = intervals(pts,w,lam)
                W = sum(1<<pts.index(p) for p in w)
                B = sum(1<<pts.index(p) for p in box)
                actual = set()
                for s, traces in by_s:
                    matches = {t&B for t in traces if t&W==W}
                    assert bool(matches) == inside(s,J)
                    if matches:
                        projected = sum(1<<pts.index(p) for p,iv in zip(box,holes) if not inside(s,iv))
                        assert projected in matches and all(t&projected==projected for t in matches)
                        actual.update(matches)
                    total += 1
                if actual:
                    predicted = minimal_masks(J,holes)
                    for num in (1,2,3):
                        assert min_joint(predicted,num)==min_joint(actual,num)
                        cmp += 1
    return total,cmp


def cluster(a0,K,lam):
    w = [(1000+i,100+(a0-i)**2) for i in range(a0+1)]
    points = w[:]
    expected = [None]*len(w)
    for i,((x,y),(X,Y)) in enumerate(zip(w,w[1:])):
        s = 2*(a0-i)-1
        for j in range(1,K+1):
            e = F(j,8*(K+1))
            points.append((F(x+X,2),F(y+Y,2)-e))
            expected.append((s-2*e,s+2*e))
    J,box,holes = intervals(points,w,lam)
    assert box==points and holes==expected
    masks = minimal_masks(J,holes)
    out = [min_joint(masks,k) for k in range(1,a0+1)]
    assert out == [len(w)+(a0-k)*K for k in range(1,a0+1)]
    rows = []
    for i in range(a0):
        s = F(2*(a0-i)-1)
        low = min(y+s*x for x,y in w)
        b = low-F(1,16*(K+1))
        rows.append({p for p in points if hit(p,s,b,lam)})
    assert min(map(len,rows))==out[0]
    assert min(len(a & b) for a,b in combinations(rows,2))==out[1]
    return out


def core(A,S,s):
    X=max(x for x,y in S)
    Y=max(y for x,y in S)
    low=min(y+s*x for x,y in S)
    return {p for p in A if p[0]<=X and p[1]<=Y and p[1]+s*p[0]>=low}


def check_charges():
    rng = Random(361215)
    pts = list(product(range(1,13),range(1,10)))
    trials = tested = middle = ends = 0
    for lam in (1,4):
        candidates = []
        for a,b in product(range(3,15),range(4,38)):
            s = F(b,a)
            T = {p for p in pts if hit(p,s,b,lam)}
            if 5<=len(T)<=36:
                candidates.append((s,T))
        for _ in range(15):
            rng.shuffle(candidates)
            rows = []
            for s,T in candidates:
                if all(len(T & U)<=7 for _,U in rows):
                    rows.append((s,T))
                if len(rows)==12:
                    break
            rows.sort(key=lambda z:z[0])
            d = max((len(a&b) for (_,a),(_,b) in combinations(rows,2)),default=0)
            for j,(s,T) in enumerate(rows):
                A = sorted(p for p in sorted(T) if rng.randrange(6)!=0)
                if not A:
                    continue
                sz = len(A)
                shallow = [0]*(sz+1)
                for pair in combinations(A,2):
                    seen = [i for i,(_,U) in enumerate(rows) if all(p in U for p in pair)]
                    z = len(core(A,pair,s))
                    shallow[z]+=1
                    if j not in (seen[0],seen[-1]):
                        assert z<=2*d
                        middle += 1
                    if z>2*d:
                        assert j in (seen[0],seen[-1])
                        ends += 1
                    tested += 1
                for k in range(sz+1):
                    assert sum(shallow[:k+1]) <= 3*k*sz
                order = [lambda p:p[0],lambda p:p[1],lambda p:-(p[1]+s*p[0])]
                n = ceil(F(sz,8))
                bins = [sorted(A,key=f,reverse=True)[:n] for f in order]
                for triple in product(*bins):
                    assert len(core(A,triple,s))>=sz-3*(n-1)
                trials += 1
    assert middle and ends
    return trials,tested,middle,ends


def ancestor_pairs(trees, counts, used):
    """按节点计数，再与显式路径上可能出现的代表对比对。"""
    total = 0
    possible = set()
    for axis,(nodes,root) in enumerate(trees):
        todo = [] if root is None else [(root,())]
        while todo:
            v,old = todo.pop()
            cur = tuple((axis,v,i) for i in range(counts.get((axis,v),0)))
            total += len(cur)*(1+len(old))
            for t in cur:
                possible.add((t,t))
                possible.update((p,t) for p in old)
            todo.extend((child,old+cur) for child in nodes[v][2] if child is not None)
    assert total==len(possible)
    assert all((a,b) in possible or (b,a) in possible for a,b in used)
    return total


def check_history():
    from verify_routed_light_losses import geometry_history
    report = []
    def audit(trees,slots,transfers,outsiders,b0):
        used = set()
        for j in outsiders:
            row = transfers[j]
            sums = [sum(n for (d,v,t),n in row.items() if d==i) for i in range(3)]
            axis = max(range(3),key=sums.__getitem__)
            assert 3*sums[axis]>=b0
            tags = sorted((d,v,slots[d,v][t]) for d,v,t in row if d==axis)
            assert len({v for _,v,_ in tags})==len(tags)
            used.update(combinations_with_replacement(tags,2))
        counts = {k:len(s) for k,s in slots.items()}
        total = ancestor_pairs(trees,counts,used)
        report.extend((sum(counts.values()),total,len(used)))
    geometry_history(audit=audit,zeta=F(1,4))
    return report


def grid_schedule(copies, columns):
    diags = {}
    for i,j in product(range(copies),range(columns)):
        diags.setdefault(i-j,[]).append((i,j))
    return sorted(diags.values(),key=lambda a:(-len(a),a[0]))


def check_disjoint_histories():
    from collections import Counter
    from verify_routed_light_losses import replay
    # 小偏序逐轮独立求出真正最长链长度。
    for j,u in product(range(1,8),range(1,9)):
        remaining = set(product(range(j),range(u)))
        for chain in grid_schedule(j,u):
            dp = {}
            for a,b in sorted(remaining):
                dp[a,b] = 1+max((v for (x,y),v in dp.items() if x<a and y<b),default=0)
            assert len(chain)==max(dp.values())
            remaining.difference_update(chain)
    r = 512
    e0 = (r+15)//16
    u,ell = r-e0,r//2+1
    scale = 100*(r+1)*20*(e0+1)
    ys, K = 2*r,100*(r+1)
    cols = [scale+j*scale//(2*(r+1)) for j in range(1,u+1)]
    walls = [x+scale//(100*(r+1)) for x in cols]
    guards = [3*scale//4+i*scale//(20*(e0+1)) for i in range(1,e0+1)]
    B = 20*(r+1)*ys
    for i,a in enumerate(walls):
        for j,x in enumerate(cols):
            if x<a:
                low = B*(a-x)
                assert 10*low>a*ys
                if i==j:
                    assert low<a*ys and 4*ys<B
                else:
                    assert low>=4*ys*a
            else:
                assert i!=j
        assert all(B*(a-x)>a*3*ys//2 for x in guards)
    assert all(2*ys*(2*scale-x)<2*scale*(3*ys//2) for x in guards)
    assert all(2*ys*(2*scale-x)<2*scale*ys and x<3*scale//2 for x in cols)
    assert K*ys>B and K>40 and max(guards)<min(walls)
    stats = []
    for J in (4,16,64,128):
        losses = [[] for _ in range(J)]
        for time,chain in enumerate(grid_schedule(J,u),1):
            for j,i in chain:
                if len(losses[j])<ell:
                    losses[j].append((i,time))
        assert all(len(row)==ell and len(dict(row))==ell for row in losses)
        per_q = [set(dict(row)) for row in losses]
        W = J*ell
        L = 1
        while 2**(L-1)*r<48*W:
            L+=1
        e = F(r,48*L)
        counts = Counter(i for row in per_q for i in row)
        big = []
        chosen = set()
        while sum(counts.values())>F(r,48):
            weight = sum(counts.values())
            run = 0
            for cut in sorted(counts):
                run+=counts[cut]
                if 2*run>=weight:
                    break
            pool = {i for i in counts if i<=cut}
            active = {j for j,row in enumerate(per_q) if len(row&pool)>e}
            big.append(len(active))
            chosen.update(active)
            counts = Counter({i:n for i,n in counts.items() if i>cut})
        total = sum(k*(1+sum(big[:i])) for i,k in enumerate(big))
        assert len(chosen)==J and min(big[:2])*5>=J and 25*total>=J*J
        if J==4:
            # 完整复跑 36j，除指定点外的柱点和常驻点已由上面的整列判据核实。
            pts,H,owner,deleted,E,Q,removed = [],[],[],[],[],[],[]
            for j,row in enumerate(losses):
                factor=K**(J-1-j)
                group=set()
                for i,time in row:
                    group.add(len(pts))
                    owner.append(len(H))
                    pts.append((cols[i],ys*factor))
                    H.append((walls[i],B*factor))
                    deleted.append(time)
                E.append(group)
                Q.append((2*scale,2*ys*factor))
                removed.append(1+max(deleted[i] for i in group))
            def audit(trees,slots,transfers,outs,b0):
                assert not outs
                tally = {node:len(ids) for node,ids in slots.items()}
                assert ancestor_pairs(trees,tally,set())==total
            result=replay(pts,H,owner,deleted,Q,removed,E,r,F(1,2),F(1,4),audit=audit)
            assert (result[0],result[2],result[-1])==(J*ell,J,L)
        stats.append((J,big[0],big[1],total))
    return stats


if __name__ == '__main__':
    a,b=check_intervals()
    print(f"固定斜率与实际三角形比对 {a} 次，一至三条标签最小公共迹比对 {b} 次。")
    for lam in (1,4):
        print(f"顶门系数 {lam} 的两簇、三簇实际最小交分别为 {cluster(2,64,lam)}、{cluster(3,32,lam)}。")
    n,p,m,e=check_charges()
    print(f"核验 {n} 批见证、{p} 个点对，其中 {m} 次有前后标签，{e} 次超过两倍交集上限。")
    slots,total,used=check_history()
    print(f"36j 的时间核验表中有 {slots} 个节点代表项，祖先公式计 {total} 对，选取覆盖点最多的一类后实际共用 {used} 对。")
    print(f"无跨份命中的最长链实例依次列出份数、根代表数、右孩子代表数、全部祖先费用：{check_disjoint_histories()}。")
