"""笔记 665–672。用半开整区间逐格核对拆并，再对单侧迹的每份样本逐张逆推。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, pairwise, product
from math import comb
from random import Random

from verify_local_cuttings import check


def slices(path,rng):
    """按两端变化生成相互独立的满批，记录每个间隙的准确边际概率。"""
    h = [b-a for a,b in path]
    L = [h[0]]+[1+c-a+d-b for (a,b),(c,d) in pairwise(path)]+[h[-1]]
    batches = []
    pending = []
    total = Q(0)
    for i in range(1,len(path)):
        v = Q(L[i],min(h[i-1],h[i]))
        if v*64>=1:
            pending,total = [],Q(0)
            batches.append([(i,Q(1))])
            continue
        pending.append((i,v))
        total += v
        if total*64>=1:
            batches.append([(j,u/total) for j,u in pending])
            pending,total = [],Q(0)
    selected = [0]
    for choices in batches:
        theta = Q(rng.randrange(10**8),10**8)
        for j,v in choices:
            theta -= v
            if theta<0:
                selected.append(j)
                break
    selected.append(len(h))
    return h,L,selected,batches


def strip(path,stats,rng,all_folds=True):
    h,L,selected,batches = slices(path,rng)
    chances = {0:Q(1),len(h):Q(1)}
    for B in batches:
        check(sum(q for _,q in B)==1,"一批的概率和错误")
        for i,q in B:
            check(q*max(h[i-1],h[i])<=128*L[i],"边界记录均分后的概率过大")
            chances[i] = q
        stats["多候选批"] += int(len(B)>1)
    W = Counter()
    # 直接按两侧未匹配单位计费，独立计算每次跳幅的记录数。
    for i,(a,b) in enumerate(path):
        if i:
            s,t = path[i-1]
            check(s<=a<t<=b and (a,b)!=(s,t),"输入带未正确压缩")
            check(L[i]==1+len(set(range(s,t))^set(range(a,b))),"外露份数错误")
        v = Q(min(h[i],L[i]),h[i])
        for y in range(a,b):
            W[y] += v
    check(sum(z*z for z in W.values())<=40*sum(L),"行密度平方和超界")
    starts,ends = {},{}
    for i,(a,b) in enumerate(path):
        for y in range(a,b):
            starts.setdefault(y,i)
            ends[y] = i
    total = 0
    for l,v in pairwise(selected):
        r = v-1
        H = min(h[l:v])
        check(4*sum(L[l+1:v])<=H,"组内总移动过大")
        possible = list(range(path[r][0]+1,path[l][1]))
        check(len(possible)*4>=H,"公共分界太少")
        total += H
        stats["分组"] += 1
        for f in possible if all_folds else [rng.choice(possible)]:
            # 用每块尚未覆盖的真实行追踪两种次序，合并后再对照整列。
            left = [set(range(a,b)) for a,b in path[l:v]]
            got = Counter()
            for direction in (1,-1):
                order = list(range(l,v))
                if direction==-1:
                    order.reverse()
                y = f
                for step,i in enumerate(order):
                    limit = path[i][1] if direction==1 else path[i][0]
                    z = v if direction==1 else l
                    cur,far = order[0],order[-1]
                    # 给定分界和末端报告的联合概率。非首步只用所需的末端事件。
                    coeff = chances[z]/L[z]/len(possible)
                    if not step:
                        s = l if direction==1 else v
                        coeff *= chances[s]/L[s]
                    bound = Q(1,h[i]*h[far]*(h[cur] if not step else 1))
                    check(coeff<=131072*bound,"主表乘积质量不足")
                    for row in range(y if direction==1 else y-1,
                                     limit if direction==1 else limit-1,direction):
                        for j in order[step:]:
                            check(row in left[j-l],"真实行漏记或重复")
                            left[j-l].remove(row)
                        if step:
                            p = order[step-1]
                            check(not(path[p][0]<=row<path[p][1]),"非组首新行没有外露记录")
                        got[row] += 1
                        stats["添行"] += 1
                    y = limit
                    check(not any((t>=f)==(direction==1) for t in left[i-l]),"块没有交齐这一半")
                    stats["分列项"] += 1
                    # 各遍历一次的高度能在需要时延到首末行的外露端。
                    a,b = sorted((f,limit))
                    check(ends[a]>=max(i,far) and starts[b-1]<=min(i,far),"延伸端点在当前矩形内部")
                    check(path[ends[a]][1]>=b and path[starts[b-1]][0]<=a,
                          "延伸路径被截短")
            check(not any(left) and max(got.values())==1,"两次推进没有逐格分割")
            stats["完整推进"] += 1
    check(total<=256*sum(L),"分组最低高度总和过大")
    stats["单调带"] += 1


def value(line,x):
    u,v,a,b = line
    return u*x+v


def gap(lines,grid,selected):
    """只给实际单侧迹。按相邻高度找连续间隙，在首次封口读最后的下支撑。"""
    old = None
    visited = []
    for a,b in pairwise(grid):
        x = (a+b)/2
        order = sorted((value(lines[i],x),i) for i in selected if lines[i][2]<x<lines[i][3])
        choices = []
        for (_,j),(_,i) in pairwise(order):
            start = value(lines[j],a),value(lines[i],a)
            if (not old and i==1) or start==old:
                choices.append((j,i))
        check(len(choices)<=1,"连续间隙出现多个后继")
        if not choices:
            return visited,None
        j,i = choices[0]
        visited.append((a,b,lines[j],lines[i]))
        old = value(lines[j],b),value(lines[i],b)
        if old[0]==old[1]:
            return visited,j
    return visited,None


def admissible(line,seq):
    """仅当起点在下沿外且到首次上沿等高前在间隙内的部分均为实际迹时才纳入。"""
    if not seq or value(line,0)>=value(seq[0][2],0):
        return False
    for a,b,g,h in seq:
        x = (a+b)/2
        if value(line,x)>value(g,x) and not (line[2]<x<line[3]):
            return False
        if value(line,b)==value(h,b):
            return value(g,b)<value(h,b) and b<seq[-1][1]
    return False


def traces(seed,stats):
    # 前四条常驻。上、下沿都可换支撑，另有短迹在中途出现或停止。
    lines = [(0,0,0,20),(2,22,0,20),(-1,51,0,20),(1,-7,0,20)]
    slopes = seed.sample(range(4,33),6)
    for j,u in enumerate(slopes):
        lo = 0 if j<4 else seed.randint(1,7)
        hi = 20 if j<5 else seed.randint(10,16)
        lines.append((u,-Q(seed.randrange(6,160)*47+j+1,47),lo,hi))
    lines.append((1,Q(39,4),5,9))
    nodes = {Q(x) for g in lines for x in g[2:]}
    for g,h in combinations(lines,2):
        if g[0]!=h[0]:
            x = Q(h[1]-g[1],g[0]-h[0])
            if 0<x<20:
                nodes.add(x)
    nodes = sorted(nodes)
    n = len(lines)-4
    last = {}
    active = {}
    for mask in range(1<<n):
        sel = [0,1,2,3]+[i+4 for i in range(n) if mask>>i&1]
        seq,j = gap(lines,nodes,sel)
        last[mask] = None if j is None else j-4
        active[mask] = [i for i in range(n) if not mask>>i&1 and admissible(lines[i+4],seq)]
        stats["单侧样本"] += 1
    sums = Counter()
    used = set()
    for mask,J in active.items():
        for k in range(1,len(J)+1):
            sums[k] += (2**(n-mask.bit_count()))*comb(len(J),k)
            for I in combinations(J,k):
                now = mask+sum(1<<i for i in I)
                check((now,k) not in used,"给定终表及张数仍有两个来源")
                used.add((now,k))
                for _ in range(k):
                    j = last[now]
                    check(j in I and now>>j&1,"首次封口的支撑不在放回名单")
                    now -= 1<<j
                check(now==mask,"逆推所得样本不同")
                stats["放回后逆推"] += 1
                stats["至少三张"] += int(k>=3)
    for k,numerator in sums.items():
        check(numerator<=3**n*2**k,"条件阶乘矩的分子越界")


def main():
    rng = Random(665672)
    stats = Counter()
    for step in product(((0,1),(1,0),(1,1),(0,3),(2,2)),repeat=5):
        path = [(0,4)]
        for u,v in step:
            a,b = path[-1]
            if a+u>=b or b+v-a-u<2:
                break
            path.append((a+u,b+v))
        else:
            strip(path,stats,rng)
    for _ in range(18):
        h = rng.randint(320,810)
        path = [(0,h)]
        for j in range(90):
            a,b = path[-1]
            u,v = rng.choice(((1,1),(0,1),(1,0),(0,2)))
            if j==37:
                u = (b-a)//3
            path.append((a+u,b+v))
        strip(path,stats,rng,False)
    for _ in range(9):
        traces(rng,stats)
    check(stats["多候选批"] and stats["至少三张"],"没有覆盖关键分支")
    print("单调带分组、双向拆并、记录质量、首次封口逆推复算通过",dict(sorted(stats.items())))


if __name__=="__main__":
    main()
