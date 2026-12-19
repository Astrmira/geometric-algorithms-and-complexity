"""笔记 692–697。按单位行、精确直弦与实际交段独立复核换向、合批和公共行。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, pairwise, product
from random import Random

from verify_local_cuttings import check
from verify_reversing_strips_and_chord_escape import groups


def row(path,i,y):
    """从一条指定单位行向左右走到尽头。"""
    l,r = i,i+1
    while l and path[l-1][0]<=y<path[l-1][1]:
        l -= 1
    while r<len(path) and path[r][0]<=y<path[r][1]:
        r += 1
    return l,r


def losses(path,i,f):
    """用式 (1) 确定退回量，并逐个试验能实际通过的整数子带。"""
    a,b = path[i]
    amounts = []
    for y in (f,f-1):
        l,r = row(path,i,y)
        sides = path[l:i+1],path[i:r]
        if y==f:
            d = b-max(min(v for u,v in part) for part in sides)
            candidates = ((f,t) for t in range(b,f,-1))
        else:
            d = min(max(u for u,v in part) for part in sides)-a
            candidates = ((t,f) for t in range(a,f))
        for j,(s,t) in enumerate(candidates):
            if any(all(u<=s<t<=v for u,v in part) for part in sides):
                check(d==j,"按整数试通行与最小退回量不符")
                amounts.append(d)
                break
    check(len(amounts)==2,"至少要有一条能通过的单位行")
    return tuple(amounts)


def trees(path,f,out):
    """从根向下另建两棵树，再与不经树的逐行极大段清单比较。"""
    new = Counter()
    for up in (False,True):
        heights = [b-f if up else f-a for a,b in path]
        stops = Counter()
        walls = Counter()
        stack = [(0,len(path),0)]
        while stack:
            l,r,d = stack.pop()
            t = min(heights[l:r])
            check(d<t,"子批必须有新行")
            sealed = 0
            for k in (l-1,r):
                if 0<=k<len(path):
                    check(heights[k]<=d,"组内侧墙旁仍有新行")
                    sealed += 1
            check(sealed or not d,"非根必须有一面墙在组内")
            out["单侧封住"] += int(sealed==1)
            out["合批"] += 1
            out["省去中间层"] += t-d-1
            for h in range(d,t):
                y = f+h if up else f-h-1
                new[l,r,y] += 1
            i = l
            cuts = []
            while i<r:
                if i>l:
                    cuts.append(i)
                if heights[i]==t:
                    stops[i] += 1
                    i += 1
                else:
                    j = i
                    while i<r and heights[i]>t:
                        i += 1
                    stack.append((j,i,t))
            for i in cuts:
                k = i-1 if heights[i-1]==t else i
                check(heights[k]==t,"拆线相邻两项都继续")
                walls[k] += 1
        check(stops==Counter(range(len(path))),"每块必须各停一次")
        check(max(walls.values(),default=0)<=2,"一块供应了三道拆线")
    expected = set()
    for i,(a,b) in enumerate(path):
        for y in range(a,b):
            l,r = row(path,i,y)
            expected.add((l,r,y))
    check(new==Counter(expected),"合批后新行与真实极大段不同")
    out["新行"] += len(new)


def test_intervals(rng,out):
    choices = [(0,5),(1,4),(-1,5),(0,4),(2,6),(1,6),(-2,3)]
    for n in range(1,6):
        for path in product(choices,repeat=n):
            if any(p==q for p,q in pairwise(path)):
                continue
            out["小路径"] += 1
            for i,(a,b) in enumerate(path):
                for f in range(a+1,b):
                    dp,dm = losses(path,i,f)
                    out["双向检查"] += 1
                    out["翻向省费"] += int(dp>dm)
                    out["双向有损"] += int(min(dp,dm)>0)
            for f in range(1+max(a for a,b in path),min(b for a,b in path)):
                trees(path,f,out)
    for s in range(2,40):
        p = [(i,8*s+min(i,2*s-i)) for i in range(2*s+1)]
        for f in range(2*s+1,8*s):
            check(losses(p,s,f)==(s,0),"单峰例的两端代价不符")
        p = [(-max(0,s-abs(i-3*s)),12*s+max(0,s-abs(i-s))) for i in range(4*s+1)]
        for i,(a,b) in enumerate(p):
            f = rng.randrange(a+1,b)
            check(min(losses(p,i,f))==0,"双峰例找不到可通行端")
    for _ in range(48):
        path = [(0,1024)]
        for i in range(88):
            a,b = path[-1]
            u,v = rng.choice([(-1,1),(1,0),(2,-1),(0,2),(-1,0)])
            if i in (14,55):
                u,v = 80,85
            path.append((a+u,b+v))
        parts = list(groups(path,rng,out))
        d = [Q(0)]
        for (a,b),(c,e) in pairwise(path):
            d.append(d[-1]+min(Q(1),Q(1+abs(a-c)+abs(b-e),min(b-a,e-c))))
        for y in range(-20,1250,5):
            for l,r in {row(path,i,y) for i,(a,b) in enumerate(path) if a<=y<b}:
                size = sum(l<v and u<r for u,v in parts)
                check(size<=3+64*(d[r-1]-d[l]),"所遇组数超过行上变差界")
                out["分组检查"] += 1


def roof(y):
    k = y//1
    return -k*k-(2*k+1)*(y-k)


def chord(a,b,y):
    return a*b-(a+b)*y


def hit(a,b,m,c):
    """求倾斜直线和抛物线割线的交点横标。"""
    x = Q(a*b-c,a+b+m)
    check(min(a,b)<x<max(a,b) and m*x+c==chord(a,b,x)<=roof(x),"新弦交点不在实际层内")
    return x


def test_switches(out):
    for a,f,b in combinations(range(-4,6),3):
        for m,c in product(range(-10,11),range(-40,31)):
            sign = lambda y: m*y+c+y*y
            if sign(f)>=0:
                continue
            for t,q in ((b,a),(a,b)):
                if sign(t)<=0:
                    continue
                x = hit(f,t,m,c)
                if sign(q)<=0:
                    out["改用原端名单"] += 1
                    continue
                z = hit(f,q,m,c)
                check((x-f)*(z-f)<0,"翻向后的交点没有换侧")
                out["反向换弦"] += 1
                for u in range(min(q,f)+1,max(q,f)):
                    if sign(u)<0:
                        hit(u,q,m,c)
                        out["截短后近端"] += 1
                    elif sign(u)>0:
                        hit(u,f,m,c)
                        out["截短后远端"] += 1
                    else:
                        check(m*u+c==roof(u),"等高点不实")
                        out["截短后等高"] += 1
    for f,d,t in combinations(range(10),3):
        for y3 in range(3*f+1,3*d+1):
            y = Q(y3,3)
            z = Q(chord(f,d,y)+chord(f,t,y),2)
            for m in range(-24,2):
                c = z-m*y
                # 直接解两条弦的交点，验证至少有一处可沿原平面走到。
                good = False
                for b in (t,d):
                    if f+b+m==0:
                        continue
                    v = Q(f*b-c,f+b+m)
                    if f<=v<=y:
                        check(chord(f,t,v)<=m*v+c<=chord(f,d,v),"侧墙接触越界")
                        good = True
                check(good,"侧墙上的有效点没有击中任一条弦")
                out["侧墙双弦"] += 1


def test_strings(rng,out):
    """令真实顶面为逐行线性插值，两平面的实际交线横穿若干个根。"""
    for case in range(2400):
        n = rng.randrange(3,15)
        u = rng.randint(-8,8)
        v = rng.randint(-8,8)
        ys = [Q(u*(2*n)+1+2*x*(v-u),2*n) for x in range(n+1)]
        # g_1(x,y)=-2cy+c²-r²+ex，第二张面加上 y-y(x)。
        c = rng.randint(-6,6)
        rad = rng.randrange(2,12)
        e = rng.randint(-2,2)
        if case<96:
            # 首尾两根只共享中间宽根，横穿交段逐行移动到另一侧。
            n,c,rad,e = 6,3,5,0
            ys = [Q(2*x+1,2) for x in range(n+1)]
        z = [c*c-rad*rad+e*x-2*c*y for x,y in enumerate(ys)]
        roots = []
        flags = []
        for i in range(n):
            a = min(ys[i],ys[i+1])//1-rng.randrange(0,14)
            b = max(ys[i],ys[i+1])//1+1+rng.randrange(0,14)
            if case<96:
                a,b = (5 if i==n-1 else -100-case),(2 if i==0 else 100+case)
                check(all(chord(a,b,ys[x])<z[x]<roof(ys[x]) for x in (i,i+1)),"交空构造未严格横穿")
            if not all(chord(a,b,ys[x])<z[x]<roof(ys[x]) for x in (i,i+1)):
                roots.append(None)
                continue
            roots.append((a,b))
            out["横穿"] += 1
        for i,K in enumerate(roots):
            if K is None:
                flags.append((False,False))
                continue
            a,b = K
            pair = []
            for j in (0,1):
                def gap(x,y):
                    return c*c-rad*rad+e*x-2*c*y+j*(y-ys[x])+y*y
                ok = all(gap(x,y)>0 for x in (i,i+1) for y in (a,b))
                for y in (a,b-1):
                    l,r = i,i+1
                    while l and roots[l-1] and roots[l-1][0]<=y<roots[l-1][1]:
                        l -= 1
                    while r<n and roots[r] and roots[r][0]<=y<roots[r][1]:
                        r += 1
                    vals = [gap(x,h) for x,h in product((l,r),(y,y+1))]
                    if min(vals)<=0<=max(vals):
                        ok = False
                pair.append(ok)
            flags.append(tuple(pair))
        for i in range(n):
            lo,hi = -100,100
            reg = [True,True]
            for j in range(i,n):
                if roots[j] is None:
                    break
                a,b = roots[j]
                lo,hi = max(lo,a),min(hi,b)
                reg = [r and q for r,q in zip(reg,flags[j])]
                if j>i and any(reg):
                    check(lo<hi,"连续常规却没有公共行")
                    out["有常规标签的连续段"] += 1
                if lo>=hi:
                    check(not any(reg),"交空未留下两份记录")
                    out["行交空"] += 1


def main():
    rng = Random(4719697)
    out = Counter()
    test_intervals(rng,out)
    test_switches(out)
    test_strings(rng,out)
    for name in ("双向有损","反向换弦","截短后等高","单侧封住","非平凡批","行交空","有常规标签的连续段"):
        check(out[name]>0,"遗漏重要情形 "+name)
    print("换向、合批、单侧封口及交段复核通过",dict(sorted(out.items())))


if __name__=="__main__":
    main()
