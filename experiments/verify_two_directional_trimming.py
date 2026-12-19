"""笔记 651–657。按格独立截短、重建接触和行列关联，另以有理数复核传送。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random

from verify_intersection_tree_cuttings import profiles
from verify_marked_columns_and_old_sides import (
    LENGTH, above, check, closed_contact, knots, make_roof
)


def spans(points):
    """在每个整数高度上分开连续段，断点不能跳过。"""
    for x,y in points:
        if (x-1,y) not in points:
            b = x+1
            while (b,y) in points:
                b += 1
            yield x,b,y


def edges(cells):
    return {(x,y) for x,y in cells if (x,y-1) in cells and cells[x,y-1]==cells[x,y]}


def forest(pairs):
    parent = {}

    def find(v):
        while v in parent:
            v = parent[v]
        return v

    for u,v in pairs:
        s,t = find(u),find(v)
        if s==t:
            return False
        parent[s] = t
    return True


def structure(cells,blue):
    # 蓝接触由蓝单位边直接拼接，遇裂缝即止。红配对在相邻格都存在时自动成立。
    cols = {}
    pos = defaultdict(set)
    for x,y in cells:
        if (x,y) in blue:
            continue
        j = y
        while True:
            cols[x,j] = (x,y)
            if (x,j+1) not in blue:
                break
            j += 1
    check(len(cols)==len(cells),"列覆盖不完整")
    rows = {}
    for a,b,y in spans(cells):
        for i in range(a,b):
            rows[i,y] = (a,y)
            pos[a,y].add(cols[i,y])
    red = {(cols[x-1,y],cols[x,y]) for x,y in cells if (x-1,y) in cells}
    contacts = list(spans(blue))
    rforest = forest([(rows[a,y-1],rows[a,y]) for a,_,y in contacts])
    cforest = forest(red)
    check(rforest==cforest,"两张接触图的森林性不一致")
    check(len(pos)-len(contacts)==len(set(cols.values()))-len(red),"两向欧拉计数不符")
    return cforest,contacts,pos,cols


def domino(data):
    # 不计算路径交。直接选择三行，检查是否能找到缺失不同角的两列和一条公共列。
    for u,v,w in combinations(set(map(frozenset,data.values())),3):
        if u&v&w and sum(bool((x&y)-z) for x,y,z in ((u,v,w),(v,w,u),(w,u,v)))>=2:
            return True
    return False


def arrays(cols,k,s):
    # 按未截短的列端枚举连续阵。完全不使用截短后求出的行列标号。
    for left in range(len(cols)):
        for right in range(left+2*s+2,len(cols)):
            for x,y in product(cols[left],cols[right]):
                for (p,b),(a,q) in ((x,y),(y,x)):
                    if b-a>=2*k+1 and p<a and b<q:
                        if all(any(i<a and b<j for i,j in c) for c in cols[left+1:right]):
                            return True
    return False


def shrink(vs,s):
    return {(x,y) for a,b,y in vs for x in range(a+s,b-s)}


def audit(cols,k,side,stats):
    original = {(x,y):(x,a,b) for x,line in enumerate(cols) for a,b in line for y in range(a,b)}
    was_tree = structure(original,edges(original))[0]
    vertical = {p:d for p,d in original.items() if d[2]-d[1]>=2*k+2 and d[1]+k<=p[1]<d[2]-k}
    blue = edges(vertical)
    tree,contacts,initial,_ = structure(vertical,blue)
    old_pairs = Counter((original[x-1,y],d) for (x,y),d in original.items() if (x-1,y) in original)
    expected = {pair:m-2*k for pair,m in old_pairs.items()
                if m>2*k and all(d[2]-d[1]>=2*k+2 for d in pair)}
    check(Counter((vertical[x-1,y],d) for (x,y),d in vertical.items() if (x-1,y) in vertical)
          ==expected,"纵向保留接触与直接计数不同")
    stats["纵向选择"] += 1
    stats["纵向断圈"] += int(not was_tree and tree)
    rows = list(spans(vertical))
    for a,b,y in contacts:
        for z in (a-1,b):
            if (z,y-1) in vertical and (z,y) in vertical:
                check((z,y) not in blue,"接触提前截止却没有旧端点")
                stats["两行继续的裂缝端"] += 1
    before = tree and domino(initial)
    for s in side:
        short = shrink(rows,s)
        kept = shrink(contacts,s)
        check(all((x,y) in short and (x,y-1) in short for x,y in kept),"删去的格仍有蓝配对")
        # 不采用路径公式。按剩余小格重算临时列、两张接触图和诱导子图。
        after,pieces,incidence,newlab = structure(short,kept)
        check(set(pieces)=={(a+s,b-s,y) for a,b,y in contacts if b-a>2*s},"接触截短量不符")
        for x,y in blue-kept:
            check(any((j,y) not in blue for j in range(x-s,x+s+1)),"打开的蓝边没有近端见证")
        stats["横向选择"] += 1
        stats["横向断圈"] += int(not tree and after)
        if not tree:
            continue
        check(after,"树经横向截短后出现环")
        actual = domino(incidence)
        check(actual==arrays(cols,k,s),"缺角阵检验与剩余多米诺不等价")
        stats["缺角阵对照"] += 1
        stats["纵横均截后仍有多米诺"] += int(actual and k>0 and s>0)
        stats["横向消除多米诺"] += int(before and not actual)
        if after and not actual:
            stats["无多米诺且有单格列"] += int(1 in Counter(newlab.values()).values())


def transport(stats,rng):
    """在有理斜折线上追踪负端、缩短位置和两侧符号。"""
    for _ in range(12):
        a,s = make_roof(rng)
        table = [[knots(i,Q(j,5),a,s) for i in range(LENGTH+1)] for j in range(6)]
        for _ in range(440):
            i,b = rng.sample(range(1,LENGTH),2)
            step = 1 if b>i else -1
            g = tuple(Q(rng.randint(-48,48),4) for _ in range(2))+(Q(rng.randint(-12,150),2),)
            if not above(g,table[0][i])<0<above(g,table[0][b]):
                continue
            for j in range(5):
                v,u = table[j],table[j+1]
                c = rng.choice(range(i+step,b+step,step))
                d = above(g,v[c])
                stats["传送到墙"] += 1
                if d<0:
                    end = rng.choice(range(b,LENGTH if step>0 else 0,step))
                    check(closed_contact(g,(v[c],v[end])),"换用较近负端后补弦没有接触")
                    stats["改换负端补弦"] += 1
                    break
                if d==0:
                    stats["恰到真实高度"] += 1
                    break
                # 直接求旧弦和新弦上的交点，检查缩短弦交点不越过真高度的换号点。
                def point(r):
                    neg = above(g,v[i])
                    t = -neg/(above(g,v[r])-neg)
                    return tuple(x+t*(y-x) for x,y in zip(v[i],v[r]))
                old,new = point(b),point(c)
                check(step*(new[0]-old[0])>=0,"新接点退到旧接点以前")
                check(all(new[2]<=h[0]*new[0]+h[1]*new[1]+h[2] for h in s),"交点在上沿以外")
                if closed_contact(g,(v[i],u[i])) or closed_contact(g,(v[c],u[c])):
                    stats["途中碰蓝边"] += 1
                    break
                check(above(g,u[i])<0<above(g,u[c]),"传送中负号端发生改变")
                stats["缩短并横贯"] += int(c!=b)
                b = c
            else:
                stats["连过五列"] += 1


def main():
    stats = Counter()
    rng = Random(651657)
    transport(stats,rng)
    for height,width in ((4,4),(5,3)):
        P = [x for x in profiles(height) if x]
        for cols in product(P,repeat=width):
            for k in (0,1):
                audit(cols,k,(0,1),stats)
    # 加入跨越多列的长接触、任意裂缝及空缺。每次仍从原格开始两种独立计算。
    for _ in range(1900):
        h = rng.randint(6,14)
        w = rng.randint(5,11)
        cols = []
        for x in range(w):
            a = rng.randint(0,h//3)
            b = rng.randint(2*h//3,h)
            if b-a>=4 and rng.randrange(5)==0:
                j = rng.randint(a+2,b-2)
                cols.append(((a,j),(j+rng.randint(0,min(1,b-j-2)),b)))
            else:
                cols.append(((a,b),))
        for k in (0,1,2):
            audit(cols,k,(0,1,2),stats)
    for tag in ("连过五列","恰到真实高度","改换负端补弦","缩短并横贯","途中碰蓝边",
                "纵向断圈","横向断圈","两行继续的裂缝端","纵横均截后仍有多米诺","横向消除多米诺"):
        check(stats[tag]>0,"缺少覆盖"+tag)
    print("两向截短、缺角阵和负端传送复算通过",dict(sorted(stats.items())))


if __name__=="__main__":
    main()
