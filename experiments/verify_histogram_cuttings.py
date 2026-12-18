"""笔记 630–638。用整数和有理数核对阶梯树、止列见证、竖侧和前缀。"""

from collections import Counter
from fractions import Fraction as Q
from functools import lru_cache
from itertools import product
from random import Random

from verify_local_cuttings import check
from verify_marked_columns_and_old_sides import (
    LENGTH, at, cap, closed_contact, common_part, edges, knots, make_roof, value
)


def runs(h, left=0, right=None, d=0):
    """逐层直接从列高读取终止位置和继续项。"""
    if right is None:
        right = len(h)
    t = min(h[left:right])
    ends = tuple(i for i in range(left,right) if h[i]==t)
    items = []
    start = left
    for i in ends:
        if start<i:
            items.append((start,i))
        items.append((i,i+1))
        start = i+1
    if start<right:
        items.append((start,right))
    yield left,right,d,t,ends,items
    for i,j in items:
        if h[i]>t:
            yield from runs(h,i,j,t)


def bisections(items):
    a,b = items[0][0],items[-1][-1]
    d = len(items)
    if d==1:
        yield a,b,None,0
        return
    m = d//2
    yield a,b,items[m][0],d.bit_length()-1
    yield from bisections(items[:m])
    yield from bisections(items[m:])


def check_tree(h,stats):
    """与逐行读出所有极大连续段的结果对照。"""
    h0 = (0,)+h+(0,)
    expected = set()
    for t in range(1,max(h)+1):
        starts = [i for i in range(len(h)) if h0[i]<t<=h0[i+1]]
        stops = [i for i in range(1,len(h)+1) if h0[i+1]<t<=h0[i]]
        expected.update((i,j,t) for i,j in zip(starts,stops))
    observed = Counter()
    freq = Counter()
    ends = Counter()
    for a,b,d,t,E,items in runs(h):
        check(d<t and h0[a]<=d and h0[b+1]<=d,"外侧仍有活动的相邻列")
        check(len(items)<=2*len(E)+1,"止列数不够")
        observed.update((a,b,q) for q in range(d+1,t+1))
        ends.update(E)
        blocks = list(bisections(items))
        check(len(blocks)<=5*len(E),"二分块数超过止列预算")
        for l,r,k,j in blocks:
            for pos in (l,r,k):
                check(pos is None or pos in (a,b) or pos-1 in E or pos in E,"内部拆线没有止列")
            freq.update((t,x,j) for x in range(l,r+1))
        stats["项与二分块"] += len(items)+len(blocks)
    check(max(freq.values())<=4,"同档区间重数错误")
    check(ends==Counter(range(len(h))),"终止列没有逐一对应")
    check(observed==Counter(expected),"极大行未逐一登记")
    stats["阶梯形"] += 1
    stats["新行"] += len(observed)


def measure(piece):
    """四角图下的有向积分乘六。"""
    _,pieces = piece
    total = Q(0)
    for h,poly in pieces:
        (x,y) = poly[0]
        for j in range(1,len(poly)-1):
            u,v = poly[j]
            s,t = poly[j+1]
            total += ((u-x)*(t-y)-(v-y)*(s-x))*sum(value(h,z) for z in (poly[0],poly[j],poly[j+1]))
    return total


def ordered(high,low,stats):
    """在两份剖分的公共凸片顶点上逐个检验。"""
    for u,p in high[1]:
        for b,q in low[1]:
            for v in common_part(p,q):
                check(value(u,v)>=value(b,v),"上图没有盖住下图")
                stats["共同片顶点"] += 1


def segment_hit(x,y,roof,piece):
    """求闭线段是否进入从四角上壳到真实屋面的闭体，允许端点或单点接触。"""
    def feasible(G):
        lo,hi = Q(0),Q(1)
        for a,b in G:
            if a<0 and b<0:
                return False
            if a<0:
                lo = max(lo,-a/(b-a))
            if b<0:
                hi = min(hi,a/(a-b))
        return lo<=hi

    top = [(value(k,x)-x[2],value(k,y)-y[2]) for k in roof]
    for h,poly in piece[1]:
        tests = [(x[2]-value(h,x),y[2]-value(h,y))]
        for (s,t),(u,v) in edges(poly):
            tests.append(tuple((u-s)*(p[1]-t)-(v-t)*(p[0]-s) for p in (x,y)))
        if feasible(top+tests):
            return True
    return False


def check_geometry(h,rng,stats):
    a,s = make_roof(rng)
    width = len(h)
    grid = [Q(i,width) for i in range(width+1)]

    @lru_cache(None)
    def block(i,j,start,t):
        return cap(start,t,grid[i],grid[j],a,s)

    def integral(i,j,start,t):
        return measure(block(i,j,start,t))

    expected = sum(integral(i,i+1,j,j+1) for i,t in enumerate(h) for j in range(t))
    expected -= sum(integral(i,i+1,0,t) for i,t in enumerate(h))
    removed = Q(0)
    planes = [(Q(rng.randint(-80,80),6),Q(rng.randint(-80,80),5),Q(rng.randint(-60,300),5)) for _ in range(48)]
    for l,r,d,t,E,items in runs(h):
        root = block(l,r,0,t)
        old = integral(l,r,0,d) if d else 0
        if d:
            ordered(block(l,r,0,d),root,stats)
        for row in range(d,t):
            old += integral(l,r,row,row+1)
            ordered(block(l,r,row,row+1),root,stats)
        delta = old-measure(root)
        check(delta>=0,"合并取出体为负")
        removed += delta
        for y,e in [(l,h[l-1] if l else 0),(r,h[r] if r<width else 0)]:
            for k in sorted({0,d,e,t}):
                x = at(k,grid[y],a)
                u = knots(k,grid[y],a,s)[2]
                chord = lambda z:min(value(hh,x) for hh,_ in block(l,r,0,z)[1])
                top = chord(d) if k<d else u
                other = chord(e) if k<e else u
                check(other>=top>=chord(t),"对岸未封闭取出层")
                stats["竖侧端点"] += 1
        corners = root[0]
        for g in planes:
            if not closed_contact(g,corners):
                continue
            if any(closed_contact(g,(corners[i],corners[j])) for i,j in ((0,3),(1,2))):
                stats["蓝边见证"] += 1
            else:
                for i in E:
                    check(closed_contact(g,block(i,i+1,0,t)[0]),"横贯截面漏掉止列")
                    stats["止列见证"] += 1
        for i,j,k,_ in bisections(items):
            if k is None:
                continue
            parent = block(i,j,0,t)
            for u,v in [(i,k),(k,j)]:
                ordered(parent,block(u,v,0,t),stats)
            delta = measure(parent)-integral(i,k,0,t)-integral(k,j,0,t)
            check(delta>=0,"拆分取出体为负")
            stats["正体积拆分"] += int(delta>0)
            removed += delta
    check(expected==removed,"拆并体积之和与逐列真实余层不同")
    stats["倾斜折线体积恒等式"] += 1
    for t in range(2,LENGTH):
        ordered(block(0,width,0,t),block(0,width,0,t+1),stats)
    for _ in range(18):
        x,y = [(Q(rng.randrange(-5,75),5),Q(rng.randrange(-4,13),9),Q(rng.randrange(-5,64))) for _ in range(2)]
        hits = [segment_hit(x,y,s,block(0,width,0,t)) for t in range(2,LENGTH+1)]
        check(hits==sorted(hits),"真实原边接触名单没有嵌套")
        stats["前缀原边"] += 1
        stats["由空转非空"] += int(any(hits) and not all(hits))


def main():
    stats = Counter()
    rng = Random(20261218)
    for w in range(1,7):
        for h in product(range(2,7),repeat=w):
            check_tree(h,stats)
    cases = [tuple(range(2,15)),(14,3,12,2,6,5,14,5,10),(4,)*12]
    cases += [tuple(rng.randrange(2,LENGTH+1) for _ in range(rng.randint(2,12))) for _ in range(18)]
    for h in cases:
        check_geometry(h,rng,stats)
    for key in ("止列见证","正体积拆分","由空转非空"):
        check(stats[key]>0,"缺少有效用例"+key)
    print("阶梯形、止列和前缀的精确复算通过",dict(sorted(stats.items())))


if __name__=="__main__":
    main()
