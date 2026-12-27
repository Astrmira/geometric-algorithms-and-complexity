"""用有限高度核对切换等号，并从原始字条件独立重建支撑图计数。"""
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import combinations, product


def switches():
    """多项式恒等式使用整数系数，有限高度只作回归检查。"""
    cases = equal = 0
    for q in range(2, 6):
        for x in product(range(4), repeat=q):
            other = [max(x[:i] + x[i+1:]) for i in range(q)]
            for good in product((0, 1), repeat=q):
                y = [max(other[i], x[i]+1) if good[i] else other[i] for i in range(q)]
                gain = sum(y)-sum(x)
                s = sum(good)
                assert 2*s <= q+gain and (q-2)*s <= (q-1)*gain
                cases += 1
                if q == 2:
                    continue
                assert (q-2)*sum(abs(a-b) for a, b in zip(x,y)) <= q*gain
                err = 1 + gain - s
                assert err >= 0
                if err:
                    assert gain <= q*err
                    continue
                equal += 1
                assert s == q-1 and x[good.index(0)] == min(x)+1
                assert all(a == min(x)+1-f and b == min(x)+f for a,b,f in zip(x,y,good))
                old, new = Counter(x), Counter(y)
                for j in range(6):
                    assert (q-1)*new[j]+new[j-1] == old[j]+(q-1)*old[j-1]
    return cases, equal


def layer(v):
    return v//27


def fibers():
    """由内部三位字的相等与改变生成所有精确三元组。"""
    words = list(product(range(3), repeat=3))
    index = {w:i for i,w in enumerate(words)}
    triples = set()
    for a,b in product(words,repeat=2):
        for lo,hi in product(range(2),repeat=2):
            path = ([index[b]] if lo else [])
            for j in range(3):
                if a[j] == b[j]:
                    path.append(27*(j+1)+index[a[:j]+b[j:]])
            if hi:
                path.append(108+index[a])
            if len(path)==3:
                triples.add(tuple(path))
    blocks = []
    for j in range(3):
        groups = defaultdict(list)
        for i,w in enumerate(words):
            groups[w[:j]+w[j+1:]].append(i+j*27)
        for L in groups.values():
            edges = {(i,k+54) for i in L for k in L if k!=i}
            edges.update((i,i+27) for i in L)
            edges.update((i+27,i+54) for i in L)
            blocks.append((j,edges))
    return words,triples,blocks


def coefficients(words,triples,blocks):
    pairs = defaultdict(set)
    for t in triples:
        for e in combinations(t,2):
            pairs[e].add(t)
    assert len(triples)==621 and len(pairs)==1107 and len(blocks)==27
    budget = Counter({(a,b):2*sum(layer(a)<=cut<layer(b) for cut in (1,2)) for a,b in pairs})
    linear = Counter({v:-8 for v in range(135)})
    for j,edges in blocks:
        w = (4,2,4)[j]
        assert len(edges)==12 and edges<=pairs.keys()
        degree = Counter(v for e in edges for v in e)
        for v,d in degree.items():
            linear[v] -= w*(d-1)
        for e in edges:
            budget[e] += w
        if j!=1:
            opposite = Counter(v for e in edges if 2 in map(layer,e) for v in e)
            assert sum(opposite.values())==18
            assert all(opposite[v]==(2,1,3,1,2)[layer(v)] for v in degree)
    special = {(0,1,3):(1,0,0,2),(0,1,4):(0,0,0,4),
               (0,3,4):(0,4,0,0),(1,3,4):(1,2,0,0)}
    costs = {}
    for t in triples:
        a,*b = special.get(tuple(map(layer,t)),(2,0,0,0))
        assert 2*a+sum(b)==4
        for i,v in enumerate(t):
            edge = t[:i]+t[i+1:]
            cost = a + sum(b)-b[i]
            budget[edge] -= cost
            costs[t,v] = (edge,cost)
    assert all(r>=0 and (r==0 or len(pairs[e])==1) for e,r in budget.items())
    quad = set()
    for y in range(54,81):
        left = [x for x in range(54) if (x,y) in pairs]
        right = [z for z in range(81,135) if (y,z) in pairs]
        assert len(left)==len(right)==4
        for x,z in product(left,right):
            if (x,z) not in pairs:
                continue
            assert (x,z) not in quad
            assert pairs[x,z]=={(x,y,z)} and budget[x,z]==2
            quad.add((x,z))
    assert len(quad)==243
    assert max(sum(tuple(sorted((u,y))) in pairs for y in range(54,81))
               for u in range(135) if layer(u)!=2)<=3
    quadratic, cubic = Counter(), {}
    for t in triples:
        s = {}
        for v in t:
            edge,cost = costs[t,v]
            s[v] = max(0,4-cost-budget[edge])
            linear[v] += s[v]
        for u,v in combinations(t,2):
            quadratic[u,v] += 4-s[u]-s[v]
        cubic[t] = sum(s.values())-8
    assert max(cubic.values())<=0
    assert all(linear[v]==(16,-2,-22,-2,16)[layer(v)] for v in range(135))
    for (u,v),cost in quadratic.items():
        a,b = layer(u),layer(v)
        diff = {j for j,(x,y) in enumerate(zip(words[u%27],words[v%27])) if x!=y}
        want = 0
        if a+1==b and not diff:
            want = 22 if a in (0,3) else 6
        if a+2==b and diff=={a}:
            want = 2 if a==1 else 6
        assert cost==want
        if cost==2:
            assert cubic[u-27,u,v]==cubic[u,v,v+27]==-4
    for y,z in combinations(range(54,81),2):
        assert sum(quadratic[tuple(sorted((v,y)))]==quadratic[tuple(sorted((v,z)))]==6
                   for v in range(135) if layer(v) in (0,4))<=1


def counts(edges):
    """在一个九点块上枚举圈秩，九个不交块用三变量卷积。"""
    vertices = sorted({v for e in edges for v in e})
    modes = Counter()
    for subset in product((False,True), repeat=9):
        chosen = {v for v,keep in zip(vertices,subset) if keep}
        components = [{v} for v in chosen]
        rank = 0
        for i,j in edges:
            if i not in chosen or j not in chosen:
                continue
            a,b = (next(t for t in components if v in t) for v in (i,j))
            if a==b:
                rank += 1
            else:
                a.update(b)
                components.remove(b)
        if rank:
            occ = tuple(sum(layer(v)==k for v in chosen) for k in range(3))
            modes[occ] = max(rank,modes[occ])

    @lru_cache(None)
    def price(x,y,z,n=9):
        if n==0:
            return 0
        return max([0]+[r+price(x-i,y-j,z-k,n-1) for (i,j,k),r in modes.items()
                        if i<=x and j<=y and k<=z])

    def bound(e,m,c):
        cycles = max(4*price(i,j,c)+2*price(j,c,m-j)+4*price(c,m-j,e-i)
                     for i in range(e+1) for j in range(m+1))
        h = min(4*c,2*e,e*c)
        if c==2:
            h = min(h,e+1)
        value = 2054+16*e+20*min(e,m)-22*c+6*(h+min(2*c,m))+cycles
        return 3*value-2*(144-2*e-m-6*c)

    best,values = 0,[]
    for k in range(27):
        best = max(best,max(bound(e,m,k-e-m) for e in range(k+1) for m in range(k-e+1)))
        values.append(best)
    assert [values[j] for j in (0,9,12,25,26)]==[5874,6390,6578,7434,7498]
    return [v//12 for v in values]


def ten_sites():
    """直接读取附录 B 的整数表，避免复制坐标时产生第二套数据。"""
    import re
    from pathlib import Path
    body = (Path(__file__).resolve().parent.parent/'chapters/appendix-sites.tex').read_text(encoding="utf8")
    a,b = body.split('For attainment use the following two rows',1)[1].split('For row $i$ and column $j$',1)
    def triples(text):
        return [tuple(map(int,row)) for row in re.findall(r'\((-?\d+),(-?\d+),(-?\d+)\)',text)]
    points = triples(a)
    centers = triples(b.split(r'\begin{array}',1)[1].split(r'\end{array}',1)[0])
    assert len(set(points))==len(points)==10 and len(centers)==19
    gaps = []
    for i,j in product(range(5),repeat=2):
        if i==j or (i,j)==(4,3):
            continue
        center = centers[len(gaps)]
        inside = {5+i}|(set(range(5))-{i,j})
        scores = [sum((x-y)**2 for x,y in zip(p,center)) for p in points]
        gaps.append(min(scores[x] for x in range(10) if x not in inside)-max(scores[x] for x in inside))
    assert min(gaps)==5
    print("十点表验证通过，十九项最小平方距离差为",min(gaps))

if __name__=='__main__':
    if not __debug__:
        raise RuntimeError("不能关闭断言")
    print("切换核验总数与等号数",*switches())
    ten_sites()
    words,triples,blocks = fibers()
    coefficients(words,triples,blocks)
    print("从零至二十六个离群点的上界",counts(blocks[0][1]))
    assert 2054-96+8*54+10*9 < 4*621
    print("全表支撑图的欧拉亏格至少为 55")
