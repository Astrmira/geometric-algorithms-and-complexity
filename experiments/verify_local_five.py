"""复算球面、平面及多项式三次曲线上的局部五点遗漏阈值。"""
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import combinations


def opposite(faces):
    sides = {}
    for a, b, c in faces:
        for i, j, k in ((a,b,c), (b,c,a), (c,a,b)):
            assert (i,j) not in sides
            sides[i,j] = k
    assert all((j,i) in sides for i,j in sides)
    return sides


def canonical(faces):
    """从有向边、曲面方向和邻接顺序恢复全图，取字典序最小的完整标号。"""
    side = opposite(faces)
    degree = Counter(a for a,b in side)
    key = min((degree[a],degree[b]) for a,b in side)
    best = None
    for a,b in side:
        if (degree[a],degree[b]) != key:
            continue
        for rev in [False,True]:
            label = {a:0,b:1}
            queue = [(a,b),(b,a)]
            seen = set()
            out = []
            for x,y in queue:
                if (x,y) in seen:
                    continue
                z = side[y,x] if rev else side[x,y]
                label.setdefault(z,len(label))
                out.extend((label[x],label[y],label[z]))
                seen.update([(x,y),(y,z),(z,x)])
                queue.extend([(z,y),(x,z)])
            assert len(out) == 3*len(faces)
            if best is None or out < best:
                best = out
    return tuple(best)


def links(n,faces):
    side = opposite(faces)
    rings = []
    for v in range(n):
        start = min(j for i,j in side if i==v)
        ring = [start]
        while side[v,ring[-1]] != start:
            nxt = side[v,ring[-1]]
            assert nxt not in ring
            ring.append(nxt)
        assert len(ring)==sum(i==v for i,j in side)
        rings.append(tuple(ring))
    return rings


def split(n,graphs):
    out = {}
    for faces in graphs:
        for v,ring in enumerate(links(n,faces)):
            rest = [f for f in faces if v not in f]
            for i,j in combinations(range(len(ring)),2):
                a,b = ring[i],ring[j]
                made = rest + [(v,n,a),(n,v,b)] + [
                    (v if i<=k<j else n, t, ring[(k+1)%len(ring)])
                    for k,t in enumerate(ring)]
                out[canonical(made)] = made
    return list(out.values())


@lru_cache(None)
def triangulations(poly):
    if len(poly)<3:
        return [()]
    out = []
    for i in range(1,len(poly)-1):
        for left in triangulations(poly[:i+1]):
            for right in triangulations(poly[i:]):
                out.append(left+right+((poly[0],poly[i],poly[-1]),))
    return out


def viable(n,faces):
    """每个顶点选一个删除后补盘。只用交替性和支撑面的定向体积符号。"""
    index = {f:i for i,f in enumerate(combinations(range(n),4))}
    def force(tris,v=None):
        pos = neg = 0
        for f in tris:
            for j in range(n):
                if j in f:
                    continue
                row = f+(j,)
                bit = 1<<index[tuple(sorted(row))]
                if (sum(x>y for x,y in combinations(row,2))%2) ^ (j==v):
                    neg |= bit
                else:
                    pos |= bit
        return pos,neg
    plus,minus = force(faces)
    assert not (plus & minus)
    rest = [set(s) for s in combinations(range(n),5) if not any(set(f)<=set(s) for f in faces)]
    need = (1<<len(rest))-1
    domains = []
    for v,poly in enumerate(links(n,faces)):
        choices = []
        path_hits = {}
        for a,b in combinations(poly,2):
            path_hits[frozenset((a,b))] = sum(1<<j for j,r in enumerate(rest) if {a,b,v}<=r)
        for tr in triangulations(poly):
            p,m = force(tr,v)
            if (p | plus) & (m | minus):
                continue
            hit = 0
            for f in tr:
                for a,b in combinations(f,2):
                    hit |= path_hits[frozenset((a,b))]
            choices.append((p,m,hit))
        domains.append(choices)

    def dfs(ds,p,m,uncovered):
        if not ds:
            return not uncovered
        live = []
        any_hit = 0
        for choices in ds:
            take = [item for item in choices if not ((p & item[1]) | (m & item[0]))]
            if not take:
                return False
            for choice in take:
                any_hit |= choice[2]
            live.append(take)
        if uncovered & ~any_hit:
            return False
        idx = min(range(len(live)),key=lambda k:len(live[k]))
        options = live.pop(idx)
        return any(dfs(live,p|a,m|b,uncovered & ~h) for a,b,h in options)
    return dfs(domains,plus,minus,need)


def hulls():
    tables = [[(0,1,2),(0,2,3),(0,3,1),(1,3,2)]]
    for n,num in enumerate([1,1,2,5,14,50,233],4):
        assert len(tables)==num
        if n in (9,10):
            passed = sum(viable(n,f) for f in tables)
            print(f"凸位置 {n} 点，共 {num} 张剖分，消去后剩余 {passed} 张。")
            assert passed == (30 if n==9 else 0)
        if n<10:
            tables = split(n,tables)


def disks():
    pts = [(-6,3),(-1,-2),(-1,-4),(-2,-6),(3,1),(-1,4),(-5,-5),(-3,-3),(0,-6)]
    table = {
        14: [308,740,2510,4213],
        22: [72,-414,432,82],
        35: [3710,10080,-19600,-47705],
        49: [3920,10636,-20738,-50405],
        50: [2590,7024,-13682,-33325],
        73: [432,30690,13400,124497],
        76: [366,2072,3790,11004],
        97: [930,20664,-5774,27940],
        131: [3710,36560,6880,31735],
        134: [2520,14110,10,-28730],
        140: [1092,6294,7988,16823],
        146: [3616,6312,0,-55128],
        161: [138,3042,-4286,-6218],
        162: [2862,10206,-4158,-55027],
        193: [1300,17428,7018,24989],
        194: [3050,40852,16462,58501],
        196: [106,1158,638,1906],
        200: [110,1540,660,2320],
        262: [1742,-16736,19420,13381],
        268: [1092,-10506,12188,8423],
        274: [82,-582,490,-14],
        276: [50,-346,302,10],
        280: [432,-14558,12250,27101],
        304: [582,-22718,-1166,-27954],
        328: [810,4232,9820,29751],
    }
    for mask,(a,b,c,d) in table.items():
        values = [a*(x*x+y*y)+b*x+c*y+d for x,y in pts]
        assert a>0 and all(values) and mask.bit_count()==3
        assert mask == sum(1<<i for i,x in enumerate(values) if x<0)
    for f in combinations(range(9),5):
        assert any(mask & sum(1<<i for i in f) == mask for mask in table)
    print("九点圆盘的 25 个严格三点迹覆盖全部 126 个五元组。")


def cubic_clauses():
    """按字典序重建三元、五元、六元字母及全部必要子句。"""
    n = 11
    triples,fives,sixes = [list(combinations(range(n),k)) for k in (3,5,6)]
    idx = {w:i+1 for i,w in enumerate(triples+fives+sixes)}
    assert len(idx)==1089
    for k in (111,115,160,189,285,287,356,385):
        yield tuple(idx[t] for t in combinations(fives[k],3))
    for f in fives:
        yield (-idx[f[::2]],idx[f])
        for a in range(n):
            if a not in f:
                yield (-idx[tuple(sorted((a,*f[1::2])))],-idx[f])
    for s in sixes:
        above = idx[s]
        sub = [idx[tuple(y for y in s if y!=x)] for x in s]
        for a,b in zip(sub,sub[1:]):
            yield (-above,-a,b)
            yield (above,a,-b)
        for x in s:
            if x+1<n and x+1 not in s:
                yield (-above,idx[tuple(y+(y==x) for y in s)])


def proof_check():
    """每次只在现有子句中假设目标子句为假，逐字传播至出现矛盾。"""
    additions = [
        [412,-630,68,55,57,71,60,78,415,429],
        [378,-175,630],
        [412,-630,55,57,381,60,68,71,415],
        [378,-166,630],
        [-11],
        [-907,378,-914,-1005,-994,-987,-985,-905,-630,-1012,-1010,-949,-944,-937,-935,-881,-894,-891,-889,-895,-885],
        [412,-630,68,71,55,57,60,-942,-943,-939,-940,-937],
        [-994,60,101,55,90,103,92,415,57,68,71,94,-1005,-1002,-990,-1070,-1035,-949,-944,-947,-940,-959,-904,-953,-943,-924,-918],
        [160,60,101,55,90,103,92,144,108,94,421,57,68,71,78,127,152,-990,-940,-959,-924],
        [57,60,68,78,127,71,55,152,-137],
        [-1064,60,68,78,71,55,57,94,429,90,92,101,103,-1005,-1087,-1040,-949,-993,-913,-1001,-967,-943,-946,-932],
        [-827,-120],
        [-996,-152,13,15,26,90,92,101,137,-1001],
        [55,-575,78,101,90,60,92,71,120,57,13,68,15,137,-996,-1001,-827],
        [-1082,60,92,90,78,15,103,-1064,-1071,108,-1076,-1067,101,13,94,55,57,120,68,71,137,-996,-1001,-827],
        [-1071,60,68,78,55,120,57,92,90,71,-1082,101,94,103,-1064,-1076,-1067,13,-996,-1001,-827,-949,-1005,-1087,-1040,-993,-913,-967,-943,-946,-932],
        [-78,-681],
        [-1071,60,68,78,55,57,71,92,120,90,-1082,94,-1064,-1076,-1067,-996,-1001,-827,-949,-1005,-1087,-1040,-993,-913,-967,-943,-946,-932,-630,-942,-939,-940,-937],
        [-71,-667],
        [-630],
        [559,137,349,26,28,30,37,139,-1002,39,609],
        [-68],
        [137,870,119,41,37,23,34,21,117,126,39,19,303,358,349],
        [137,-92,71,55,57,60,78],
        [487,-623,-1001],
        [37,-152,92,101,90,137],
        [137,855,92,101,90,28,331,37,332,316],
        [37,137,78,55,57,60,90,101,120,71,117,92],
        [57,60,78,120,55,90,117,101,71,137,92],
        [55,137,78,120,57,90,92,101,60,71],
        [55,-101,120,57,60,71,78],
        [-855,-604,331],
        [1011,-502,512],
        [-502,-127],
        [1030,-502,558],
        [55,137,78,71,57,92,60,120],
        [57,-37,55,29,27,91,16,93,14,141],
        [137,60,78,55,57,71],
        [57,60,78,55,71],
        [827,-271,575],
        [-26,-484],
        [-838,-484,470],
        [1007,-502,573],
        [-78],
        [483,-622,-869],
        [869,-342,588],
        [137,-342,483,101,92,90,-381,551,-396,105,103,98,83,126,96,117,119,85,588],
        [-312,342,825],
        [137,-28,117,101,90,-381,-396,105,98,96,92],
        [137,-26,105,98,96,117,-393,-381,92,90,101,-396],
        [85,-94,119,98,151,126,96,117,105,-396,-386,-381],
        [-37,-103,55,91,57,16,93,14,141],
        [85,-94,98,151,126,96,117,105,-396,-386,-381],
        [-830,137,568,92,103,94,90,101,498],
        [-37,-139,55,91,57,16,93,14,141,721,719],
        [85,-108,105,98,151,126,96,117,-396,91,16,93,14,141,-395],
        [233,-627,-361,55,57,117,721,91,-37,16,93,14,141,725,722],
        [-470,-627,-29],
        [723,-27],
        [55,137,117,57,90,101,92,91,16,93,14,105,98,96,-396,-395,-386,-381,13,15,-393],
        [-60,137,55,57],
        [55,137,57],
        [-57,137],
        [506,-529,-830],
        [506,-551,575,-838,-531],
        [506,-551,575,-848,-531],
        [-1045,-551,575,506,-531],
        [506,-551,575,-381,-531],
        [389,888,-376],
        [-376,-103],
        [-376,927,469],
        [-376,-139],
        [139,137,101,92,90,94,103,29,91,27,16,93,14,28,26,13,15],
        [137],
        [-101],
        [-55],
        [-395,-141,-393,-396],
        [-313,826],
        [346,724,-225],
        [-315,331],
        [361,-331],
        [296,-361,-280],
        [-859,-361],
        [-29],
        [-859],
        [],
    ]
    incidence = defaultdict(list)
    clauses = []
    def insert(c):
        for literal in c:
            incidence[literal].append(len(clauses))
        clauses.append(c)
    for c in cubic_clauses():
        insert(c)
    assert len(clauses)==9122 and len(additions)==86 and additions[-1]==[]
    for c in additions:
        assert len(set(map(abs,c)))==len(c)
        assert all(1<=abs(x)<=1089 for x in c)
        todo = [-x for x in c]+[w[0] for w in clauses if len(w)==1]
        known = set()
        contradiction = False
        for term in todo:
            if term in known:
                continue
            if -term in known:
                contradiction = True
                break
            known.add(term)
            for k in incidence[-term]:
                possible = [a for a in clauses[k] if -a not in known]
                if not possible:
                    contradiction = True
                    break
                if len(possible)==1:
                    todo.extend(possible)
            if contradiction:
                break
        assert contradiction
        insert(c)
    print("三次曲线的 9,122 个初始子句和 86 步反向单元传播全部通过。")


def determinant(a):
    if len(a)==1:
        return a[0][0]
    return sum((-1)**j*x*determinant([row[:j]+row[j+1:] for row in a[1:]])
               for j,x in enumerate(a[0]))


def curve_ten():
    """由四个等距点唯一确定的球幂顶点及其相邻开胞。"""
    x = [(800*i**3-16360*i*i+103219*i,800*i*i,800*i) for i in range(1,11)]
    a = [(1,*p,sum(t*t for t in p)) for p in x]
    traces = set()
    for f in combinations(range(10),4):
        b = [a[i] for i in f]
        d = determinant([r[:4] for r in b])
        assert d!=0
        rest = [i for i in range(10) if i not in f]
        values = [determinant(b+[a[j]])*d for j in rest]
        assert all(values)
        inside = {i for i,v in zip(rest,values) if v<0}
        for k in range(5):
            traces.update(frozenset(inside.union(s)) for s in combinations(f,k))
    exact = {t for t in traces if len(t)==3}
    assert len(traces)==386 and len(exact)==59
    assert all(any(t<=set(s) for t in exact) for s in combinations(range(10),5))
    print("十点三次曲线的 59 个三点迹覆盖全部 252 个五元组。")


if __name__=="__main__":
    if not __debug__:
        raise RuntimeError("请使用正常模式启用断言。")
    disks()
    hulls()
    proof_check()
    curve_ten()
