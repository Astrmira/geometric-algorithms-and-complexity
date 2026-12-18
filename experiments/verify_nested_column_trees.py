"""笔记 639–643。核对整列的嵌套、归还顺序、横向截短和真实四角高度。"""

from collections import Counter
from fractions import Fraction as Q
from functools import lru_cache
from itertools import product
from random import Random

from verify_histogram_cuttings import (
    LENGTH, bisections, cap, check, closed_contact, knots, make_roof, measure,
    ordered, runs, segment_hit, value
)


def nodes(widths):
    """每行指定连续列数。默认把延续到同一孩子的相邻行并成一项。"""
    return list(runs(widths))


def check_order(widths,tree,stats):
    m = len(widths)
    active = {(i,i+1,0,w) for i,w in enumerate(widths)}
    groups = Counter()
    depth = Counter()
    terminals = []
    actual = Counter()
    total = 0
    for a,b,d,t,ends,items in reversed(tree):
        check(b-a>=2 and len(items)>=2,"发现单格或多余的单项合并")
        check(all((u,v,0,t) in active for u,v in items),"孩子未归还相应区间")
        terminals.extend(ends)
        total += len(items)
        for i in range(d,t):
            actual.update((q,i) for q in range(a,b))
        for i,j,k,s in reversed(list(bisections(items))):
            if k is None:
                continue
            active.remove((i,k,0,t))
            active.remove((k,j,0,t))
            active.add((i,j,0,t))
            groups[k] += 1
            depth.update((t,r,s) for r in range(i,j+1))
        active.remove((a,b,0,t))
        if d:
            active.add((a,b,0,d))
        active.update((a,b,i,i+1) for i in range(d,t))
    check(total==m+len(tree)-1,"项数不守恒")
    check(Counter(terminals)==Counter(range(m)),"终止行有重有漏")
    check(groups==Counter(range(1,m)),"中间线未逐一撤去")
    check(max(depth.values())<=4,"同档读法重数超限")
    expected = Counter((i,j) for i,w in enumerate(widths) for j in range(w))
    check(actual==expected,"整列覆盖错误")
    check(Counter((r,i) for a,b,i,j in active for r in range(a,b) if j==i+1)==expected,"终态没有恰好覆盖所有整列")
    stats["列树"] += 1
    stats["蓝并"] += m-1
    stats["归还"] += len(tree)-1


def check_tree_geometry(widths,tree,rng,stats):
    slopes,roof = make_roof(rng)
    n = max(widths)
    grid = [Q(j,n) for j in range(n+1)]

    @lru_cache(None)
    def block(a,b,l,r):
        return cap(a,b,grid[l],grid[r],slopes,roof)

    probes = [tuple(Q(rng.randint(-65,65),6) for _ in range(2))+(Q(rng.randint(0,130),2),) for _ in range(28)]
    probes += [(Q(0),Q(0),Q(2*i+1,2)) for i in range(0,50,3)]

    def step(old,new):
        delta = sum(map(measure,old))-sum(map(measure,new))
        check(delta>=0,"取出体积为负")
        for h in old:
            for l in new:
                ordered(h,l,stats)
        stats["正体积操作"] += int(delta>0)
        return delta

    actual = Q(0)
    expected = sum(measure(block(i,i+1,0,w)) for i,w in enumerate(widths))
    for a,b,d,t,_,items in tree:
        for i,j,k,_ in bisections(items):
            if k is None:
                continue
            old = [block(i,k,0,t),block(k,j,0,t)]
            actual += step(old,[block(i,j,0,t)])
            for vs,_ in old:
                for h in probes:
                    if not closed_contact(h,vs):
                        continue
                    if any(closed_contact(h,(vs[u],vs[v])) for u,v in [(0,3),(1,2)]):
                        stats["真折线接触"] += 1
                    else:
                        check(closed_contact(h,vs[2:]),"未触蓝边且漏掉右侧")
                        stats["只读右侧"] += 1
        if d:
            actual += step([block(a,b,0,t)],[block(a,b,0,d),block(a,b,d,t)])
        for i in range(d,t):
            expected -= measure(block(a,b,i,i+1))
        for i,j,k,_ in bisections([(i,i+1) for i in range(d,t)]):
            if k is not None:
                actual += step([block(a,b,i,j)],[block(a,b,i,k),block(a,b,k,j)])
    check(actual==expected,"并后归还体积与逐列差额不符")
    stats["倾斜折线体积"] += 1


def check_moving_cut(rng,stats):
    slopes,roof = make_roof(rng)
    for i,j in [(2,11),(1,12),(3,10),(4,13)]:
        big = cap(i,j,Q(0),Q(1),slopes,roof)
        for loc in (Q(1,4),Q(1,2),Q(3,4)):
            small = cap(i,j,loc,Q(1),slopes,roof)
            ordered(big,small,stats)
            # 每条旧缝从一条真蓝线到另一条，检查整段都不低于旧弦。
            for y in (loc,(3*loc+1)/4,(loc+1)/2,Q(1)):
                u,v = (knots(k,y,slopes,roof) for k in (i,j))
                x0,x1 = [p[:2]+(p[2]-Q(1,100000),) for p in (u,v)]
                check(not segment_hit(x0,x1,roof,small),"截短后的闭层碰到原缝下方的边")
                stats["旧缝避边"] += 1
            # 缩短后的新红弦中点。若有严格高度差就取一小段已知只碰短块的竖线。
            v0,v1 = small[0][:2]
            m = tuple((x+y)/2 for x,y in zip(v0,v1))
            delta = min(value(h,m) for h,_ in big[1])-m[2]
            check(delta>=0,"缩短后红弦变高")
            if delta>0:
                x0,x1 = [m[:2]+(m[2]+delta*q,) for q in (Q(1,4),Q(3,4))]
                check(segment_hit(x0,x1,roof,small) and not segment_hit(x0,x1,roof,big),"截短后名单反例不符")
                stats["仅碰短块"] += 1


def main():
    rng = Random(20261218)
    stats = Counter()
    examples = []
    for m in range(2,10):
        for widths in product(range(1,5),repeat=m):
            tree = nodes(widths)
            if any(b-a<2 for a,b,*_ in tree):
                continue
            check_order(widths,tree,stats)
            if len(tree)>2 and rng.randrange(175)==0:
                examples.append((widths,tree))
    for widths in [(5,5,5,5),(1,3,5,5,3,1,6,6,2,2,2,1),(7,7,6,6,5,5,4,4,3,3,2,2,1,1)]:
        examples.append((widths,nodes(widths)))
    # 同宽但分成不同孩子的情况。它们可以共享一只对岸格。
    widths = (1,3,3,3,3,3,3,1)
    tree = [(0,8,0,1,(0,7),[(0,1),(1,3),(3,5),(5,7),(7,8)])]
    tree.extend((a,a+2,1,3,(a,a+1),[(a,a+1),(a+1,a+2)]) for a in (1,3,5))
    check_order(widths,tree,stats)
    examples.append((widths,tree))
    for w,tree in examples:
        check_tree_geometry(w,tree,rng,stats)
    for _ in range(15):
        check_moving_cut(rng,stats)
    for key in ("只读右侧","归还","仅碰短块","正体积操作"):
        check(stats[key]>0,"缺少有效用例"+key)
    print("列树、右弦和移动切口的有理数复算通过",dict(sorted(stats.items())))


if __name__=="__main__":
    main()
