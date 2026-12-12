"""核验同层分点、限次双侧链和参数平面上的分隔条件。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations
from random import Random

from verify_actual_chord_cost import check_shared
from verify_crossed_gate_chains import check as check_fan


def allocate(traces, k, cap):
    """按剩余度数分点；给定容量不够时明确报告失败。"""
    remain = dict(traces)
    answer = {}
    degree = Counter(p for row in remain.values() for p in row)
    while remain:
        for v, row in remain.items():
            kept = {p for p in row if degree[p] <= cap}
            if len(row) - len(kept) < k:
                break
        else:
            raise ValueError("此容量下找不到满足删除条件的标签")
        answer[v] = kept
        degree.subtract(remain.pop(v))
    loads = Counter(p for row in answer.values() for p in row)
    assert all(n <= cap for n in loads.values())
    assert all(answer[v] <= a and len(a-answer[v]) < k for v, a in traces.items())
    return answer


def kind(u, v):
    a, b = u
    A, B = v
    assert b*A < B*a
    return 0 if a <= A else (1 if b >= B else 2)


def take_chain(ids, pars, size):
    length, prev = {}, {}
    for i, v in enumerate(ids):
        lens, pointers = [1]*3, [None]*3
        for u in ids[:i]:
            c = kind(pars[u], pars[v])
            if length[u][c] + 1 > lens[c]:
                lens[c], pointers[c] = length[u][c]+1, u
        length[v], prev[v] = lens, pointers
        if max(lens) >= size:
            c = lens.index(max(lens))
            seq = [v]
            while len(seq) < size:
                seq.append(prev[seq[-1]][c])
            return seq[::-1]
    return []


def route(ids, pars, j):
    """一条轨道内整批分配；每轮只冻结长链的内部。"""
    active, result = list(ids), {}
    K = (4*j-1)**3
    rounds = 0
    while active:
        rounds += 1
        pool, ends = active, set()
        while seq := take_chain(pool, pars, 4*j):
            frozen = set(seq)
            pool = [v for v in pool if v not in frozen]
            ends.update(seq[:j]+seq[-j:])
            c = kind(pars[seq[0]], pars[seq[-1]])
            for i in range(j, len(seq)-j):
                v = seq[i]
                left, right = seq[i-j:i], seq[i+1:i+1+j]
                assert v not in result
                assert all(kind(pars[u], pars[w]) == c
                           for u, w in combinations(left+[v]+right, 2))
                result[v] = (left, right)
        assert len(pool) <= K
        leftover = set(pool) | ends
        if len(active) <= 2*K or not leftover:
            break
        assert 4*len(leftover) <= 3*len(active)
        active = [v for v in active if v in leftover]
    assert len(ids)-len(result) <= 2*K
    loads = Counter(w for left, right in result.values() for w in left+right)
    assert max(loads.values(), default=0) <= 2*j*rounds
    return result, rounds


def slab_check(p, z, left, right, lam):
    """两列实际参数点分别只命中 p、z；直接比较所有端点和分隔线。"""
    params = left+right
    gaps = [lam*y-b for x,y in (p,z) for s,b in params if lam*y>b]
    tau = min([F(1), *(g/2 for g in gaps)]) if lam == 4 else 0
    def bounds(pt, s):
        x,y = pt
        return max(s*x, lam*y-tau), s*x+y
    def hit(pt, s, b):
        x,y = pt
        return s*x < b < s*x+y and (lam*y<=b if lam == 4 else y<b)
    def sign(x):
        return (x>0)-(x<0)
    signatures = defaultdict(list)
    for color, cloud in enumerate((left,right)):
        for s,b in cloud:
            lp,up = bounds(p,s)
            lz,uz = bounds(z,s)
            assert (lp<b<up, lz<b<uz) == (hit(p,s,b),hit(z,s,b)) == (color==0,color==1)
            signatures[sign(lp-lz),sign(up-uz)].append((color,s,b))
    mixed = 0
    for (lo,hi), entries in signatures.items():
        colors = {i for i,s,b in entries}
        if lo <= 0 and hi >= 0:
            assert colors <= {0}
        elif lo >= 0 and hi <= 0:
            assert colors <= {1}
        else:
            low = 0 if hi<0 else 1
            for i,s,b in entries:
                assert (b < bounds((p,z)[low],s)[1]) == (i==low)
            mixed += len(colors)==2
    return mixed


def finite_tests():
    rng = Random(361901)
    discarded = active = recycled = mixed = equalities = 0
    for _ in range(120):
        n = rng.randint(8,24)
        row = {i:{rng.randrange(10)}|set(range(10+5*i,15+5*i)) for i in range(n)}
        chosen = allocate(row, 2, 2)
        discarded += sum(len(row[i]-a) for i,a in chosen.items())
    for _ in range(150):
        n = rng.randint(28,91)
        aa = [rng.randrange(1,26) for i in range(n)]
        pars = [(a,(i+1)*a) for i,a in enumerate(aa)]
        routes, rounds = route(range(n), pars, rng.randint(1,2))
        active += len(routes)
        recycled += rounds>1
    for lam in (1,4):
        for _ in range(420):
            p,z = rng.sample([(x,y) for x in range(1,7) for y in range(1,7)],2)
            colors = [[],[]]
            for s in (F(1,4),F(1,2),F(1),F(2),F(4),F(8)):
                levels = sorted({v for x,y in (p,z) for v in (s*x,F(lam*y),s*x+y)})
                for b in levels+[(a+c)/2 for a,c in zip(levels,levels[1:])]:
                    truth = [s*x<b<s*x+y and (lam*y<=b if lam==4 else y<b) for x,y in (p,z)]
                    if sum(truth)==1:
                        colors[truth.index(True)].append((s,b))
                        equalities += b in levels
            mixed += slab_check(p,z,*colors,lam)
    assert discarded and active and recycled and mixed and equalities
    print(f"分点表 120 张，舍弃 {discarded} 次关联；轨道 150 条，完成 {active} 项，"
          f"{recycled} 条使用多轮；参数点对表 840 张，双颜色分组 {mixed} 个，端点关联 {equalities} 次")


def modular_control():
    # 抽象标签为模素数的直线，点坐标加一。给定参数嵌入出现两色线段交叉。
    prime,r = 257,129
    for t in range(r):
        assert len({(7*t+c)%prime for c in range(prime)}) == prime
    point_ids = [(1,1),(2,4)]
    def value(p,a):
        t,y = p
        return (y-a*t)%prime
    assert [a for a in range(prime) if value(point_ids[0],a)==value(point_ids[1],a)]==[3]
    ends = [(value(point_ids[0],a),value(point_ids[1],a)) for a in (0,2)]
    assert ends==[(1,4),(prime-1,0)]
    gap0, gap2 = (x-y for x,y in ends)
    a_cross = F(-2*gap0, gap2-gap0)
    assert 0<a_cross<2<3
    print(f"模 {prime} 对照在方向坐标 a={a_cross} 发生凸包相交，排除所给坐标嵌入")


def comparable_test():
    rng = Random(361902)
    grid = [(x,y) for x in range(1,11) for y in range(1,11)]
    checks = Counter()
    for lam in (1,4):
        for _ in range(50):
            pts = rng.sample(grid,30)
            pars = sorted(rng.sample([(a,b) for a in range(4,16) for b in range(4,40)],32),
                          key=lambda v:F(v[1],v[0]))
            slopes = [F(b,a) for a,b in pars]
            truth = [{p for p,(x,y) in enumerate(pts) if x<a and (y<b if lam==1 else 4*y<=b)
                      and a*y+b*x>a*b} for a,b in pars]
            for q,T in enumerate(truth):
                for p in T:
                    x,y = pts[p]
                    ne = [z for z in T if z!=p and x<=pts[z][0] and y<=pts[z][1]]
                    for z in ne:
                        for right in (False,True):
                            ids = [v for v,V in enumerate(truth) if z in V and
                                   (slopes[v]>slopes[q] if right else slopes[v]<slopes[q])]
                            expected = any(p in truth[v] for v in ids)
                            assert expected == (bool(ids) and
                                                y>min(pars[v][1]-slopes[v]*x for v in ids))
                            checks["下包络"] += 1
                    if not ne:
                        continue
                    left = [i for i in range(q) if p in truth[i] and slopes[i]<slopes[q]]
                    right = [i for i in range(q+1,len(pars)) if p in truth[i] and slopes[q]<slopes[i]]
                    for u in left:
                        for v in right:
                            c = kind(pars[u],pars[q])
                            if c!=kind(pars[q],pars[v]):
                                continue
                            if c in (0,1):
                                assert set(ne) <= truth[v if c==0 else u]
                            else:
                                assert all((z in truth[u]) == (pts[z][1]<pars[u][1] if lam==1 else
                                           4*pts[z][1]<=pars[u][1]) for z in ne)
                                assert all((z in truth[v]) == (pts[z][0]<pars[v][0]) for z in ne)
                            checks[c] += 1
    assert all(checks[c] for c in (0,1,2))
    print(f"可比点对的逐侧下包络核验 {checks['下包络']} 次，三类链的门限核验"
          f" {checks[0]}、{checks[1]}、{checks[2]} 次")


def whole_layer_test(typed=True):
    # 这里只测试组合分配；抽象直线表不作为实际三角形数据。
    prime,r,j,k = 31,12,1,2
    nodes = [[(a,c) for c in range(prime)] for a in range(prime)]
    traces = {v:{(t,(v[0]*t+v[1])%prime) for t in range(r)} for node in nodes for v in node}
    pars = {}
    for a,node in enumerate(nodes):
        for v in node:
            wall = 1 + F(a,2*prime) + F(v[1]+1,4*prime**2)
            pars[v] = (wall,wall*(a+1))
    E = {v:A for node in nodes for v,A in allocate({w:traces[w] for w in node},k,1).items()}
    sizes = []
    for _ in range(2):
        lanes = defaultdict(list)
        for v in sorted(E):
            for p in E[v]:
                lanes[p].append(v)
        requests, max_rounds = {}, 0
        for p, seq in lanes.items():
            if typed:
                selected, rounds = route(seq,pars,j)
            else:
                selected = {seq[i]:(seq[i-j:i],seq[i+1:i+1+j]) for i in range(j,len(seq)-j)}
                rounds = 1
            max_rounds = max(max_rounds,rounds)
            requests.update({(v,p):ends for v,ends in selected.items()})
        assert sum(map(len,E.values()))-len(requests) <= 2*len(lanes)*((4*j-1)**3 if typed else j)
        load, multi, sources = Counter(), Counter(), defaultdict(set)
        kept = defaultdict(set)
        for (q,p),(ll,rr) in requests.items():
            kept[q].add(p)
            for v in ll+rr:
                assert p in E[q] & E[v] and traces[q] & traces[v] == {p}
                external = E[v]-traces[q]
                assert len(external) == len(E[v])-1
                load[v] += 1
                multi.update(external)
                for z in external:
                    sources[z].add(v[0])
        assert all(t<=2*j*max_rounds*len(E[v]) for v,t in load.items())
        assert all(t<=2*j*max_rounds*r*len(sources[z]) for z,t in multi.items())
        if not typed:
            for cut in range(prime-1):
                rows = edges = 0
                for (q,p),(ll,rr) in requests.items():
                    crossings = sum((q[0]<=cut) != (v[0]<=cut) for v in ll+rr)
                    rows += crossings>0
                    edges += crossings
                assert edges<=len(lanes)*j*(j+1) and rows<=2*len(lanes)*j
        E = {v:kept[v] for v in E if len(E[v]-kept[v])<k}
        sizes.append((len(requests),len(E)))
    assert sizes[0][1]>sizes[1][1]>0
    print(f"模 {prime} 的{'同类链' if typed else '近邻方向'}整层两轮核验"
          f"依次得到（完成请求数，保留标签数）{sizes}")


def real_tests():
    for lam in (1,4):
        piv, fans = check_fan(129,3,lam,export_verified=True)
        data = [(x,y) for x,y,_,_ in piv]
        clouds = {(i,side):[(s,b) for _,b,s in qs[1::2]] for i,side,_,qs,_,_ in fans}
        assert all(len(cloud)==3 for cloud in clouds.values())
        # 原程序已经认证每个非中心标签至多命中一个中心点。另对抽取的点对逐项验分隔式。
        pairs = list(combinations(range(len(data)),2))
        chosen = pairs[::119]
        for i,j in chosen:
            for side in (False,True):
                slab_check(data[i],data[j],clouds[i,side],clouds[j,side],lam)
        print(f"顶门系数 {lam}，中心独有点对 {len(pairs)} 个，其中 {len(chosen)} 对逐项复核左右参数分隔")
        # 同墙例中的不同见证也会触发相交：两条参数线段共线且部分重合。
        check_shared(9,257,lam==4)
        a = F(3,2)
        slopes = [100**i for i in range(1,10)]
        pts = [(a-F(1,2*slopes[-1]),1+F(i,30)) for i in range(2)]
        for block in (slopes[:4],slopes[5:]):
            assert block[0]<block[1]<block[2]<block[3]
            for s in block:
                for x,y in pts:
                    assert s*x<a*s<s*x+y and (4*y<=a*s if lam==4 else y<a*s)
            # 两色分别取第零、二个和第一、三个参数点，中间方向开段属于两个凸包。
            t = F(block[1]+block[2],2)
            for s0,s1 in ((block[0],block[2]),(block[1],block[3])):
                u = (t-s0)/(s1-s0)
                assert 0<u<1 and (1-u)*a*s0+u*a*s1 == a*t
        print(f"顶门系数 {lam}，两个共享点的左右凸包均相交，每侧使用四条互异真实查询")


if __name__ == "__main__":
    finite_tests()
    modular_control()
    comparable_test()
    whole_layer_test()
    whole_layer_test(False)
    real_tests()
