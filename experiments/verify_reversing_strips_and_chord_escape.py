"""笔记 673–680。独立计算行端、折返幅度与截短量，按整数格和有理数直弦交点核对。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, pairwise, product
from random import Random

from verify_local_cuttings import check


def hit(p,q):
    return max(p[0],q[0])<min(p[1],q[1])


def strips(seq):
    out = []
    for a,b in seq:
        if b-a<2:
            if out:
                yield out
            out = []
        else:
            if out and not hit(out[-1],(a,b)):
                yield out
                out = []
            if not out or out[-1]!=(a,b):
                out.append((a,b))
    if out:
        yield out


def defect(path):
    """直接用原列三元组，求有公共行的每段上最小允许突起量。"""
    k = 0
    for i,(a,b) in enumerate(path):
        lo,hi,c,d = a,b,a,b
        for u,v in path[i+1:]:
            lo,hi = max(lo,u),min(hi,v)
            if lo>=hi:
                break
            c,d = min(c,u),max(d,v)
            k = max(k,d-max(b,v),min(a,u)-c)
    return k


def compressed(path,k):
    i = 0
    pieces = []
    while i<len(path):
        j = i+1
        a,b = path[i]
        c,d = a,b
        while j<len(path):
            u,v = path[j]
            if max(a,u)-min(c,u)>k or max(d,v)-min(b,v)>k:
                break
            a,b,c,d = max(a,u),min(b,v),min(c,u),max(d,v)
            j += 1
        for u,v in path[i:j]:
            check(0<=a-u<=k and 0<=v-b<=k,"公共带所需的两头截短量越界")
        pieces.append((a,b))
        i = j
    return list(strips(pieces))


def rows(path):
    whole = {}
    for i,(a,b) in enumerate(path):
        for y in range(a,b):
            if (i,y) in whole:
                continue
            j = i+1
            while j<len(path) and path[j][0]<=y<path[j][1]:
                j += 1
            for x in range(i,j):
                whole[x,y] = (i,j,y)
    return whole


def ends(path,spans,full):
    """由每个位置分别向左右走，独立取最有利的一头。"""
    best = 0
    for l,r,y in set(spans.values()):
        if not full and r-l>16:
            tested = [l,(l+r)//2,r-1]
        else:
            tested = range(l,r)
        for i in tested:
            up = max(min(b for a,b in path[l:i+1]),min(b for a,b in path[i:r]))
            dn = min(max(a for a,b in path[l:i+1]),max(a for a,b in path[i:r]))
            best = max(best,path[i][1]-up,dn-path[i][0])
    return best


def budgets(path):
    h = [b-a for a,b in path]
    L = [h[0]]+[1+abs(c-a)+abs(d-b) for (a,b),(c,d) in pairwise(path)]+[h[-1]]
    return h,L


def packing(path,k,stats,short):
    for new in compressed(path,k):
        h,L = budgets(new)
        near = defect(new)
        check(near<=2*k,"截短后的局部突起翻倍界失效")
        spans = rows(new)
        if short:
            check(ends(new,spans,True)==near,"截短后的最小退回量不一致")
        d = [min(x,y) for x,y in zip(h,L)]
        paid = Counter()
        common = [set() for _ in new]
        for (i,y),mark in spans.items():
            common[i].add(mark)
            paid[mark] += Q(d[i],h[i])
        for i,x in enumerate(h):
            charge = sum(d[j] for j,v in enumerate(h) if v<=x and common[i]&common[j])
            check(charge<=240*(k+1)**2*x,"较矮相交块的跳幅之和过大")
        square = sum(z*z for z in paid.values())
        check(square<=480*(k+1)**2*sum(d),"平方和复算超界")
        stats["截后分支"] += 1


def contacts(stats):
    """在同一条高列对岸枚举九列以内的连续并，包含向两头越过的情形。"""
    for m in range(1,12):
        for seq in product((1,3),repeat=m):
            x = [-1]
            for h in seq:
                x.append(x[-1]+h)
            big = (0,x[-1]-1)
            H = big[1]
            if H<2:
                continue
            candidates = [(u,v) for i,u in enumerate(x)
                          for v in x[i+1:i+10] if v-u>=2 and hit(big,(u,v))]
            value = sum(min(H,v-u) for u,v in candidates)
            check(value<=135*H,"候选列总权超出按位置计的上限")
            for u,v in candidates:
                h = v-u
                w = Q(min(H,h),H)
                check(w/h==Q(1,max(H,h)),"另一岸质量和高度归一式不符")
                stats["带权候选"] += 1
                stats["严格包含"] += int(0<u<v<H)
            stats["小表"] += 1


def groups(path,rng,stats):
    h,L = budgets(path)
    cut = [0]
    pending = []
    total = Q(0)
    for i in range(1,len(h)):
        v = Q(L[i],min(h[i-1],h[i]))
        if v*64>=1:
            check(max(h[i-1],h[i])<=128*L[i],"必选边界位置的单份概率过大")
            cut.append(i)
            pending,total = [],Q(0)
            continue
        total += v
        pending.append((i,v))
        if 64*total>=1:
            for j,w in pending:
                check((w/total)*max(h[j-1],h[j])<=128*L[j],"批内指定凭据概率过大")
            chosen = rng.choices([j for j,w in pending],weights=[w for j,w in pending])[0]
            stats["非平凡批"] += int(len(pending)>1)
            cut.append(chosen)
            pending,total = [],Q(0)
    cut.append(len(h))
    bill = 0
    for l,r in pairwise(cut):
        H = min(h[l:r])
        bill += H
        check(4*sum(L[l+1:r])<=H,"组内累计跳幅过大")
        yield l,r
    check(bill<=256*sum(L),"全部组的最小高度总和过大")


def escape(path,spans,i,j,s,t,stats,limit,short):
    """改用逐方向的整数行交集，复核最少退回量和更短一格是否可行。"""
    for neg in (s,t-1):
        L,R,y = spans[i,neg]
        check(spans[j-1,neg]==(L,R,y),"目标行在块内已断开")
        if neg==s:
            z = max(min(v for u,v in path[L:j]),min(v for u,v in path[i:R]))
            cut = max(t-z,0)
            lo,hi = s,t-cut
        else:
            z = min(max(u for u,v in path[L:j]),max(u for u,v in path[i:R]))
            cut = max(z-s,0)
            lo,hi = s+cut,t
        check(0<=cut<=limit and lo<hi,"行端截短超过局部突起")
        def ok(a,b):
            return any(all(u<=a<b<=v for u,v in part) for part in (path[L:j],path[i:R]))
        check(ok(lo,hi),"截短后仍无法直通")
        if cut:
            if neg==s:
                check(not ok(lo,hi+1),"可以少截一格")
            else:
                check(not ok(lo-1,hi),"反向可以少截一格")
        if short and cut:
            test = set(range(s,t))
            left,right = test.copy(),test.copy()
            for lo0,hi0 in path[L:j]:
                left.intersection_update(range(lo0,hi0))
            for lo0,hi0 in path[i:R]:
                right.intersection_update(range(lo0,hi0))
            check(t-s-cut==max(len(left),len(right)),"逐行通行交集不同")
        stats["方向"] += 1
        stats["正截短"] += int(cut>0)


def schedule(path,rng,stats,short):
    spans = rows(path)
    limit = defect(path)
    if short:
        check(limit==ends(path,spans,True),"局部三点与逐行逃逸量不同")
    packing(path,limit,stats,short)
    stats["原路径"] += 1
    for l,r in groups(path,rng,stats):
        aa = max(a for a,b in path[l:r])
        bb = min(b for a,b in path[l:r])
        H = min(b-a for a,b in path[l:r])
        check(4*(bb-aa-1)>=H,"可选内部横线数不足")
        for f in range(aa+1,bb) if short else [rng.randrange(aa+1,bb)]:
            got = set()
            q_cost = Counter()
            join = {}
            count = 0
            for side in (1,-1):
                old = {(l,r)}
                y = f if side==1 else f-1
                while old:
                    nxt = set()
                    runs = []
                    i = l
                    while i<r:
                        if not path[i][0]<=y<path[i][1]:
                            i += 1
                            continue
                        j = i+1
                        while j<r and path[j][0]<=y<path[j][1]:
                            j += 1
                        runs.append((i,j))
                        i = j
                    check(set(runs)==old,"新行同收到的区间不一致")
                    for i,j in runs:
                        count += 1
                        if i>l:
                            q_cost[("外露",i,y,side)] += 1
                        elif j<r:
                            q_cost[("外露",j,y,side)] += 1
                        for x in range(i,j):
                            check((x,y) not in got,"行单位重复参与")
                            got.add((x,y))
                        t = y+1 if side==1 else y
                        terminal = {x for x in range(i,j) if path[x][int(side==1)]==t}
                        edge = y if side==1 else y+1
                        if edge!=f:
                            escape(path,spans,i,j,min(edge,f),max(edge,f),stats,limit,short)
                        parts = []
                        x = i
                        while x<j:
                            start = x
                            x += 1
                            if start in terminal:
                                join[start,side] = t
                            else:
                                while x<j and x not in terminal:
                                    x += 1
                                nxt.add((start,x))
                            parts.append((start,x))
                        check(len(parts)<=2*len(terminal)+1,"继续项过多")
                        tasks = [(0,len(parts))]
                        depth = Counter()
                        while tasks:
                            a,b = tasks.pop()
                            if a+1==b:
                                continue
                            m = (a+b)//2
                            wall = parts[m][0]
                            keys = {wall-1,wall}&terminal
                            check(keys,"内部拆线没有入射止块")
                            q_cost[("止块",min(keys),side)] += 1
                            rank = (b-a).bit_length()
                            for k in range(a,b):
                                depth[k,rank] += 1
                            escape(path,spans,parts[a][0],parts[b-1][1],
                                   min(f,t),max(f,t),stats,limit,short)
                            count += 1
                            stats["红拆"] += 1
                            stats["内分叉"] += int(len(parts)>=3)
                            tasks.extend(((a,m),(m,b)))
                        check(max(depth.values(),default=0)<=2,"同档查找深度超界")
                    y += side
                    old = nxt
            check(count<=12*H,"每组操作数过高")
            check(max(q_cost.values(),default=0)<=2,"端点被重复使用")
            check(got=={(i,y) for i in range(l,r) for y in range(*path[i])},"行单位未交齐")
            for i in range(l,r):
                check((join[i,-1],join[i,1])==path[i],"两半没有得到原全列")
                for t in path[i]:
                    escape(path,spans,i,i+1,min(f,t),max(f,t),stats,limit,short)
            stats["完整双向推进"] += 1


def chords(rng,stats):
    """负平方屋面与一张倾斜平面在一条红墙上的真实等高，逐个退回位置求新弦交点。"""
    for trial in range(1600):
        t = rng.randint(3,30)
        slope = Q(rng.randint(-9,9),11)
        intercept = Q(-rng.randrange(1,13*t*(t-1)),13)
        if trial%8==0:
            u0 = rng.randrange(1,t)
            intercept = -u0*u0-slope*u0
        def roof(y):
            m = int(y)
            return -m*m-(2*m+1)*(y-m)
        def plane(y):
            return intercept+slope*y
        if plane(t)<=roof(t):
            continue
        x = -intercept/(t+slope)
        j = next(j for j in range(1,t+1) if plane(j)>=roof(j))
        z = (j*(j-1)-intercept)/(2*j-1+slope)
        check(0<x<=z<t and roof(z)==plane(z),"首次等高或直弦交点错误")
        for u in range(1,t):
            if plane(u)==roof(u):
                check(z==u,"退回位置等高不在真实段上")
                stats["退回等高"] += 1
                continue
            a,b = (0,u) if plane(u)>roof(u) else (u,t)
            v = (a*b-intercept)/(a+b+slope)
            check(a<v<b and x<=v<=z,"新弦交点不在原来的实际段上")
            check(plane(v)==a*b-(a+b)*v,"重求直弦高度有误")
            stats["近端传送" if a==0 else "远端换弦"] += 1


def main():
    stats = Counter()
    rng = Random(673680)
    family = list(combinations(range(6),2))
    family = [p for p in family if p[1]-p[0]>=2]
    for path in product(family,repeat=4):
        if all(hit(a,b) and a!=b for a,b in pairwise(path)):
            schedule(path,rng,stats,True)
    for _ in range(16):
        h = rng.randint(390,760)
        seq = [(0,h)]
        for j in range(60):
            a,b = seq[-1]
            u,v = rng.choice(((-1,1),(1,0),(0,-1),(1,-1),(-1,0)))
            if j==40:
                u = h//4
            seq.append((a+u,b+v))
        schedule(seq,rng,stats,False)
    for _ in range(5):
        seq = [(0,1842),(1,1844),(2,1842),(3,1843),(0,1841),(1,1845)]
        schedule(seq,rng,stats,False)
    for i in range(4,26):
        path = [(j+(-1)**j,3*i+j+(-1)**(j//2)) for j in range(2*i)]
        schedule(path,rng,stats,False)
    contacts(stats)
    chords(rng,stats)
    for key in ("内分叉","非平凡批","严格包含","正截短","退回等高","近端传送","远端换弦"):
        check(stats[key]>0,"没有覆盖关键类型")
    print("折返列带、两岸质量、实际退回与换弦复核通过",dict(sorted(stats.items())))


if __name__=="__main__":
    main()
