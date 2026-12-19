"""笔记 658–664。用实际平面检查常规延续和逐行分账，用精确裁剪检查上带访问。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import pairwise, product
from random import Random

from verify_intersection_tree_cuttings import profiles
from verify_marked_columns_and_old_sides import (
    LENGTH, above, cap, check, knots, make_roof
)
from verify_two_directional_trimming import edges, spans


def blocks(cols,stats):
    """合并两头均对齐的连续列。由实际单位边独立恢复每次蓝接触。"""
    cells = {}
    for x,line in enumerate(cols):
        for a,b in line:
            if x and (a,b) in cols[x-1]:
                continue
            r = x+1
            while r<len(cols) and (a,b) in cols[r]:
                r += 1
            for z,y in product(range(x,r),range(a,b)):
                cells[z,y] = x,r,a,b
    groups = set(cells.values())
    visits = Counter()
    for u,v,y in spans(edges(cells)):
        seq = [cells[t,y] for t in range(u,v)]
        m = 1+sum(a!=b for a,b in pairwise(seq))
        check(len(set(seq))==m,"同一接触回到一块")
        visits[m] += 1
    check(sum(b-a for l,r,a,b in groups)==len(groups)+sum(k*m for k,m in visits.items()),
          "蓝接触计数与总行数不符")
    row = max(len({cells[t,y] for t in range(u,v)}) for u,v,y in spans(cells))
    d = max(visits)
    stats["行长超过蓝长"] += int(row>d)
    stats["组合阵"] += 1
    return cells,groups,row,d


def signs(cols,stats,rng):
    """真屋面在高度为 y 的整条蓝线上等于负 y 平方，单位之间作仿射插值。"""
    cells,K,_,d = blocks(cols,stats)
    width = len(cols)
    height = max(b for l,r,a,b in K)
    for _ in range(7):
        # 高度差乘十，保证任一真角均不等高。
        u = rng.randint(-7,7)
        v = -rng.randint(1,2*height)
        c = rng.randint(-4,v*v//4+4)

        def sign(x,y):
            return 10*(u*x+v*y+c+y*y)+1

        def blue_hit(l,r,y):
            return sign(l,y)*sign(r,y)<0

        def low_wall(x,a,b):
            return any(sign(x,y)<0 for y in range(a,b+1))

        E = set()
        for k in K:
            l,r,a,b = k
            t = [sign(x,y) for x,y in product((l,r),(a,b))]
            if min(t)<0<max(t) or any(blue_hit(0,width,y) for y in (a,b)):
                E.add(k)
        # 直接按两块实际墙上的负号找有向常规延续，验证每一侧至多一个。
        out = {}
        for k in K:
            l,r,a,b = k
            for direction in (-1,1):
                z = r if direction==1 else l-1
                x = r if direction==1 else l
                cand = set()
                for h in {cells.get((z,y)) for y in range(a,b)}-{None}-E:
                    p,q,s,t = h
                    if sign(p,s)>0 and low_wall(x,max(s,a),min(t,b)):
                        check(all(sign(i,j)>0 for i,j in product((p,q),(s,t))),
                              "常规块角点未全部严格偏高")
                        cand.add(h)
                check(len(cand)<=1,"出现同一侧的两种常规延续")
                if cand:
                    out[k,direction] = next(iter(cand))
                    stats["常规延续"] += 1
        for k,direction in out:
            path = [k]
            while (path[-1],direction) in out:
                path.append(out[path[-1],direction])
                check(len(path)<=len(K),"反复到访")
            # 只检验相邻负号接触串。第一块常规时，延续串更强的公共行结论也应成立。
            path = path[int(k in E or sign(k[0],k[2])<0):]
            l = max(b[2] for b in path)
            r = min(b[3] for b in path)
            check(r-l>=2 and len(path)<=d,"常规串没有足够多的相邻公共行")
            stats["至少三块常规串"] += int(len(path)>=3)
        usage = Counter()
        for k in K-E:
            l,r,a,b = k
            for j in range(a,b):
                if not (max(sign(l,j),sign(r,j))<0<min(sign(l,j+1),sign(r,j+1))
                        or max(sign(l,j+1),sign(r,j+1))<0<min(sign(l,j),sign(r,j))):
                    continue
                if sign(l,a)<0:
                    continue
                neg = j if sign(l,j)<0 else j+1
                check(a<neg<b,"负号边是块端线")
                g = k
                for step in range(1,d+1):
                    h = cells.get((g[1],j))
                    if h is None:
                        stats["外露停止"] += 1
                        break
                    if h in E:
                        usage[h] += 1
                        stats["例外停止"] += 1
                        break
                    check(out.get((h,-1))==g,"沿路反查失败")
                    p,q,s,t = h
                    if any(blue_hit(p,q,y) for y in (j,j+1)):
                        stats["蓝线停止"] += 1
                        break
                    check(s<neg<t and sign(q,neg)<0,"过墙时丢失负号边")
                    g = h
                else:
                    raise AssertionError("行图费用未在本接触及出口内付清")
        check(max(usage.values(),default=0)<=2*d,"同一停止块的标签被过度使用")


def positive(pairs):
    """用直段在两个端点的函数值，交出所有严格正号的公共参数区间。"""
    lo,hi = Q(0),Q(1)
    for u,v in pairs:
        if max(u,v)<=0:
            return False
        if u<=0:
            lo = max(lo,u/(u-v))
        elif v<=0:
            hi = min(hi,u/(u-v))
        if lo>=hi:
            return False
    return True


def roofs(stats,rng):
    for _ in range(16):
        a,s = make_roof(rng)
        n = LENGTH
        for q in (1,2,3,4,6,11,14):
            z,j = divmod(n,q)
            cuts = [l*z+min(l,j) for l in range(q+1)]
            top = [knots(i,y,a,s) for i,y in product(cuts,(0,1))]
            bands = [(l,r,cap(l,r,Q(0),Q(1),a,s)[1]) for l,r in pairwise(cuts)]
            for l,r,pieces in bands:
                for g,poly in pieces:
                    check(all(above(g,p)>=0 for p in top),"拼接后有上壳不再支撑全部结点")
                    stats["上壳支撑片"] += 1
            for trial in range(34):
                z0 = Q(rng.randint(1,49))
                z1 = z0 if trial%2 else Q(rng.randint(-10,60))
                P = ((Q(0),Q(rng.randint(1,29),30),z0),
                     (Q(n),Q(rng.randint(1,29),30),z1))
                if trial==0:
                    # 让线段从一块厚带穿入，在拼缝前离开，再进入下一块。
                    P = ((Q(0),Q(1,2),Q(30)),(Q(n),Q(1,2),Q(30)))
                upper = [tuple(above(g,p) for p in P) for g in s]
                hits = 0
                for l,r,pieces in bands:
                    extra = [tuple(x-l-a[l]*y for x,y,z in P),
                             tuple(r+a[r]*y-x for x,y,z in P)]
                    if any(positive(upper+extra+[tuple(-above(g,p) for p in P)])
                           for g,_ in pieces):
                        hits += 1
                check(hits<=2,"同一直线进入三只上带")
                check(q!=n or not hits,"单行上带有正厚开部")
                stats["直段"] += 1
                stats["进入两带"] += int(hits==2)


def main():
    stats = Counter()
    rng = Random(658664)
    for h,w in ((4,4),(5,3)):
        P = [x for x in profiles(h) if x]
        for cols in product(P,repeat=w):
            blocks(cols,stats)
    for t in (2,4,19):
        a = [((0,2*t),)]*t+[((0,3*t),)]*t+[((t,3*t),)]*t
        check(blocks(a,stats)[2:]==(3,3),"大缺角阵计数错误")
        gaps = tuple((2*k*t,(2*k+1)*t) for k in range(13))
        outer = [((0,25*t),)]*t
        check(blocks(outer+[gaps]*t+outer,stats)[2:]==(3,3),"有孔曲面计数错误")
        long = [((i%2,2+i%2),) for i in range(4*t)]
        check(blocks(long,stats)[2:]==(4*t,1),"长行短接触计数错误")
    for _ in range(520):
        cols = []
        for x in range(rng.randint(4,10)):
            a,b = rng.randint(0,3),rng.randint(8,13)
            if rng.randrange(4):
                cols.append(((a,b),))
            else:
                j = rng.randint(a+2,b-2)
                cols.append(((a,j),(j,b)))
        signs(cols,stats,rng)
    roofs(stats,rng)
    for tag in ("进入两带","至少三块常规串","外露停止","例外停止","蓝线停止","行长超过蓝长"):
        check(stats[tag]>0,"未覆盖"+tag)
    print("常规延续、公共行、逐行分账及稀疏插值复算通过",dict(sorted(stats.items())))


if __name__=="__main__":
    main()
