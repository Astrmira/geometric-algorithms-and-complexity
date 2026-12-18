"""笔记 625–629。精确核对换面次序、两类局部计费，以及矩形拆并时的旧边见证。"""

from collections import Counter
from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations, pairwise
from random import Random

from verify_local_cuttings import check
from verify_compressed_spatial_cores import area, edges
from verify_parallel_walls_and_gap_routes import plane, value, vector
from verify_outer_chord_prices import nonnegative


def check_laminar(stats):
    """深度二的十叉树，枚举全部入选子集，核对最左开放叶之前的换面数。"""
    changes = [Q(-4),Q(-3)]+[Q(8*j+i) for j in range(10) for i in range(1,6)]+[Q(84),Q(85)]
    intervals = [(-2,82)]+[(8*j,8*j+6) for j in range(10)]

    @lru_cache(None)
    def ceiling(x):
        return -sum(max(0,x-t) for t in changes)

    secants = []
    for a,b in intervals:
        k = Q(ceiling(b)-ceiling(a),b-a)
        secants.append((k,ceiling(a)-a*k))
    samples = sorted(set(changes)|{Q(j) for ab in intervals for j in ab})
    for x in samples:
        for (a,b),(k,d) in zip(intervals,secants):
            check((k*x+d<ceiling(x))==(a<x<b),"割线正负号不符")
    for mask in range(1<<11):
        visible = []
        active = [i for i in range(11) if mask>>i&1]
        for x in samples:
            l,c,r = (x+Q(t,4) for t in (-1,0,1))
            vals = [min([ceiling(z)]+[secants[i][0]*z+secants[i][1] for i in active]) for z in (l,c,r)]
            if 2*vals[1]>vals[0]+vals[2]:
                visible.append(x)
        first = next((i for i in range(1,11) if i not in active),None)
        if 0 not in active and first is not None:
            a,b = intervals[first]
            check(visible[2*first:2*first+5]==list(range(a+1,b)),"最左开放叶之前的换面数不符")
            for x in range(a+1,b):
                check(sum(k*x+d<ceiling(x) for k,d in secants)==2,"未选割线深度错误")
            stats["最左开放叶"] += 1
        else:
            check(len(visible)==(6 if 0 in active else 24),"全遮挡时的换面数错误")
        stats["十叉树状态"] += 1


LENGTH = 14
BOTTOM = -9


def at(k,y,a):
    return Q(k)+a[k]*y,Q(y)


def make_roof(rng):
    """折线以不同小斜率跨过两侧，角列的顶端恒为零。"""
    a = [Q(0)]+[Q(rng.randint(-6,6),80) for _ in range(LENGTH-1)]+[Q(0)]
    while sum(a)!=0:
        i = max(range(1,LENGTH),key=lambda j:a[j]*sum(a))
        a[i] += Q(-1 if sum(a)>0 else 1,80)
    supports = [(Q(LENGTH-1-2*i),2*sum(a[:i+1]),Q(i*(i+1))) for i in range(LENGTH)]
    for y in (0,1):
        for k in range(LENGTH+1):
            p = at(k,y,a)
            z = min(value(h,p) for h in supports)
            check([i for i,h in enumerate(supports) if value(h,p)==z]==[j for j in (k-1,k) if 0<=j<LENGTH],"折线交点顺序错误")
            check((z==0)==(k in (0,LENGTH)),"端部上高错误")
    return a,supports


def knots(k,y,a,s):
    p = at(k,y,a)
    return p+(value(s[min(k,LENGTH-1)],p),)


def cap(i,j,y0,y1,a,s):
    pts = tuple(knots(k,y,a,s) for k,y in ((i,y0),(j,y0),(j,y1),(i,y1)))
    pieces = []
    for comb in combinations(pts,3):
        h = plane(comb)
        if all(value(h,p)>=p[2] for p in pts):
            if any(g==h for g,_ in pieces):
                continue
            poly = tuple(p[:2] for p in comb)
            pieces.append((h,poly))
    check(len(pieces) in (1,2),"四角凸包枚举不完整")
    if len(pieces)==1:
        pieces = [(pieces[0][0],tuple(p[:2] for p in pts))]
    check(sum(area(vs) for _,vs in pieces)==area(pts),"四角投影面积错误")
    return pts,pieces


def above(h,p):
    return value(h,p)-p[2]


def closed_contact(h,vs):
    return min(above(h,p) for p in vs)<=0<=max(above(h,p) for p in vs)


def interval(h,y,roof,lower=BOTTOM):
    """求该平面在一条投影侧边上的真实闭高度区间。"""
    lo,hi = Q(0),Q(LENGTH)
    for g in [vector(ceiling,h) for ceiling in roof]+[(h[0],h[1],h[2]-lower)]:
        b = g[1]*y+g[2]
        if g[0]>0:
            lo = max(lo,-b/g[0])
        elif g[0]<0:
            hi = min(hi,-b/g[0])
        elif b<0:
            return None
    return (lo,hi) if lo<=hi else None


def plane_pair(i,g,a,s,fits):
    """通过一维消元判定两面是否真的在加高后的凸体内部相交。"""
    f = vector(i,g)
    if not f[0]:
        return None
    u,v = -f[1]/f[0],-f[2]/f[0]
    lo,hi = Q(0),Q(1)
    for h in [(1,0,0),(-1,0,LENGTH)]+[vector(k,g) for k in fits]:
        slope,start = h[0]*u+h[1],h[0]*v+h[2]
        if slope>0:
            lo = max(lo,-start/slope)
        elif slope<0:
            hi = min(hi,-start/slope)
        elif start<=0:
            return None
        if hi<=lo:
            return None
    return tuple((u*y+v,Q(y)) for y in (0,1))


def check_mixed(rng,a,s,stats):
    idx = sorted(rng.sample(range(1,LENGTH),7))
    bars = [0]+idx+[LENGTH]
    fits = [h for j,k in pairwise(bars) for h,_ in cap(j,k,0,1,a,s)[1]]
    old = [(Q(rng.randint(-100,100),9),Q(rng.randint(-28,28),7),Q(rng.randint(-70,0),8)) for _ in range(36)]
    old += [(Q(j,2),Q(0),Q(-1)) for j in range(1,21)]
    # 两侧斜率相反时，旧项一侧的接触区间可能很短。
    new = [(Q(rng.randint(-20,20),10),Q(rng.randint(-40,40),5),Q(rng.randint(20,970),20)) for _ in range(26)]
    for g in new:
        if min(value(g,(x,y)) for x in (0,LENGTH) for y in (0,1))<=0:
            continue
        active = [k for k in idx if min(above(g,knots(k,y,a,s)) for y in (0,1))<=0]
        if not active:
            continue
        check(active==[k for k in idx if active[0]<=k<=active[-1]],"横线见证不连续")
        for i in old:
            ends = plane_pair(i,g,a,s,fits)
            if ends is None:
                continue
            stats["凸包内的混合对"] += 1
            if any(not(0<x<LENGTH) or any(value(h,(x,y))<=value(g,(x,y)) for h in s) for x,y in ends):
                stats["在真上沿停止的混合对"] += 1
                continue
            stats["贯穿两侧的混合对"] += 1
            for y in (0,1):
                x = ends[y][0]
                l,r = interval(i,y,s)
                check(l<=x<=r,"公共段端点不在旧项侧区间中")
                positions = [at(k,y,a)[0] for k in bars]
                for f in (active[0],active[-1]):
                    pos = at(f,y,a)[0]
                    if l<=pos<=r:
                        stats["直接落在所选列"] += 1
                        continue
                    w = l if pos<l else r
                    close = {v for k,j in enumerate(bars[:-1]) if positions[k]<=w<=positions[k+1] for v in (j,bars[k+1])}
                    check(set(active)&close,"跨过侧区间端点时未找到相邻见证")
                    stats["侧区间端点见证"] += 1
                    if f not in close:
                        stats["须用另一根横线"] += 1


def check_intervals(rng,a,s,probes,stats):
    """用上沿相同而底面不同的邻格，复核截短列的分摊。"""
    y = 0
    low = lambda x:max(-6-x,x-LENGTH-6)
    for h in probes:
        failed = 0
        for j in (0,2,4,6,8,10,12):
            x0,x1 = Q(j),Q(j+2)
            xm = at(j+1,y,a)[0]
            u0,u1,um = [min(value(g,(x,y)) for g in s) for x in (x0,x1,xm)]
            z0,z1,zm = [value(h,(x,y)) for x in (x0,x1,xm)]
            if not -6<=zm<=um:
                continue
            chord = (u0*(x1-xm)+u1*(xm-x0))/(x1-x0)
            bottom = chord-Q(rng.randrange(1,9),4)
            if zm>=chord:
                check(zm>=bottom and not(z0<u0 and z1<u1),"较高截点不能由对岸特殊片读回")
                stats["对岸高截点"] += 1
            elif any(low(x)<=z<=u for x,z,u in ((x0,z0,u0),(x1,z1,u1))):
                stats["本岸分点截高"] += 1
            else:
                check(min(z0,z1)<-6<=zm,"遗漏项没有接触角列凸包")
                failed += 1
                stats["下沿区间例外"] += 1
        check(failed<=2,"同一标签在一条边上反复例外")


def common_part(poly,oth):
    """用左半平面求两只逆时针凸多边形的公共部分。"""
    for (x,y),(u,v) in edges(oth):
        poly = nonnegative(poly,(y-v,u-x,x*v-y*u))
        if not poly:
            break
    return poly


def check_move(before,after,probes,stats,kind):
    pieces = []
    pos = 0
    for _,old in before:
        for _,new in after:
            for upper,p in old:
                for lower,q in new:
                    z = common_part(p,q)
                    if not z or area(z)==0:
                        continue
                    check(min(value(upper,v)-value(lower,v) for v in z)>=0,"局部拆并抬高了上界")
                    if any(value(upper,v)>value(lower,v) for v in z):
                        pieces.append((upper,lower,z))
                        pos += 1
    if pos:
        stats[kind+"有正体积"] += 1
    stats[kind] += 1
    for h in probes:
        found = any(any(closed_contact(h,e) for e in edges(vs)) for vs,_ in before)
        new_touch = any(closed_contact(h,vs) for vs,_ in after)
        check(not new_touch or found,"新图截痕在所有旧外边上消失")
        # 直接把新旧仿射面与测试面的两道严格半空间相交。
        for u,l,z in pieces:
            if u==h or l==h:
                continue
            clipped = nonnegative(nonnegative(z,vector(u,h)),vector(h,l))
            if clipped and area(clipped)>0:
                check(found,"取出层的开冲突没有旧边见证")
                stats[kind+"开层见证"] += 1
                break


def check_trace(s,probes,stats):
    """独立枚举真面删样，保留原支持标签后沿直线读到的前几个折点。"""
    for y in (0,1):
        for mask in range(0,1<<8,3):
            small = [h for j,h in enumerate(s) if j<4 or j>=12 or mask>>(j-4)&1]
            # 真实屋面来自完整样本，另取一批严格在上的平面，不改变正确换面。
            parts = small+[g for g in probes if all(value(g,(x,y))>min(value(h,(x,y)) for h in s) for x in range(LENGTH+1)) and min(value(g,(x,y)) for x in (0,LENGTH))>60]
            current = min(parts,key=lambda h:value(h,(0,y)))
            x = Q(0)
            for k in range(1,4):
                hits = []
                for h in parts:
                    if h[0]<current[0]:
                        pos = ((h[1]-current[1])*y+h[2]-current[2])/(current[0]-h[0])
                        if pos>x:
                            hits.append((pos,h))
                check(bool(hits),"应保留的折线未读出")
                x,current = min(hits)
                check(current==s[k],"逐段读回的换面错误")
                stats["删样后读回的折点"] += 1


def main():
    stats = Counter()
    rng = Random(20261218)
    check_laminar(stats)
    for j in range(18):
        a,s = make_roof(rng)
        probes = [(Q(rng.randint(-120,120),10),Q(rng.randint(-60,60),8),Q(rng.randint(-250,720),9)) for _ in range(84)]
        probes += [(Q(2),Q(0),Q(-7-2*k)) for k in range(7)]
        if j<3:
            check_trace(s,probes,stats)
        check_intervals(rng,a,s,probes,stats)
        check_mixed(rng,a,s,stats)
        for _ in range(4):
            i,k,t = sorted(rng.sample(range(LENGTH+1),3))
            y0,ym,y1 = sorted(Q(i,12) for i in rng.sample(range(13),3))
            big = cap(i,t,y0,y1,a,s)
            check_move([cap(i,k,y0,y1,a,s),cap(k,t,y0,y1,a,s)],[big],probes,stats,"跨蓝边合并")
            check_move([big],[cap(i,t,y0,ym,a,s),cap(i,t,ym,y1,a,s)],probes,stats,"沿红线拆分")
    for key in ("须用另一根横线","侧区间端点见证","对岸高截点","下沿区间例外","跨蓝边合并开层见证","沿红线拆分开层见证"):
        check(stats[key]>0,"缺少正例"+key)
    print("原边保护与四边见证的精确复算通过",dict(sorted(stats.items())))


if __name__=="__main__":
    main()
