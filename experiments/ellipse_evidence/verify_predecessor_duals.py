"""精确核对双前驱分区、公共区间树、正误收对偶和随机取整中的行不等式。"""

from fractions import Fraction as F
from itertools import permutations, product
from random import Random

from certify_curtain_lp import rational_pool_fixture
from verify_curtain_runs import inside, gates
from verify_median_gap import build_dispersed


def decomposition(perm):
    """返回最小允许分裂度及一棵实现树；节点由左闭右开墙秩区间表示。"""
    n = len(perm)
    valid = [(i,i+k) for k in range(2,n+1) for i in range(n-k+1)
             if max(perm[i:i+k])-min(perm[i:i+k])+1==k]
    for bound in range(2,max(2,n)+1):
        kids = {(i,i+1):() for i in range(n)}
        for i,j in valid:
            paths = {i:()}
            for k in range(i,j):
                if k not in paths or len(paths[k])>=bound:
                    continue
                for l in range(k+1,j+1):
                    if (k,l) not in kids:
                        continue
                    seq = paths[k]+((k,l),)
                    if l not in paths or len(paths[l])>len(seq):
                        paths[l] = seq
            if j in paths:
                kids[i,j] = paths[j]
        if (0,n) in kids:
            tree = {}
            def collect(node):
                tree[node] = kids[node]
                for ch in tree[node]:
                    collect(ch)
            collect((0,n))
            return bound,tree
    raise ValueError('没有找到平凡根分解。')


def node_box(node,perm):
    i,j = node
    return (i,j-1,min(perm[i:j]),max(perm[i:j]))


def contains(R,s,t):
    return R[0]<=s<=R[1] and R[2]<=t<=R[3]


def overlaps(A,B):
    return max(A[0],B[0])<=min(A[1],B[1]) and max(A[2],B[2])<=min(A[3],B[3])


def tree_check(perm, geometry=None):
    n = len(perm)
    bound,tree = decomposition(perm)
    root = (0,n)
    boxes = {node:node_box(node,perm) for node in tree}
    heavy = {N:max(C,key=lambda e:e[1]-e[0]) for N,C in tree.items() if C}
    pred = [[i for i in range(j) if perm[i]<perm[j]] for j in range(n)]
    info,groups = [],{}
    for j,D in enumerate(pred):
        A = max(D,default=-1)
        B = max(D,key=lambda i:perm[i],default=-1)
        center = (B+1,A,(perm[A]+1) if A>=0 else 0,perm[B] if B>=0 else -1)
        N = root
        group = None
        while tree[N]:
            ch = next(v for v in tree[N] if v[0]<=j<v[1])
            earlier = [v for v in tree[N] if v[1]<=ch[0] and boxes[v][3]<boxes[ch][2]]
            if earlier:
                group = (N,ch)
            N = ch
        assert (group is None)==(not D)
        if group is not None:
            N,ch = group
            if group not in groups:
                groups[group] = [center,[]]
            assert groups[group][0]==center
            groups[group][1].append(j)
            assert N[0]<=A<ch[0] and N[0]<=B<ch[0]
        info.append((A,B,center,group))
    bynode = {}
    for group in groups:
        bynode.setdefault(group[0],[]).append(group)
    extra = {}
    path_id = {}
    for start in set(tree)-set(heavy.values()):
        N = start
        active = []
        while True:
            path_id[N] = start
            if N not in heavy:
                break
            h = heavy[N]
            eligible = [g for g in bynode.get(N,[]) if h[1]<=g[1][0] and boxes[h][3]<boxes[g[1]][2]]
            for g in bynode.get(N,[]):
                if overlaps(groups[g][0],boxes[h]):
                    assert g in eligible
            if eligible:
                active.append((N,eligible))
            N = h
        for (_,gs),(V,vs) in zip(active,active[1:]):
            anchor = groups[vs[0]][1][0]
            for g in gs:
                extra[g] = (boxes[heavy[V]],anchor)
                assert all(anchor in pred[q] for q in groups[g][1])
    # 秩网格包含所有可能的两道门限组合，边界秩也逐个覆盖。
    byheight = sorted(range(n),key=perm.__getitem__)
    central_kept = excised = total = 0
    for s,t in product(range(n+1),repeat=2):
        firstx = next((i for i in range(s,n) if perm[i]<t),n)
        firsty = next((k for k in range(t,n) if byheight[k]<s),n)
        path_visits = {}
        for g,(C,labels) in groups.items():
            if not contains(C,s,t):
                continue
            assert all(s<=q and t<=perm[q] for q in labels)
            if g in extra and contains(extra[g][0],s,t):
                v = extra[g][1]
                assert s<=v and t<=perm[v]
                excised += 1
                continue
            path = path_id[g[0]]
            path_visits[path] = path_visits.get(path,0)+1
        assert len(path_visits)<=n.bit_length()
        assert max(path_visits.values(),default=0)<=2*bound
        for q,(A,B,C,g) in enumerate(info):
            if q<s or perm[q]<t:
                continue
            if any(i>=s and perm[i]>=t for i in (A,B) if i>=0):
                continue
            total += 1
            if s>A:
                assert s<=q<firstx
            elif t>(perm[B] if B>=0 else -1):
                assert t<=perm[q]<firsty
            else:
                assert g is not None and contains(C,s,t)
                central_kept += 1
    if geometry is not None:
        points,labels,horn = geometry
        actual = [{p for p in points if inside(p,T,horn)} for T in labels]
        budget = max((len(S&T) for j,S in enumerate(actual) for T in actual[:j]),default=0)
        outcomes = [0]*5
        for j,S in enumerate(actual):
            A,B,C,g = info[j]
            removed = 0
            for p in S:
                x,y = p
                s = next(i for i,(a,b) in enumerate(labels) if a>x)
                t = next(k for k,i in enumerate(byheight) if gates(p,labels[i],horn)[1])
                if any(s<=v and t<=perm[v] for v in (A,B) if v>=0):
                    assert any(p in actual[v] for v in (A,B) if v>=0)
                    outcomes[0] += 1
                    removed += 1
                elif s>A:
                    outcomes[1] += 1
                elif t>(perm[B] if B>=0 else -1):
                    outcomes[2] += 1
                else:
                    assert contains(C,s,t)
                    if g in extra and contains(extra[g][0],s,t):
                        assert p in actual[extra[g][1]]
                        removed += 1
                        outcomes[3] += 1
                    else:
                        outcomes[4] += 1
            assert removed<=3*budget
        return bound,total,central_kept,excised,outcomes
    return bound,total,central_kept,excised


def row_cost(row,prices,lam):
    off,on = F(0),F(1)
    for sign,u in zip(row,prices):
        off,on = min(off,on)+(u if sign=='+' else 0),min(on,off+1)+(lam if sign=='-' else 0)
    return min(off,on)


def gap_cost(row,selected,z):
    selected = [i for i in selected if row[i]=='+']
    return int(bool(selected))+sum(min(1,z*row[i+1:j].count('-'))
                                   for i,j in zip(selected,selected[1:]))


def solve_rows(points,labels):
    return [''.join('+' if inside(p,T,True) else '-' if gates(p,T,True)[2] else '*'
                    for T in labels) for p in points]


def dual_value(rows, h, E, prices, lam):
    sizes = [sum(row[i]=='+' for row in rows) for i in range(len(prices))]
    return sum(row_cost(row,prices,lam) for row in rows)-sum(
        u*(d-h) for u,d in zip(prices,sizes))-lam*E


def check_rounding():
    rng = Random(3606)
    count = 0
    for _ in range(180):
        length = rng.randrange(2,8)
        row = ''.join(rng.choice('+-*') for _ in range(length))
        prices = [F(rng.randrange(9),8) for _ in row]
        lam = F(rng.randrange(81),80)
        cost = row_cost(row,prices,lam)
        raw = []
        for choice in product((0,1),repeat=length):
            starts = sum(v and (i==0 or not choice[i-1]) for i,v in enumerate(choice))
            raw.append(starts+sum(u for i,u in enumerate(prices) if row[i]=='+' and not choice[i])
                       +lam*sum(row[i]=='-' and v for i,v in enumerate(choice)))
        assert cost==min(raw)
        z = min(F(1),10*lam)
        ex = 0
        for mask in product((0,1),repeat=length):
            A = [i for i,v in enumerate(mask) if v]
            prob = F(1)
            for bit,u in zip(mask,prices):
                prob *= u/4 if bit else 1-u/4
            value = gap_cost(row,A,z)
            assert value==row_cost(row,mask,z)
            ex += prob*value
        assert 5*ex>=cost
        count += 1
    return count


def center_counts(points,labels,horn=True):
    """分别统计中心框内的数据量及本组实际命中的去重点数。"""
    n = len(labels)
    ids = sorted(range(n),key=lambda i:(labels[i][1],labels[i][0],i))
    hy = {i:k for k,i in enumerate(ids)}
    ranks = {p:(next((i for i,T in enumerate(labels) if T[0]>p[0]),n),
                next((k for k,i in enumerate(ids) if gates(p,labels[i],horn)[1]),n)) for p in points}
    groups = {}
    previous = {}
    for j in range(n):
        D = [i for i in range(j) if hy[i]<hy[j]]
        if not D:
            continue
        A,B = max(D),max(D,key=hy.get)
        previous[j] = (A,B)
        if A!=B:
            groups.setdefault((B+1,A,hy[A]+1,hy[B]),[]).append(j)
    raw = used = 0
    for box,js in groups.items():
        local = [p for p,st in ranks.items() if contains(box,*st)]
        raw += len(local)
        used += sum(any(inside(p,labels[j],horn) for j in js) for p in local)
    return previous,groups,raw,used,ranks


def check_center_obstruction(J,r):
    D = F(1,1024*J)
    ys = [D*F(8)**(-t) for t in range(1,r+1)]
    zeta = ys[-1]/128
    h = zeta/128
    family = [('V',0,F(1),F(1))]
    for j in range(1,J+1):
        a = F(13,8)+F(j,16*J)
        family.extend([('M',j,F(5,4)+F(j,16*J),F(1,2)),
                       ('T',j,a,2+F(J-j+1,J+1)),('U',j,a-zeta,h)])
    family.sort(key=lambda desc:desc[2])
    labels = [(a,4*cap) for _,_,a,cap in family]
    own = []
    for kind,j,a,cap in family:
        s = 4*cap/a
        levels = [v*h for v in ys] if kind=='U' else ys
        trace = {(a-y/(2*s),y) for y in levels}
        intervals = sorted((a-y/s,x) for x,y in trace)
        assert all(R<=L for (_,R),(L,_) in zip(intervals,intervals[1:]))
        own.append(trace)
    points = set.union(*own)
    assert len(points)==(3*J+1)*r
    assert all(S=={p for p in points if inside(p,T,True)} for S,T in zip(own,labels))
    prior,groups,raw,used,st = center_counts(points,labels)
    mid = set.union(*(S for (kind,_,_,_),S in zip(family,own) if kind=='M'))
    for j,(kind,idx,_,_) in enumerate(family):
        if kind!='T':
            continue
        A,B = prior[j]
        assert family[A][:2]==('U',idx) and family[B][0]=='V'
        box = next(C for C,js in groups.items() if j in js)
        assert all(contains(box,*st[p]) for p in mid|own[j])
        for p in own[j]:
            s,t = st[p]
            assert not gates(p,labels[s],True)[1]
            bycap = sorted(range(len(labels)),key=lambda i:(labels[i][1],labels[i][0],i))
            assert not gates(p,labels[bycap[t]],True)[0]
    assert raw>=J*J*r and used<=len(points)
    return len(points),len(labels),raw,used


def geom_check(points,labels,horn=True):
    labels = sorted(labels)
    horder = sorted(range(len(labels)),key=lambda i:(labels[i][1],labels[i][0],i))
    perm = tuple(horder.index(i) for i in range(len(labels)))
    return tree_check(perm,(points,labels,horn))


if __name__=='__main__':
    totals = [0]*3
    nperm = 0
    sep = [0]*7
    for size in range(1,7):
        for perm in permutations(range(size)):
            b,*counts = tree_check(perm)
            sep[size] += b==2
            if size==4:
                assert (b==4)==(perm in ((1,3,0,2),(2,0,3,1)))
            totals = [a+b for a,b in zip(totals,counts)]
            nperm += 1
    assert sep[1:]==[1,2,6,22,90,394]
    rng = Random(3607)
    stress = [list(range(26)),list(range(25,-1,-1))]
    for _ in range(15):
        p = list(range(15))
        rng.shuffle(p)
        stress.append(p)
    # 构造多层直和与斜和交替的深树，强制出现可删的内部带。
    perm = [1,0]
    for i in range(16):
        k = len(perm)
        perm = perm+[k+1,k] if i%2==0 else [v+2 for v in perm]+[1,0]
    stress.append(perm)
    for p in stress:
        b,*counts = tree_check(p)
        totals = [a+b for a,b in zip(totals,counts)]
    assert all(totals)
    print(f'公共区间树与双前驱通过，穷举 {nperm} 个排列，另查 {len(stress)} 个排列；'
          f'秩网格计数（存留关联、中心关联、额外删除框命中）为 {totals}。')
    print(f'软费用对偶与随机取整期望通过，{check_rounding()} 行，使用有理数逐子集求期望。')
    points,horns,_ = build_dispersed()
    labels = sorted([(a,4*h) for a,h in horns])
    rows = solve_rows(points,labels)
    for E,lam,wanted in ((0,F(1),F(143)),(4,F(1,3),F(422,3)),(28,F(0),F(136))):
        val = dual_value(rows,16,E,[F(1)]*9,lam)
        assert val==wanted
        print(f'分散构造总预算 {E} 的软费用对偶为 {val}。')
    for name,pts,ts,horn in [('分散尖角',points,labels,True),
                             ('有理底池',*rational_pool_fixture(),True),
                             ('完整开三角形',*rational_pool_fixture(),False)]:
        print(f'{name} 的最小分裂度与分类计数为 {geom_check(pts,ts,horn)}。')
        _,_,raw,used,_ = center_counts(pts,sorted(ts),horn)
        print(f'{name} 合并相同中心框后的全框与实际命中点数为 {raw}、{used}。')
    for J,r in ((3,8),(8,8),(16,8)):
        print(f'中心框反例通过（数据量、代表数、全框总量、实际命中总量）{check_center_obstruction(J,r)}。')
