"""笔记 644–650。核对移动侧、两端异岸见证及交集树的双向拆并。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random

from verify_histogram_cuttings import bisections
from verify_marked_columns_and_old_sides import (
    LENGTH, above, cap, check, closed_contact, knots, make_roof
)


def profiles(height,lo=0):
    """每列可留空格，也可用一道蓝缝隔开紧邻的两条长列。"""
    if lo>=height:
        yield ()
        return
    yield from profiles(height,lo+1)
    for j in range(lo+2,height+1):
        for tail in profiles(height,j):
            yield ((lo,j),)+tail


def interval(a):
    l,r = min(a),max(a)+1
    check(len(a)==r-l,"路径或区间断开")
    return l,r


def geometry(cols):
    cells = {(x,y):(x,l,r) for x,vs in enumerate(cols) for l,r in vs for y in range(l,r)}
    graph = {d:set() for d in set(cells.values())}
    rows = {}
    for (x,y),d in sorted(cells.items()):
        left = cells.get((x-1,y))
        if left is None:
            rows[x,y] = (x,y)
        else:
            graph[d].add(left)
            graph[left].add(d)
            rows[x,y] = rows[x-1,y]
    if sum(map(len,graph.values()))!=2*(len(graph)-1):
        return None
    stack = [next(iter(graph))]
    seen = set()
    while stack:
        d = stack.pop()
        if d not in seen:
            seen.add(d)
            stack.extend(graph[d]-seen)
    if len(seen)!=len(graph):
        return None
    data = {d:frozenset(rows[d[0],y] for y in range(d[1],d[2])) for d in sorted(graph)}
    return cells,data,graph


def crosses(x,y):
    return bool(x&y and x-y and y-x)


def new_classes(sets,stats):
    local = all(not crosses(x&d,y&d) for d in sets for x,y in combinations(sets,2))
    domino = False
    for x,y,z in combinations(sets,3):
        if x&y&z and sum(bool((a&b)-c) for a,b,c in ((x,y,z),(x,z,y),(y,z,x)))>=2:
            domino = True
            break
    check(local!=domino,"诱导多米诺与交叠条件不等价")
    if local:
        stats["单列层流"] += 1
        if any(crosses(x,y) for x,y in combinations(sets,2)):
            stats["超出全局层流"] += 1
    else:
        stats["出现多米诺"] += 1
    return local


def investigate(data,stats,rng,all_roots=False):
    cells,labels,graph = data
    stats["接触树"] += 1
    sets = sorted(set(labels.values()),key=lambda x:(len(x),sorted(x)))
    if not new_classes(sets,stats):
        return
    # 从原集合逐个加入，直接建立所有非空交集。
    fam = set()
    for x in sets:
        fam.update({x&y for y in fam if x&y})
        fam.add(x)
    rows = frozenset.union(*sets)
    fam.update(frozenset((x,)) for x in rows)
    F = sorted(fam,key=lambda x:(len(x),sorted(x)))
    ch,pa = {x:[] for x in F},{x:[] for x in F}
    for u,v in combinations(F,2):
        if u<v and not any(u<z<v for z in F):
            ch[v].append(u)
            pa[u].append(v)
    check(sum(map(len,ch.values()))==len(F)-1,"覆盖图边数错误")
    C = {i:frozenset(d for d,rs in labels.items() if i<=rs) for i in F}
    box = {}
    for i in F:
        x,y = {a[0] for a in C[i]},{a[1] for a in i}
        check(len(x)==len(C[i]) and len(y)==len(i),"同一矩形内的行列重复")
        box[i] = interval(x)+interval(y)
        if len(pa[i])>=2:
            stats["多父节点"] += 1
    stats["交集树节点"] += len(F)

    def recorded(x,y):
        # 红侧任一岸在此处终止，空邻居对应外露单格列。
        return any(cells.get((j,y-1))!=cells.get((j,y)) or (j,y) not in cells for j in (x-1,x))

    def choices(z,w):
        a,b = z
        if w is None or z==w:
            return (a,b)
        return tuple(x for x,y in zip(z,w) if x!=y)

    def orient(root):
        pred = {root:None}
        stack = [root]
        while stack:
            x = stack.pop()
            for y in pa[x]+ch[x]:
                if y==pred[x]:
                    continue
                check(y not in pred,"覆盖图有环")
                pred[y] = x
                stack.append(y)
        check(len(pred)==len(F),"覆盖图不连通")
        red,blue = Counter(),Counter()
        for i in F:
            l,r,a,b = box[i]
            p = pred[i]
            old = box[p] if p is not None else None
            if len(i)>1:
                # 两端都可选时同时登记两种可能，检验任意择端仍不冲突。
                for x in choices((l,r),old[:2] if old else None):
                    red.update((x,y,x==l) for y in range(a,b))
            if len(pa[i])+sum(labels[d]==i for d in C[i])>1:
                for y in choices((a,b),old[2:] if old else None):
                    blue.update((x,y,y==a) for x in range(l,r))
        check(max(red.values(),default=0)<=1,"选出的红主侧复用单位")
        check(max(blue.values(),default=0)<=1,"选出的蓝主侧复用单位")
        stats["定根方式"] += 1

    for root in F if all_roots else (rng.choice(F),):
        orient(root)
    active = {box[i] for i in F if len(i)==1}
    final = set()
    visited = Counter()
    count = [0,0]
    for i in F:
        l,r,a,b = box[i]
        children = sorted(box[j][2:] for j in ch[i])
        if len(i)>1:
            check(len(children)>=2,"非单行的孩子数错误")
            for u,v,k,_ in reversed(list(bisections(children))):
                if k is None:
                    continue
                check(all(recorded(x,y) for x in (l,r) for y in (u,v,k)),"缺少蓝并记录")
                active.remove((l,r,u,k))
                active.remove((l,r,k,v))
                active.add((l,r,u,v))
                count[0] += 1
        pieces = sorted([box[j][:2] for j in pa[i]]+[(d[0],d[0]+1) for d in C[i] if labels[d]==i])
        for u,v,k,_ in bisections(pieces):
            if k is None:
                continue
            check(all(recorded(x,y) for x in (u,v,k) for y in (a,b)),"缺少红拆记录")
            left,right = cells[k-1,a],cells[k,a]
            check(labels[left]&labels[right]==i,"中间接触与当前交集不一致")
            check(min(left[2],right[2])==b and max(left[1],right[1])==a,"没有真实列端作证")
            visited[left,right] += 1
            active.remove((u,v,a,b))
            active.update(((u,k,a,b),(k,v,a,b)))
            count[1] += 1
        for d in C[i]:
            if labels[d]==i:
                t = (d[0],d[0]+1,a,b)
                active.remove(t)
                final.add(t)
    check(not active and final=={(x,x+1,u,v) for x,u,v in labels},"终态分块错误")
    check(visited==Counter((d,e) for d in graph for e in graph[d] if d[0]<e[0]),"接触未逐一分割")
    check(count==[len(rows)-1,len(labels)-1],"拆并次数不守恒")
    stats["蓝并"] += count[0]
    stats["红拆"] += count[1]


def check_cut(stats):
    """真高取两个仿射式的较小者。沿斜缝高度严格低于旧红弦。"""
    for slope in (Q(1,4),Q(1,2),Q(3,4)):
        for l,r in combinations([Q(i,8) for i in range(1,8)],2):
            for delta in [Q(1,z) for z in (25,100,800)]:
                for t in [Q(i,16) for i in range(1,16)]:
                    # 新块为 [t,1]×[0,1]，新壳除以斜率是 min(y,x-t+t*y)。
                    # 旧缝从 (l,0) 到 (r,1)，边高为 slope*r*y-delta。
                    line = lambda y:l+(r-l)*y
                    edge = lambda y:slope*r*y-delta
                    cap0 = lambda y:slope*min(y,line(y))
                    cap1 = lambda y:slope*min(y,line(y)-t+t*y)
                    ceiling = lambda y:min(y,1-y+slope*line(y))
                    check(all(edge(y)<cap0(y)<=ceiling(y) for y in (Q(0),Q(1))),"旧闭层没有避边")
                    if r<t:
                        continue
                    start = max(Q(0),(t-l)/(r-l))
                    # 由仿射表达式分别判断两个半空间，再与切口检验对照。
                    hit = any(edge(y)>=cap1(y) for y in (start,Q(1)))
                    wall = l<=t<=r and edge(start)>=slope*t*start
                    check(hit==wall,"短块接触没有经过移动面板")
                    stats["斜缝测试"] += 1
                    stats["实际穿过面板"] += int(hit)


def check_sides(stats,rng):
    for _ in range(12):
        a,s = make_roof(rng)
        for i,j in combinations(range(1,LENGTH),2):
            vs = cap(i,j,Q(0),Q(1),a,s)[0]
            for _ in range(13):
                g = tuple(Q(rng.randint(-45,45),4) for _ in range(2))+(Q(rng.randint(-20,130),2),)
                if not closed_contact(g,vs) or any(closed_contact(g,(vs[u],vs[v])) for u,v in ((0,3),(1,2))):
                    continue
                negative = i if above(g,vs[0])<0 else j
                end = LENGTH if negative==i else 0
                for y in (Q(0),Q(1)):
                    points = [knots(k,y,a,s) for k in (negative,end)]
                    check(closed_contact(g,points),"负号端的延长弦没有见证")
                    stats["异岸延长"] += 1


def check_balance(stats):
    for n in range(2,7):
        for items in product(range(1,5),repeat=n):
            p = Q(0)
            for h in items:
                m = Q(1,2*n)+Q(h,2*sum(items))
                level = 0
                while 2*m*(1<<level)<1:
                    level += 1
                level += 2
                while m*(1<<(level-1))>=2:
                    level -= 1
                check(2<=m*(1<<level)<4,"网格尺度错误")
                z = -int((-p*(1<<level))//1)
                check(p<=Q(z,1<<level) and Q(z+1,1<<level)<=p+m,"二进区间未纳入")
                check((1<<level)<=8*n and h*(1<<level)<=8*sum(items),"深度超过两种界限")
                p += m
                stats["二进项"] += 1
            check(p==1,"分配质量不守恒")


def main():
    rng = Random(20261219)
    stats = Counter()
    check_balance(stats)
    check_cut(stats)
    check_sides(stats,rng)
    for height,width in ((4,4),(5,3),(6,3)):
        P = [x for x in profiles(height) if x]
        for cols in product(P,repeat=width):
            data = geometry(cols)
            if data:
                investigate(data,stats,rng,True)
    for _ in range(3200):
        cols = []
        for j in range(rng.randrange(2,14)):
            l = rng.randrange(5)
            r = rng.randrange(7,11)
            cols.append(((l,r),))
        investigate(geometry(cols),stats,rng)
    for k in ("异岸延长","实际穿过面板","多父节点","超出全局层流","出现多米诺"):
        check(stats[k]>0,"缺少正例"+k)
    print("交集树、两岸和斜缝的精确复算通过",dict(sorted(stats.items())))


if __name__=="__main__":
    main()
