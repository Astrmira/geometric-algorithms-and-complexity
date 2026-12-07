"""第 29 篇的有理球冠反例与六点跨层限制的三维开球证书。"""

from fractions import Fraction as F
from itertools import combinations, permutations


def dot(x, y):
    return sum(a*b for a, b in zip(x, y, strict=True))


def five_ball_count():
    pts = [(5, 0, 0), (-3, 4, 0), (-3, -4, 0), (0, 0, 5), (0, 0, -6)]
    for i, p in enumerate(pts):
        ds = [sum((a+b)**2 for a, b in zip(p, q)) for q in pts]
        assert ds[i] >= 100 and max(d for j, d in enumerate(ds) if i != j) <= 61
    return len(pts)


def twenty_cap_margins():
    signs = [(1,1,1), (1,-1,-1), (-1,1,-1), (-1,-1,1)]
    v = [(F(1), F(0), F(0), F(0))]
    v += [(F(-11,43), *(F(24*s,43) for s in t)) for t in signs]
    pts = v + [tuple(-x for x in p) for p in v]
    assert all(dot(p,p) == 1 for p in pts)
    margins = {}
    for i, j in permutations(range(5), 2):
        w = tuple(-2*a-b for a,b in zip(v[i], v[j]))
        edge = tuple(sorted(({5+i} | set(range(5))) - {i,j}))
        signs_at_pts = [dot(w,p)-F(5,8) for p in pts]
        margin = min(s if k in edge else -s for k,s in enumerate(signs_at_pts))
        assert margin > 0
        margins[edge] = margin
    return margins


LAYER_POINTS = ((0,3,6), (-12,10,-7), (12,1,11), (-7,11,7), (-3,5,2), (-4,-4,0))


def _solve(rows, rhs):
    a = [list(map(F, row)) + [F(b)] for row,b in zip(rows, rhs)]
    n = len(a)
    for i in range(n):
        k = next((k for k in range(i,n) if a[k][i]), None)
        if k is None:
            return None
        a[i], a[k] = a[k], a[i]
        t = a[i][i]
        a[i] = [x/t for x in a[i]]
        for j in range(n):
            if j != i:
                t = a[j][i]
                a[j] = [x-t*y for x,y in zip(a[j], a[i])]
    return tuple(row[-1] for row in a)


def six_point_balls():
    """返回允许的全部 37 个点集及其球心、半径平方，逐一检查严格内外关系。"""
    pts = LAYER_POINTS
    rows = [tuple(2*x for x in p) + (1,) for p in pts]
    z = [dot(p,p) for p in pts]
    certs = {(): ((F(100), F(0), F(0)), F(1))}
    for k in (1,2,3):
        for edge in combinations(range(6), k):
            if 0 in edge and 1 in edge:
                continue
            signs = [1 if i in edge else -1 for i in range(6)]
            # 试四个紧约束的交点。只接受逐点复核成功的有理球。
            for q in combinations(range(6), 4):
                w = _solve([rows[i] for i in q], [z[i]+signs[i] for i in q])
                if w is None or any(s*(dot(a,w)-v) <= 0 for s,a,v in zip(signs,rows,z)):
                    continue
                c = w[:3]
                certs[edge] = (c, w[3]+dot(c,c))
                break
            assert edge in certs, f"未找到子集 {edge} 的有界球证书"
    for edge, (c,r2) in certs.items():
        assert r2 > 0
        for i, p in enumerate(pts):
            dist = sum((a-b)**2 for a,b in zip(p,c))
            assert dist < r2 if i in edge else dist > r2
    return certs


def six_label_partitions():
    """六点球冠分离见证的 25 个标签，每种互补的非单点二分恰出现一侧。"""
    v = set(range(6))
    edges = ({frozenset(s) for s in combinations(range(6),2)}
             | {frozenset(s) for s in combinations(range(6),3) if 0 in s})
    for k in (2,3,4):
        for s in combinations(range(6), k):
            a = frozenset(s)
            assert int(a in edges) + int((v-a) in edges) == 1
    # 标号 0 是其余五点的重心。用有理仿射函数给五个顶点赋值。
    # 两种符号都出现时，放大与重心同号的项，使其平均值与重心标签一致。
    for e in edges:
        want = 1 if 0 in e else -1
        values = [(5*want if ((i in e) == (0 in e)) else -want) for i in range(1,6)]
        assert all((v > 0) == (i in e) for i,v in enumerate(values,1))
        assert want*sum(values) > 0
    return edges


def fractional_matching_19(ball_edges):
    """四倍分数匹配。每个点的负载为 4，总边权为 19。点的编号从 0 开始。"""
    weights = {
        (0,2,3,4):1, (0,2,6,12):2, (0,3,6,16):1, (1,9,10,17):2,
        (1,10,17,18):2, (2,4,6,16):1, (3,13,16,18):2,
        (4,7,13,14):2, (5,8,11,15):4, (7,9,12,14):2,
    }
    assert weights.keys() <= set(ball_edges)
    assert all(sum(w for e,w in weights.items() if i in e) == 4 for i in range(19))
    assert sum(weights.values()) == 19
    return {e:F(w,4) for e,w in weights.items()}


def four_point_traces(pts):
    """在无四点共面、无五点共球的三维整点上，用整数行列式枚举全部四点球迹。"""
    def cross(a,b):
        return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
    z = [dot(p,p) for p in pts]
    edges = set()
    for q in combinations(range(len(pts)),4):
        i = q[0]
        xyz = [tuple(a-b for a,b in zip(p,pts[i])) for p in pts]
        a,b,c = [xyz[j] for j in q[1:]]
        cof = (cross(b,c),cross(c,a),cross(a,b))
        det = dot(a,cof[0])
        assert det, "存在共面四点，当前程序未处理这种退化"
        rhs = [z[j]-z[i] for j in q[1:]]
        normal = tuple(dot(rhs,col) for col in zip(*cof))
        vals = [(dot(normal,p)-det*(zz-z[i]))*(1 if det>0 else -1) for p,zz in zip(xyz,z)]
        assert [j for j,v in enumerate(vals) if not v] == list(q), "存在共球五点"
        inside = [j for j,v in enumerate(vals) if v>0]
        if len(inside)<=4:
            for shell in combinations(q,4-len(inside)):
                edges.add(tuple(sorted((*inside,*shell))))
    return edges


def largest_free_sets(n,edges):
    """枚举全部子集，返回最大无边点集的大小和达到该大小的点集数目。"""
    has_edge = bytearray(1<<n)
    for e in edges:
        has_edge[sum(1<<i for i in e)] = 1
    for i in range(n):
        step = 1<<i
        for j in range(step,1<<n,2*step):
            for k in range(j,j+step):
                has_edge[k] |= has_edge[k-step]
    counts = [0]*(n+1)
    for s,b in enumerate(has_edge):
        if not b:
            counts[s.bit_count()] += 1
    k = max(i for i,c in enumerate(counts) if c)
    return k, counts[k]


def independent_triple_set(n, edges, target):
    """在三元超图内判定是否有指定大小的无边点集，返回见证或空值及搜索节点数。"""
    degree = [0]*n
    for e in edges:
        assert len(set(e)) == len(e) == 3
        for u in e:
            degree[u] += 1
    order = sorted(range(n), key=lambda i:(degree[i],i))
    pos = {v:i for i,v in enumerate(order)}
    third = [[0]*n for _ in range(n)]
    for edge in edges:
        for a,b,c in permutations(map(pos.__getitem__,edge)):
            third[a][b] |= 1<<c
    all_mask = (1<<n)-1
    nodes = 0

    def search(av, conflict, chosen, need):
        nonlocal nodes
        nodes += 1
        if need == 0:
            return chosen
        if av.bit_count() < need:
            return None
        # 同一色内的点两两与已选点合成超边，因此最多可再选一个。
        # 逆序回溯时，当前及此前候选最多占据 colors[j] 种颜色。
        left = av
        seq, colors = [], []
        color = 0
        while left:
            color += 1
            layer = left
            while layer:
                b = layer & -layer
                u = b.bit_length()-1
                left ^= b
                layer &= left & conflict[u]
                seq.append(u)
                colors.append(color)
        for j in range(len(seq)-1,-1,-1):
            if colors[j] < need:
                return None
            u = seq[j]
            av ^= 1<<u
            remaining = av & ~conflict[u]
            if remaining.bit_count()+1 < need:
                continue
            nxt = [a|b for a,b in zip(conflict,third[u])]
            sol = search(remaining,nxt,chosen | (1<<u),need-1)
            if sol is not None:
                return sol
        return None

    mask = search(all_mask,[0]*n,0,target)
    if mask is None:
        return None, nodes
    sol = tuple(order[i] for i in range(n) if mask & (1<<i))
    assert len(sol) == target and not any(set(e).issubset(sol) for e in edges)
    return sol, nodes


def small_integer_ball_traces(pts, r):
    """在三维满秩整数点集上枚举 r 点球迹。有关等距层超过四点时停止。"""
    n = len(pts)
    assert 0 < r < n and len(set(pts)) == n
    norms = [dot(p,p) for p in pts]
    found = set()
    full_rank = False
    for i in range(n-3):
        x,y,z = pts[i]
        offsets = [(a-x,b-y,c-z,nn-norms[i]) for (a,b,c),nn in zip(pts,norms)]
        # 预存以 i 为原点的两向量叉积，用克拉默法则求两倍球心。
        cross = {}
        for j,k in combinations(range(i+1,n),2):
            a,b,c,_ = offsets[j]
            d,e,f,_ = offsets[k]
            cross[j,k] = (b*f-c*e,c*d-a*f,a*e-b*d)
        for j,k,l in combinations(range(i+1,n),3):
            a,b,c,u = offsets[j]
            d,e,f = cross[k,l]
            det = a*d+b*e+c*f
            if not det:
                continue
            full_rank = True
            v,w = offsets[k][3],offsets[l][3]
            g,h,t = cross[j,l]
            m,p,q = cross[j,k]
            nx,ny,nz = u*d-v*g+w*m,u*e-v*h+w*p,u*f-v*t+w*q
            if det < 0:
                det,nx,ny,nz = -det,-nx,-ny,-nz
            inside, shell = [], []
            for idx,(xx,yy,zz,s) in enumerate(offsets):
                score = nx*xx+ny*yy+nz*zz-det*s
                if score > 0:
                    inside.append(idx)
                    if len(inside)>r:
                        break
                elif score == 0:
                    shell.append(idx)
            else:
                if len(inside)+len(shell)>=r:
                    assert shell == [i,j,k,l], "有关的临界球面含有超过四点，请单独处理退化"
                    for h in combinations(shell,r-len(inside)):
                        found.add(tuple(sorted((*inside,*h))))
    assert full_rank, "点集未张成三维"
    return found


def certified_64_ball_nets():
    """从固定的整数缩放坐标重建三点球迹，同时认证原子族与完整族的网大小。"""
    import json
    from pathlib import Path
    path = Path(__file__).resolve().parents[1]/"experiments"/"certificates"/"r433_64_points.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    pts = tuple(map(tuple,data["points"]))
    old = set(map(tuple,data["previous_edges"]))
    assert len(pts)==64 and data["scale"]==1000000
    full = small_integer_ball_traces(pts,3)
    assert len(old)==1014 and len(full)==1142 and old < full
    # 旧族没有 26 点独立集，完整族有 25 点独立集。夹逼同时给出两个精确横截数。
    too_big, nodes_no = independent_triple_set(64,sorted(old),26)
    witness, nodes_yes = independent_triple_set(64,sorted(full),25)
    assert too_big is None and witness is not None
    return full, old, tuple(sorted(set(range(64))-set(witness))), (nodes_no,nodes_yes)
