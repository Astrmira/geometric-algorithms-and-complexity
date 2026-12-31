"""用标准库和整数运算复核幸福结局问题的两个归纳障碍。"""
from collections import Counter
from itertools import combinations

POINTS = (
    (69,159), (0,0), (2,2), (46,85), (55,80), (70,51), (70,79), (71,55),
    (71,133), (77,56), (78,54), (77,68), (78,67), (82,80), (87,77), (160,82),
)
COVER = (
    (1,4,5,6,7,8,12,13),
    (1,2,6,10,11,14,15,16),
    (2,3,4,5,7,8,9,11),
    (3,9,10,12,13,14,15,16),
)
SPIRAL = ((0,-3),(1,3),(2,1),(3,-2),(4,-2),(5,-3))
WALK = (2,3,5,6,5,4,1,4,3,2)

def area(a,b,c):
    """三点的有向二倍面积。"""
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])

def require(ok):
    if not ok:
        raise ArithmeticError("证书不成立")

def chain(seq):
    out=[]
    for p in seq:
        while len(out)>1 and area(out[-2],out[-1],p)<0:
            out.pop()
        out.append(p)
    return len(out)

def hull(points):
    order=sorted(points)
    return chain(order)+chain(reversed(order))-2

def measure(P):
    # 先核验一般位置，再用上下凸包分别计算极点数。
    require(all(area(*abc)!=0 for abc in combinations(P,3)))
    fives=set()
    six=Counter()
    for k in (5,6):
        for I in combinations(range(len(P)),k):
            h=hull(P[i] for i in I)
            if k==5 and h==5:
                fives.add(sum(1<<i for i in I))
            if k==6:
                six[h]+=1
    return fives,six

def balance():
    fives,six=measure(POINTS)
    require(six=={3:2626,4:4205,5:1177} and len(fives)==400)
    # 子集若包含凸五边形，则无论凸包是否另有顶点，都不能保留。
    full=(1<<16)-1
    has=bytearray(1<<16)
    for x in fives:
        has[x]=1
    for i in range(16):
        for x in range(1<<16):
            if x>>i&1 and has[x^(1<<i)]:
                has[x]=1
    counts=Counter(x.bit_count() for x in range(1<<16) if not has[x])
    require(max(counts)==8 and counts[8]==599)
    require(all(has[x] or has[full^x] for x in range(1<<16)))
    require(all(len(set(I))==8 and not has[sum(1<<(i-1) for i in I)] for I in COVER))
    require(Counter(i for I in COVER for i in I)==Counter({i:2 for i in range(1,17)}))
    print("十六点核验通过。凸五边形有",len(fives),"个，六点子集按凸包顶点数分布为",dict(sorted(six.items())))
    print("无凸五边形子集按大小分布为",dict(sorted(counts.items())))
    print("不存在同时避开凸五边形的互补两组，给定四组恰好覆盖每个点两次。")

def winding():
    fives,_=measure(SPIRAL)
    require(not fives and any(hull(T)==4 for T in combinations(SPIRAL,4)))
    path=[SPIRAL[i-1] for i in WALK]
    require(path[0]==path[-1])
    steps=[(b[0]-a[0],b[1]-a[1]) for a,b in zip(path,path[1:])]
    # 以正横轴为切口。相邻有向边不重合，遇到极角下降就进入下一周。
    def half(v):
        x,y=v
        return int(y<0 or (y==0 and x<0))
    def precedes(u,v):
        if half(u)!=half(v):
            return half(u)<half(v)
        cross=area((0,0),u,v)
        require(cross!=0)
        return cross>0
    turns=sum(not precedes(u,v) for u,v in zip(steps,steps[1:]+steps[:1]))
    require((len(steps),turns)==(9,2))
    print("六点核验通过。最大凸子集有四点，闭路九条边绕两周。")

if __name__=="__main__":
    balance()
    winding()
