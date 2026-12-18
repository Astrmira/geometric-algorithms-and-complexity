"""笔记 616–619。复建整墙分割、合并条格，核对两种删样和真实边界见证。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, pairwise
from random import Random

from verify_local_cuttings import check
from verify_parallel_walls_and_gap_routes import (
    Scene, Union, affine, build, convex_hull, inside, lens, line, subsets, value,
)


def edges(vs):
    return zip(vs, vs[1:]+vs[:1])


def area(poly):
    return sum(p[0]*q[1]-p[1]*q[0] for p,q in edges(poly))


def section(poly,x):
    ys = [p[1] for p in poly if p[0] == x]
    for p,q in edges(poly):
        if (p[0]-x)*(q[0]-x) < 0:
            ys.append(affine(p,q,(x-p[0])/(q[0]-p[0]))[1])
    return (x,min(ys)),(x,max(ys))


def compact_scene(k):
    """在两条收缩线之间放入平行而狭长的三角形，每个贡献两道内墙。"""
    tris = lens()[:3]
    for i in range(k):
        y = 4*i-16
        tri = [(-78+i,y,-2*i),(82-2*i,y,-1-2*i),(50+i,y+2,-3-3*i)]
        tris.append([tuple(map(Q,v)) for v in tri])
    return tris


class Poly:
    def __init__(self, s, group):
        self.s = s
        self.group = frozenset(group)
        pts = set()
        low,high = set(),set()
        for v in group:
            i,l,u = s.nodes[v]
            pts.update(s.polys[i])
            low.add(l)
            high.add(u)
        self.low = frozenset(low)
        self.high = frozenset(high)
        self.poly = tuple(convex_hull(pts))
        self.fibers = {}

    def fiber(self,p):
        if p not in self.fibers:
            a = max(value(self.s.h[j],p) for j in self.low)
            b = min(value(self.s.h[j],p) for j in self.high)
            check(a<=b,"闭竖列两端次序错误")
            self.fibers[p] = (a,b)
        return self.fibers[p]

    def flat(self,p):
        a,b = self.fiber(p)
        return a==b

    def ends(self,p):
        return tuple(p+(a,) for a in self.fiber(p))

    def positive(self,p,q):
        return not self.flat(((p[0]+q[0])/2,(p[1]+q[1])/2))

    def strip(self,direct):
        if len(self.poly)!=4:
            return False
        z = []
        for i,(p,q) in enumerate(edges(self.poly)):
            if self.positive(p,q):
                if not any(value(self.s.lines[j],p)==value(self.s.lines[j],q)==0 for j in direct):
                    return False
                z.append(i)
        return len(z)==2 and z[1]-z[0]==2

    def key(self,polygon):
        """同一真面组内，用每个投影原子在开切片内的名字识别整个三维格。"""
        lo,hi = min(p[0] for p in polygon),max(p[0] for p in polygon)
        used = frozenset(v for v in self.group if
                         min(t[0] for t in self.s.polys[self.s.nodes[v][0]])<hi and
                         max(t[0] for t in self.s.polys[self.s.nodes[v][0]])>lo)
        return lo,hi,used

    def charges(self,polygon,marks,count):
        """按生成点逐面算严格异号。纯标记的支撑延长不算真横穿。"""
        pts = [v for p in polygon for v in self.ends(p)]
        for i in marks:
            vals = [v[2]-value(self.s.h[i],v) for v in pts]
            if not min(vals)<0<max(vals):
                continue
            boundary = list(pairwise(pts))
            boundary.extend([(pts[-1],pts[0])])
            boundary.extend((pts[2*j],pts[(2*j+2)%len(pts)]) for j in range(len(polygon)))
            hit = False
            for a,b in boundary:
                l,r = a[2]-value(self.s.h[i],a), b[2]-value(self.s.h[i],b)
                if l*r < 0:
                    t = affine(a,b,l/(l-r))
                    if inside(t,self.s.tris[i]):
                        hit = True
                        count["角列间的实际异侧接触"] += 1
                    else:
                        count["异侧但仅遇支撑延长"] += 1
            # 以所有生成点对作独立核验。若一条对角线读到真面的相对内交，边界上必须也能读到。
            for j,k in combinations(range(len(pts)),2):
                if vals[j]*vals[k] >= 0:
                    continue
                pos = affine(pts[j],pts[k],vals[j]/(vals[j]-vals[k]))
                if inside(pos,self.s.tris[i]) and all(value(line(a,b),pos)!=0 for a,b in edges(self.s.tris[i])):
                    check(hit or 0 in vals,"内对角线真横穿没有边界见证")
                    count["对角线真横穿核对"] += 1
                    break
            signs = [v for v in vals if v!=0]
            check(any(a*b<0 for a,b in edges(signs)),"异侧未在环路中出现")
            count["支撑严格异号"] += 1


def examine(s,marks,count):
    """分别求两种分割的开格，以缺失的直接格定位内墙。"""
    active = s.walls(marks,Counter())
    all_direct = {j for j in s.available if s.e[s.ports[j][0]][0] in marks|s.r}
    full = all_direct | active
    hidden = all_direct-active
    cells = Union(range(len(s.nodes)))
    original = Union(range(len(s.nodes)))
    for v,w,t,f in s.sides:
        if t not in full:
            cells.join(v,w)
        if t not in active:
            original.join(v,w)
    groups = defaultdict(set)
    for v in range(len(s.nodes)):
        groups[cells.find(v)].add(v)
    walls = defaultdict(set)
    direct = defaultdict(set)
    for v,w,t,f in s.sides:
        a,b = cells.find(v),cells.find(w)
        if t in all_direct:
            direct[a].add(f)
            direct[b].add(f)
        if t in hidden:
            check(a!=b and original.find(v)==original.find(w),"内墙两岸错误")
            walls[min(a,b),max(a,b),f].update(s.ports[t][1:3])
    master = {a:Poly(s,g) for a,g in groups.items()}
    strips = {a for a,u in master.items() if u.strip(direct[a])}
    runs = Union(strips)
    tiplist = set()
    exposed = set()
    count["整墙格数"] += len(master)
    count["条格数"] += len(strips)
    count["内墙数"] += len(walls)
    check(len(walls)==len(groups)-len({original.find(k) for k in groups}),"内墙邻接图不是森林")
    for (a,b,f),pts in walls.items():
        p,q = min(pts),max(pts)
        check(p<q and master[a].flat(p) and master[a].flat(q),"内墙没有两端收缩")
        for u in (master[a],master[b]):
            check(p in u.poly and q in u.poly and u.positive(p,q),"内墙没有成为整侧面")
        key = tuple(master[a].ends(h)[0] for h in (p,q))
        if a in strips and b in strips:
            runs.join(a,b)
        else:
            exposed.add(key)
    count["外露内墙数"] += len(exposed)

    # 直接载体上两个收缩点之间的所有整间隙均列入恢复表，含后来得到横墙接入的情形。
    direct_gaps = Union(all_direct)
    for v in all_direct:
        for p in s.ports[v][1:3]:
            for w in s.across[v,p]:
                if w in all_direct:
                    direct_gaps.join(v,w)
    gaps = defaultdict(list)
    for v in all_direct:
        for p in s.ports[v][1:3]:
            gaps[direct_gaps.find(v)].append((p,s.level(v,p)))
    for g in gaps.values():
        p,u = min(g)
        q,v = max(g)
        if u[0]==u[1] and v[0]==v[1]:
            tiplist.add((p+(u[0],),q+(v[0],)))
    check(exposed <= tiplist,"直接间隙表漏了外露内墙")

    out,shots,anchors = {},set(),set()
    def add(body,polygon):
        check(3<=len(polygon)<=4 and area(polygon)>0,"输出格投影不是三角形或四边形")
        key = body.key(polygon)
        check(key not in out,"输出格重复")
        out[key] = tuple((p,body.fiber(p)) for p in polygon)
        if len(marks|s.r)==len(s.tris):
            body.charges(polygon,marks,count)

    for a,body in master.items():
        if a in strips:
            continue
        xs = sorted(set(p[0] for p in body.poly))
        slices = {}
        for x in xs:
            p,q = section(body.poly,x)
            slices[x] = (p,q)
            if p==q:
                continue
            key = body.ends(p),body.ends(q)
            anchors.add(key)
            if xs[0]<x<xs[-1]:
                shots.add(key)
        total = Q(0)
        for l,r in pairwise(xs):
            polygon = convex_hull(set(slices[l]+slices[r]))
            total += area(polygon)
            add(body,polygon)
        check(total==area(body.poly),"平行切口破坏投影面积")
        count["非条格最大投影边数"] = max(count["非条格最大投影边数"],len(body.poly))
    bands = defaultdict(list)
    for a in strips:
        bands[runs.find(a)].append(a)
    for run in bands.values():
        group = set().union(*(groups[a] for a in run))
        u = Poly(s,group)
        check(len(u.poly)==4,"合并后的带不是四边形")
        check(area(u.poly)==sum(area(master[a].poly) for a in run),"带投影未无缝合并")
        count["带格数"] += 1
        count["最长合并串"] = max(count["最长合并串"],len(run))
        if len(run)>1:
            count["非平凡合并串"] += 1
        add(u,u.poly)
    count["新平行切口"] += len(shots)
    count["输出格"] += len(out)
    count["分割数"] += 1
    return out,shots,anchors,exposed,tiplist


def certificates(family,idx,small,count,kind):
    """按子集包含关系枚举所有保留方案，取最少标签并逐项核对可删范围。"""
    for tags,diag in family.items():
        for obj in diag[idx]:
            for witness in subsets(tags):
                pts = [w for w in family if witness<=w<=tags]
                if all(obj in family[w][small] for w in pts):
                    if kind=="输出格":
                        check(all(diag[idx][obj]==family[w][small][obj] for w in pts),"输出格闭列变化")
                    count[kind+"最少保留数的最大值"] = max(count[kind+"最少保留数的最大值"],len(witness))
                    count[kind+"保留复算"] += len(pts)
                    if len(witness)<len(tags):
                        count[kind+"可真删的对象"] += 1
                    break
            else:
                raise AssertionError(kind+"没有保留方案")


def sweep(tris,first,real,count):
    first,real = frozenset(first),frozenset(real)
    all_tags = frozenset(range(len(tris)))
    cache = {}
    for b in subsets(real-first):
        s = Scene(tris,first,first|b)
        s.prepare()
        marks = all_tags-s.r
        if s.r==real:
            record = {w:examine(s,w,count) for w in subsets(marks)}
            certificates(record,0,0,count,"输出格")
            cache[b] = record[marks]
        else:
            cache[b] = examine(s,marks,count)
    certificates(cache,1,2,count,"新切口")
    certificates(cache,3,4,count,"外露内墙")


def with_corners():
    """在合并串两端用真正的三面交点作拐角，核验外露内墙。"""
    base = compact_scene(3)
    top = [
        ((Q(1,100),Q(11,10),Q(34)),[(-92,-79),(96,-86),(6,95)]),
        ((Q(1,40),-Q(6,5),Q(36)),[(-87,-70),(94,-62),(2,100)]),
    ]
    new = [[(Q(x),Q(y),value(h,(x,y))) for x,y in tri] for h,tri in top]
    return base[:3]+new+base[3:]


def main():
    count = Counter()
    rng = Random(6160619)
    sweep(compact_scene(4),[0,1],range(3),count)
    check(count["最长合并串"]>=5,"狭长三角形例没有产生长串")
    print("整串合并核验完成",dict(sorted(count.items())),flush=True)
    sweep(with_corners(),[0,1,3],range(5),count)
    print("外露内墙复核完成",dict(sorted(count.items())),flush=True)
    sweep(lens(),[0,1],range(3),count)
    for i in range(8):
        sweep(build(rng),[0],range(4) if i<4 else range(3),count)
    check(count["新平行切口"]>0 and count["外露内墙数"]>0 and count["对角线真横穿核对"]>0,"缺少应核验的对象")
    print("局部保留及封口核验完成",dict(sorted(count.items())))


if __name__=="__main__":
    main()
