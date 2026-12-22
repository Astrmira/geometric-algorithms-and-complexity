"""最大面长 24 的末余数类。逐项构造短缝实例，核对球面、载荷和中段范数。"""
from collections import Counter, defaultdict
from itertools import combinations
from math import isqrt


SMALL = [
    ([[0,1,11],[0,1,14],[0,5,11],[0,5,12],[0,12,13],[0,13,14],[1,2,4],[1,2,7],[1,4,14],[1,7,11],[2,4,8],[2,7,17],[2,8,9],[2,9,17],[3,5,8],[3,5,11],[3,6,11],[3,6,16],[3,8,10],[3,10,16],[4,5,8],[4,5,12],[4,12,14],[6,7,11],[6,7,17],[6,16,17],[8,9,10],[9,10,15],[9,15,17],[10,15,16],[12,13,14],[15,16,17]],
     [[6,7,4],[9,15,4],[10,15,2],[10,16,2],[15,16,2],[12,14,3],[12,13,1],[13,14,1]]),
    ([[0,1,2],[0,1,10],[0,2,3],[0,3,4],[0,4,15],[0,10,15],[1,2,3],[1,3,6],[1,6,10],[3,4,6],[4,5,7],[4,5,15],[4,6,7],[5,7,8],[5,8,25],[5,15,20],[5,20,25],[6,7,11],[6,10,11],[7,8,12],[7,11,12],[8,9,13],[8,9,25],[8,12,13],[9,13,14],[9,14,26],[9,25,26],[10,11,16],[10,15,16],[11,12,17],[11,16,17],[12,13,18],[12,17,18],[13,14,19],[13,18,19],[14,19,29],[14,26,27],[14,27,29],[15,16,20],[16,17,21],[16,20,21],[17,18,22],[17,21,22],[18,19,23],[18,22,23],[19,23,24],[19,24,29],[20,21,26],[20,25,26],[21,22,27],[21,26,27],[22,23,28],[22,27,28],[23,24,28],[24,28,29],[27,28,29]],
     [[1,2,1],[1,3,3],[2,3,1],[9,25,4],[23,24,4],[24,28,2],[24,29,2],[28,29,2]]),
]
# 前六十六个核的顶点数、格向量和缝宽。
CASES = [
    (42, 5, 5, 2),
    (54, 7, 4, 2),
    (66, 11, 0, 3),
    (78, 10, 3, 3),
    (90, 12, 1, 3),
    (102, 10, 5, 3),
    (114, 9, 7, 3),
    (126, 14, 1, 3),
    (138, 12, 5, 3),
    (150, 11, 7, 3),
    (162, 15, 8, 9),
    (174, 13, 6, 3),
    (186, 11, 9, 3),
    (198, 17, 4, 6),
    (210, 13, 8, 3),
    (222, 15, 8, 6),
    (234, 17, 4, 3),
    (246, 20, 9, 12),
    (258, 15, 8, 3),
    (270, 17, 6, 3),
    (282, 18, 7, 6),
    (294, 21, 1, 3),
    (306, 16, 9, 3),
    (318, 18, 7, 3),
    (330, 21, 5, 6),
    (342, 15, 13, 6),
    (354, 16, 11, 3),
    (366, 21, 5, 3),
    (378, 15, 13, 3),
    (390, 23, 3, 3),
    (402, 25, 0, 3),
    (414, 18, 11, 3),
    (426, 20, 9, 3),
    (438, 17, 13, 3),
    (450, 21, 10, 6),
    (462, 17, 15, 6),
    (474, 19, 12, 3),
    (486, 21, 10, 3),
    (498, 17, 15, 3),
    (510, 27, 2, 3),
    (522, 23, 10, 6),
    (534, 19, 14, 3),
    (546, 29, 0, 3),
    (558, 23, 10, 3),
    (570, 28, 3, 3),
    (582, 23, 12, 6),
    (594, 27, 7, 6),
    (606, 21, 14, 3),
    (618, 23, 12, 3),
    (630, 27, 7, 3),
    (642, 22, 15, 6),
    (654, 24, 13, 6),
    (666, 25, 11, 3),
    (678, 22, 15, 3),
    (690, 24, 13, 3),
    (702, 30, 5, 3),
    (714, 29, 7, 3),
    (726, 35, 4, 12),
    (738, 32, 3, 3),
    (750, 22, 17, 3),
    (762, 36, 7, 15),
    (774, 26, 13, 3),
    (786, 21, 19, 3),
    (798, 24, 17, 6),
    (810, 33, 4, 3),
    (822, 25, 18, 9),
]


def reach(graph):
    seen = set()
    stack = [next(iter(graph))]
    while stack:
        a = stack.pop()
        if a not in seen:
            seen.add(a)
            stack.extend(graph[a]-seen)
    return seen


def triangulation(faces,n):
    """检查抽象复形为连通闭曲面，逐条链接是圈，欧拉特征为二。"""
    edges = Counter()
    links = defaultdict(lambda: defaultdict(set))
    assert len(faces)==2*n-4 and len({tuple(sorted(f)) for f in faces})==len(faces)
    for a,b,c in faces:
        assert a<b<c
        edges.update([(a,b),(b,c),(a,c)])
        for u,v,w in ((a,b,c),(b,c,a),(c,a,b)):
            links[u][v].add(w)
            links[u][w].add(v)
    assert len(edges)==3*n-6 and set(edges.values())=={2}
    assert len(links)==n and len(reach({a:set(g) for a,g in links.items()}))==n
    for g in links.values():
        assert all(len(v)==2 for v in g.values()) and len(reach(g))==len(g)
    return {a:len(g) for a,g in links.items()}, edges


def check(h,faces,loads,expand=True):
    faces = [tuple(sorted(f)) for f in faces]
    degrees,edges = triangulation(faces,h)
    used = Counter()
    extra = {}
    for a,b,v in loads:
        e = tuple(sorted((a,b)))
        assert e in edges and e not in extra and v>0 and type(v)==int
        extra[e]=v
        used[a]+=v
        used[b]+=v
    assert sum(extra.values())==19
    assert Counter(4*d+used[a] for a,d in degrees.items())=={14:1,24:h-1}
    if not expand:
        return
    # 每个原三角形先放一个中心，每个原边的两侧各堆叠一次，额外载荷只走一侧。
    cursor = max(degrees)+1
    out = []
    for f in faces:
        center = cursor
        cursor+=1
        for a,b in combinations(f,2):
            c = center
            for _ in range(1+extra.pop((a,b),0)):
                out.extend([(a,c,cursor),(b,c,cursor)])
                c = cursor
                cursor+=1
            out.append((a,b,c))
    deg2,edges2 = triangulation([tuple(sorted(f)) for f in out],9*h+3)
    assert not extra and len(out)==18*h+2
    assert Counter(deg2.values())=={3:6*h-12,4:19,6:2*h-4,14:1,24:h-1}
    assert sum(v*(v-1)//2 for v in deg2.values())-len(edges2)==297*h-170
    if h<=30:
        assert sum(not x.isdisjoint(y) for x,y in combinations(list(map(set,out)),2))==297*h-170


def lattice_core(h,a,b,v):
    """在三倍轴坐标中操作。面心和接缝端点都是整数点。"""
    N=a*a+a*b+b*b
    assert 2*N-4*v*v-8==3*h
    modulus=12*N
    def key(x,y):
        return ((2*(a+b)*x+2*b*y)%modulus,(-2*b*x+2*a*y)%modulus)
    def vertex(i,j):
        return labels[key(3*i,3*j)]

    labels = {key(0,0):0}
    xy = [(0,0)]
    for i,j in xy:
        for k,l in ((i+1,j),(i,j+1)):
            q = key(3*k,3*l)
            if q not in labels:
                labels[q]=len(xy)
                xy.append((k,l))
    assert len(xy)==4*N
    rotation = [vertex(-j,i+j) for i,j in xy]
    orbits=[]
    for k in range(len(xy)):
        r=k
        for _ in range(5):
            r=rotation[r]
            k=min(k,r)
        orbits.append(k)
    adjacent = [[vertex(i+x,j+y) for x,y in
                 ((1,0),(0,1),(-1,1),(-1,0),(0,-1),(1,-1))] for i,j in xy]

    def rim(start,radius):
        seen=set()
        boundary={start}
        for _ in range(radius):
            seen.update(boundary)
            boundary={q for p in boundary for q in adjacent[p]}-seen
        graph={}
        for k in boundary:
            graph[orbits[k]]={orbits[j] for j in adjacent[k] if j in boundary and orbits[j]!=orbits[k]}
        assert all(len(row)==2 for row in graph.values())
        corner = next(k for k in boundary if sum(j in seen for j in adjacent[k])==1)
        ring=[orbits[corner]]
        while len(ring)<len(graph):
            ring.append(min(graph[ring[-1]]-set(ring)))
        return {orbits[k] for k in seen},ring
    omit1,cap = rim(vertex(0,0),4)
    omit2,mid = rim(vertex(a,b),1)
    omit = omit1|omit2
    assert len(cap)==4 and len(mid)==3
    ox,oy=2*(a-b),2*(a+2*b)
    cx,cy=ox-2*v,oy+4*v
    def sew(k):
        i,j=xy[k]
        x=cx+3*j-cy
        y=cx+2*cy-3*i-3*j
        assert x%3==y%3==0
        return vertex(x//3,y//3)

    # 两个旋转中心的删去六边形，边界仅保留第一条缝上的代表。
    interior,border,seam = set(),set(),set()
    for x in range(-4*v,4*v+1):
        for y in range(-4*v,4*v+1):
            z=max(abs(x+2*y),abs(2*x+y),abs(x-y))
            if z>6*v:
                continue
            region=interior if z<6*v else border
            region.add(key(ox+x,oy+y))
            region.add(key(-ox+x,-oy+y))
            if x+2*y==6*v and -2*v<x<2*v:
                seam.add(key(ox+x,oy+y))
    parent = list(range(len(xy)))
    def leader(k):
        while parent[k]!=k:
            k=parent[k]
        return k
    for k,(i,j) in enumerate(xy):
        if key(3*i,3*j) in seam:
            parent[leader(orbits[k])]=leader(orbits[sew(k)])
    faces=set()
    def add(*triple):
        assert len(set(triple))==3
        faces.add(tuple(sorted(triple)))
    for k,(i,j) in enumerate(xy):
        u,w,t=vertex(i+1,j),vertex(i,j+1),vertex(i+1,j+1)
        for shift,f in [(1,(k,u,w)),(2,(t,u,w))]:
            if any(orbits[l] in omit for l in f):
                continue
            center=key(3*i+shift,3*j+shift)
            if center in interior or (center in border and center not in seam):
                continue
            if center in seam:
                f=tuple(sew(l) if key(3*xy[l][0],3*xy[l][1]) in interior else l for l in f)
            add(*(leader(orbits[l]) for l in f))
    s,A,B,X=range(len(xy),len(xy)+4)
    t,u,p,q=cap
    for tri in [(s,A,B),(s,B,X),(s,X,A),(A,B,p),(B,X,q),(X,A,u),
                (B,p,q),(X,q,t),(X,t,u),(A,u,p),mid]:
        add(*tri)
    loads=[(s,A,1),(s,B,1),(A,B,3)]+[(i,j,2) for i,j in combinations(mid,2)]
    deg,edges=triangulation(faces,h)
    ends={i for i,d in deg.items() if d==5}-{A,B,*mid}
    assert len(ends)==4
    loads.extend((i,j,4) for i,j in edges if i in ends and j in ends)
    return faces, loads


def intermediate():
    """公差为十八的每个目标数只接受严格大于宽度护栏的范数。"""
    limit = 4000000
    ok = bytearray(2*limit)
    small = {}
    for a in range(isqrt(2*limit-1)+1):
        for b in range(a+1):
            n=a*a+a*b+b*b
            if n>=len(ok):
                break
            ok[n]=1
            if n<=10000:
                small[n]=(a,b)
    rest = []
    max_v = 0
    count=0
    for t in range(1255,limit,18):
        count+=1
        v=12
        while t+2*v*v>(2*v+20)**2 and not ok[t+2*v*v]:
            v+=3
        if t+2*v*v>(2*v+20)**2:
            max_v=max(max_v,v)
        else:
            for v in (3,6,9):
                n=t+2*v*v
                if n>(2*v+20)**2 and n in small:
                    a,b=small[n]
                    rest.append(((2*t-8)//3,a,b,v))
                    break
            else:
                raise ValueError(f"缺少目标参数 {t}")
    assert len(rest)==34 and max_v==63
    print(f"中段筛过 {count} 个目标；长缝最大首个可用参数为 {max_v}，另有 {len(rest)} 个短缝实例。")
    return rest


def main():
    if not __debug__:
        raise RuntimeError("请使用正常模式启用断言。")
    for h,(faces,loads) in zip((18,30),SMALL):
        check(h,faces,loads)
    assert [item[0] for item in CASES]==list(range(42,823,12))
    extra = intermediate()
    for h,a,b,v in CASES+extra:
        core,loads=lattice_core(h,a,b,v)
        check(h,core,loads)
    print("102 个逐项实例的三角球、逐点载荷、展开后面数和相交面对数全部通过。")


if __name__=="__main__":
    main()
