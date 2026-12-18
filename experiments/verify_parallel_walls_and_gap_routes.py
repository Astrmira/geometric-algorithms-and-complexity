"""笔记 610–615。用有理数核验转弯解码、三维补墙、侧面见证和中间凸包。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, pairwise
from random import Random

from verify_local_cuttings import check


def subsets(seq):
    seq = tuple(seq)
    for k in range(len(seq) + 1):
        yield from map(frozenset, combinations(seq, k))


def turn_test(rng, count):
    """折线复用同一标签。相邻带共享门列，在末带检查整列和贯穿弦。"""
    n, length = 6, 5
    seq = range(n)
    for rep in range(48):
        ys = [rng.sample([x for x in range(-80, 81) if x], n) for _ in range(length + 1)]
        gates = [(-81, 81)] + [(-rng.randrange(1, 80), rng.randrange(1, 80))
                               for _ in range(length - 1)]
        if rep>=24:
            heights = [-6,8,-47,-71,53,39]
            ys = [[v+(i*j+rep)%5 for i,v in enumerate(heights)] for j in range(length)]
            ys.append([-7,11,51,60,-50,-71])
            gates = [(-60,60)]*length
        for y in ys:
            y.extend([-100, 100])
        cache = {}
        for s in subsets(seq):
            z = Q(0)
            hit = None
            for i in range(length):
                a, b = ys[i], ys[i+1]
                low = [n] + [j for j in s if a[j] < z]
                top = [n+1] + [j for j in s if a[j] > z]
                u = min(top, key=b.__getitem__)
                l = max(low, key=b.__getitem__)
                t, hit = Q(1), {l, u}
                for j in low:
                    for k in top:
                        if b[j] >= b[k]:
                            v = Q(a[k]-a[j], a[k]-a[j]+b[j]-b[k])
                            if v < t:
                                t, hit = v, {j, k}
                if i == length-1:
                    missing = {j for j in seq if j not in s and b[l] < b[j] < b[u]}
                    span = set()
                    for j in seq:
                        if j in s:
                            continue
                        left, right = (low, top) if a[j] < a[max(low, key=a.__getitem__)] else (top, low)
                        sign = 1 if left is low else -1
                        if not any(sign*(a[k]-a[j]) > 0 for k in left):
                            continue
                        if not any(sign*(b[j]-b[k]) > 0 and
                                   (1-t)*sign*(a[j]-a[k])+t*sign*(b[j]-b[k]) > 0 for k in right):
                            continue
                        enter = max([Q(0)] + [Q(a[k]-a[j], a[k]-a[j]+b[j]-b[k])
                                              if sign*(b[j]-b[k]) > 0 else Q(1)
                                              for k in left if sign*(a[k]-a[j]) > 0])
                        leave = min([Q(1)] + [Q(a[j]-a[k], a[j]-a[k]+b[k]-b[j])
                                              for k in right if sign*(b[j]-b[k]) > 0])
                        if enter < leave < t:
                            span.add(j)
                    cache[s] = hit, missing, span
                    break
                lo, hi = gates[i+1]
                lo, hi = max(b[l], lo), min(b[u], hi)
                if lo >= hi:
                    cache[s] = hit, set(), set()
                    break
                z = Q(2*lo+hi, 3)
                if any(a1 == z for a1 in b):
                    z = Q(999*lo+hi, 1000)
        for s, (_, end, chords) in cache.items():
            for j, ids in enumerate((end, chords)):
                for add in subsets(ids):
                    if not add:
                        continue
                    check(bool(cache[s | add][0] & add), "首次失败未读到新标签")
                    count["末列新增集" if j == 0 else "跨越新增集"] += 1
            count["路径样本"] += 1


def vector(a, b):
    return tuple(x-y for x, y in zip(a, b))


def line(u, v):
    x, y = u[:2]
    a, b = v[:2]
    return (y-b, a-x, x*b-a*y)


def value(f, p):
    return f[0]*p[0]+f[1]*p[1]+f[2]


def between(a, b):
    return tuple((x+y)/2 for x, y in zip(a, b))


def affine(a, b, t):
    return tuple(x+t*(y-x) for x, y in zip(a, b))


def inside(p, tri):
    v = [value(line(u, w), p) for u, w in zip(tri, tri[1:]+tri[:1])]
    return min(v) >= 0 or max(v) <= 0


def plane(tri):
    a, b, c = tri
    h = value(line(a, b), c)
    return tuple((a[2]*u+b[2]*v+c[2]*w)/h
                 for u, v, w in zip(line(b, c), line(c, a), line(a, b)))


def split_polygon(poly, f):
    vals = [value(f, a) for a in poly]
    if min(vals) >= 0 or max(vals) <= 0:
        return [poly]
    parts = [[], []]
    for i, v in enumerate(vals):
        u = vals[i-1]
        if u*v < 0:
            x = affine(poly[i-1], poly[i], u/(u-v))
            for part in parts:
                part.append(x)
        if v <= 0:
            parts[0].append(poly[i])
        if v >= 0:
            parts[1].append(poly[i])
    return parts


class Union:
    def __init__(self, keys):
        self.parent = {k:k for k in keys}

    def find(self, u):
        while u != self.parent[u]:
            self.parent[u] = self.parent[self.parent[u]]
            u = self.parent[u]
        return u

    def join(self, u, v):
        self.parent[self.find(u)] = self.find(v)


def convex_hull(pts):
    def chain(seq):
        stk = []
        for p in seq:
            while len(stk) >= 2 and value(line(stk[-2], stk[-1]), p) <= 0:
                stk.pop()
            stk.append(p)
        return stk[:-1]
    ps = sorted(pts)
    return chain(ps)+chain(reversed(ps))


class Scene:
    """固定真面。先用全部可能的投影直线把空间剖成小块，再按实际墙重粘。"""

    def __init__(self, tris, first, real):
        self.tris, self.a, self.r = tris, frozenset(first), frozenset(real)
        self.h = [plane(t) for t in tris]
        self.frames = [len(tris), len(tris)+1]
        box = [(Q(x), Q(y)) for x, y in [(-110,-110),(110,-110),(110,110),(-110,110)]]
        zmax = 10 + max(abs(value(h, p)) for h in self.h for p in box)
        self.h.extend([(Q(0),Q(0),-zmax),(Q(0),Q(0),zmax)])
        self.e = [(i, u, v) for i, t in enumerate(tris) for u, v in zip(t,t[1:]+t[:1])]
        self.ne = len(self.e)
        self.starts = [(i, v) for i, t in enumerate(tris) for v in t]
        self.splits = defaultdict(list)
        for e, (i, u, v) in enumerate(self.e):
            for j, h in enumerate(self.h[:len(tris)]):
                if i == j:
                    continue
                a, b = value(h, u)-u[2], value(h, v)-v[2]
                if a*b < 0:
                    q = affine(u, v, a/(a-b))
                    if inside(q, tris[j]):
                        self.splits[e].append((q[0], j))
                        if j in self.a:
                            self.starts.append((i, q))
        self.lines = ([line(u,v) for i,u,v in self.e] +
                      [(Q(1),Q(0),-q[0]) for i,q in self.starts] +
                      [vector(self.h[i],self.h[j]) for i,j in combinations(self.r,2)])
        self.nwalls = self.ne + len(self.starts)
        known_x = {q[0] for _,q in self.starts}
        self.lines.extend((Q(1),Q(0),-x) for x in sorted({x for rows in self.splits.values() for x,_ in rows}-known_x))
        check(len(set(q[0] for _,q in self.starts)) == len(self.starts), "起点横标重合")
        polys = [box]
        for f in self.lines:
            polys = [p for poly in polys for p in split_polygon(poly, f)]
        self.nodes, self.regions, self.bounds = [], [], []
        self.sides, self.ports = [], []
        self.on = defaultdict(list)
        boundaries = defaultdict(list)
        for i, poly in enumerate(polys):
            m = tuple(sum(p[k] for p in poly)/len(poly) for k in (0,1))
            r = self.order(m)
            self.regions.append([])
            for l, u in pairwise(r):
                v = len(self.nodes)
                self.nodes.append((i,l,u))
                self.regions[-1].append(v)
                bits = 0
                for j in self.r:
                    if value(self.h[j],m) <= value(self.h[l],m):
                        bits |= self.bit(self.nwalls+j, 1)
                    if value(self.h[j],m) >= value(self.h[u],m):
                        bits |= self.bit(self.nwalls+j, 0)
                for j, f in enumerate(self.lines[:self.nwalls]):
                    bits |= self.bit(j, value(f,m) > 0)
                self.bounds.append(bits)
            for p, q in zip(poly, poly[1:]+poly[:1]):
                boundaries[tuple(sorted((p,q)))].append(i)
        self.polys = polys
        for (p,q), adj in boundaries.items():
            if len(adj) < 2:
                continue
            check(len(adj)==2, "投影小格邻接数异常")
            m = between(p,q)
            f = next(j for j,eq in enumerate(self.lines) if value(eq, m) == 0)
            j, k = adj
            if f < self.nwalls and value(self.lines[f], polys[j][0]) <= 0:
                if any(value(self.lines[f],v) < 0 for v in polys[j]):
                    j,k = k,j
            keys = []
            if f < self.nwalls:
                skip = self.e[f][0] if f < self.ne else -1
                r = self.order(m,skip)
                for l,u in pairwise(r):
                    idx = len(self.ports)
                    self.ports.append((f,p,q,l,u))
                    self.on[f,p].append(idx)
                    self.on[f,q].append(idx)
                    keys.append(idx)
            for v in self.regions[j]:
                for w in self.regions[k]:
                    a,b = self.interval(v,m)
                    c,d = self.interval(w,m)
                    if max(a,c) >= min(b,d):
                        continue
                    z = (max(a,c)+min(b,d))/2
                    tag = next((h for h in keys if self.level(h,m)[0] < z < self.level(h,m)[1]),None)
                    check(tag is not None or f>=self.nwalls, "竖直截面高度不完整")
                    self.sides.append((v,w,tag,f))

    @staticmethod
    def bit(j, sense):
        return 1 << (2*j+int(sense))

    def order(self,p,skip=-1):
        rows = [i for i in self.r if i!=skip and inside(p,self.tris[i])]
        return sorted(rows+self.frames, key=lambda i:value(self.h[i],p))

    def interval(self,v,p):
        _,l,u = self.nodes[v]
        return value(self.h[l],p),value(self.h[u],p)

    def level(self,h,p):
        l,u = self.ports[h][-2:]
        return value(self.h[l],p),value(self.h[u],p)

    def active(self,p,chosen):
        ans = []
        for e, (i,u,v) in enumerate(self.e):
            if i in chosen and min(u[0],v[0]) <= p[0] <= max(u[0],v[0]) and value(self.lines[e],p)==0:
                ans.append(e)
        return ans

    def prepare(self):
        """同一投影小边上求第一批间隙，不在真截面上跨层。"""
        self.first_limits = {}
        self.across = defaultdict(list)
        self.available = set()
        self.home = set()
        self.original = {p:self.active(p,range(len(self.tris))) for f,p in self.on}
        for j,(f,p,q,l,u) in enumerate(self.ports):
            m = between(p,q)
            skip = self.e[f][0] if f < self.ne else -1
            a = self.order(m,skip)
            low = next(i for i in reversed(a[:a.index(l)+1]) if i in self.a or i in self.frames)
            high = next(i for i in a[a.index(u):] if i in self.a or i in self.frames)
            if f < self.ne:
                if f not in self.active(m,[skip]):
                    continue
                z = value(self.h[skip],m)
                if not value(self.h[low],m) < z < value(self.h[high],m):
                    continue
                self.available.add(j)
                lo,hi = self.level(j,m)
                if lo < z < hi:
                    self.home.add(j)
            for s in (p,q):
                lo,hi = self.level(j,s)
                if lo >= hi:
                    continue
                self.first_limits[j,s] = value(self.h[low],s),value(self.h[high],s)
                for h in self.on[f,s]:
                    if h==j:
                        continue
                    left,right = self.level(h,s)
                    if max(lo,left)<min(hi,right):
                        self.across[j,s].append(h)

    def walls(self,marks,count):
        selected = self.r | marks
        direct = {j for j in self.available if self.e[self.ports[j][0]][0] in selected}
        uv = Union(direct)
        init, hand = set(), set()
        for j in direct:
            f,p,q,l,u = self.ports[j]
            if j in self.home:
                init.add(j)
            for s in (p,q):
                if (j,s) not in self.first_limits:
                    continue
                if (len(self.original[s]) >= 2 and
                    any(g != f and self.e[g][0] in selected for g in self.original[s])):
                    init.add(j)
                if any(s[0] == x and i in selected for x,i in self.splits[f]):
                    init.add(j)
                for h in self.across[j,s]:
                    if h in direct:
                        uv.join(j,h)
        base = {uv.find(j) for j in init}
        pending = []
        for i, (tag,v) in enumerate(self.starts):
            if tag not in selected:
                continue
            s = v[:2]
            for j in self.on[self.ne+i,s]:
                if (j,s) in self.first_limits:
                    bottom,top = self.first_limits[j,s]
                    if bottom <= v[2] <= top:
                        pending.append((j,s))
        seen = set()
        while pending:
            j,s = pending.pop()
            if j in seen:
                continue
            seen.add(j)
            f,p,q,l,u = self.ports[j]
            t = q if s == p else p
            if (j,t) not in self.first_limits:
                count["横墙收缩"] += 1
                continue
            bottom,top = self.first_limits[j,t]
            stops = [e for e in self.original[t] if self.e[e][0] in selected
                     and bottom <= value(self.h[self.e[e][0]],t) <= top]
            if not stops:
                pending.extend((h,t) for h in self.across[j,t])
                continue
            a,b = self.level(j,t)
            rec = []
            for e in stops:
                for h in self.on[e,t]:
                    if h in direct:
                        c,d = self.level(h,t)
                        if max(c,a) < min(d,b):
                            rec.append(h)
            check(len(rec)>=2,"正长接合没有两侧接收")
            hand.update(rec)
            count["转弯"] += 1
            if all(v not in self.home for v in rec):
                count["原边被遮挡"] += 1
        extra = {uv.find(j) for j in hand}-base
        count["额外启用的直接格"] += len(extra)
        return seen | {j for j in direct if uv.find(j) in base | extra}

    def cells(self,marks,count):
        walls = self.walls(marks,count)
        dsu = Union(range(len(self.nodes)))
        for v,w,tag,f in self.sides:
            if tag not in walls:
                dsu.join(v,w)
        groups = defaultdict(set)
        for v in range(len(self.nodes)):
            groups[dsu.find(v)].add(v)
        facets = defaultdict(set)
        for v,w,tag,f in self.sides:
            if tag in walls:
                facets[dsu.find(v)].add((f,1))
                facets[dsu.find(w)].add((f,0))
        out = {}
        for r, group in groups.items():
            needed = 0
            for u in group:
                _,l,h = self.nodes[u]
                if l in self.r:
                    needed |= self.bit(self.nwalls+l,1)
                if h in self.r:
                    needed |= self.bit(self.nwalls+h,0)
            for f,sign in facets[r]:
                needed |= self.bit(f,sign)
            check(all(self.bounds[u] & needed == needed for u in group),"有小格越过本分支的一张真实支撑")
            self.check_edges(needed,marks | self.r,count)
            out[frozenset(group)] = len(facets[r])
        count["空间分割"] += 1
        count["空间凸格"] += len(out)
        return out


    def check_edges(self,needed,marks,count):
        """对所有启用的原边，用格的真实半空间直接裁开参数区间。"""
        constraints = []
        while needed:
            mask = needed & -needed
            f,sign = divmod(mask.bit_length()-1,2)
            constraints.append((f,2*sign-1))
            needed -= mask
        for e,(tag,a,b) in enumerate(self.e):
            if tag not in marks:
                continue
            lo,hi = Q(0),Q(1)
            for f,sign in constraints:
                if f < self.nwalls:
                    l = sign*value(self.lines[f],a)
                    u = sign*value(self.lines[f],b)
                else:
                    h = self.h[f-self.nwalls]
                    l = sign*(a[2]-value(h,a))
                    u = sign*(b[2]-value(h,b))
                if max(l,u)<=0:
                    hi = lo
                    break
                if l <= 0:
                    lo = max(lo,l/(l-u))
                if u <= 0:
                    hi = min(hi,l/(l-u))
                if lo>=hi:
                    break
            check(lo>=hi,"原边进入了格内部")
            count["原边与凸格裁剪"] += 1


    def panels(self,group,count):
        """由原子格的闭列独立恢复凸格投影的角列，核验支撑分离的边界见证。"""
        heights = defaultdict(list)
        for v in group:
            i,l,h = self.nodes[v]
            for p in self.polys[i]:
                heights[p].extend(self.interval(v,p))
        corners = convex_hull(heights)

        for j in range(len(self.tris)):
            if j in self.r:
                continue
            sides = []
            for p in corners:
                a = value(self.h[j],p)
                low,high = min(heights[p]),max(heights[p])
                sides.append((low-a,high-a))
            if min(a for a,b in sides)>=0 or max(b for a,b in sides)<=0:
                continue
            cut = [(p,q) for p,q in zip(sides,sides[1:]+sides[:1])
                   if min(p[0],q[0]) <= 0 <= max(p[1],q[1])]
            check(bool(cut),"相邻列未见证中间平面的严格分隔")
            contacts = []
            for k,(a,b) in enumerate(sides):
                if a <= 0 <= b:
                    contacts.append(corners[k])
                for i in range(2):
                    c,d = sides[k-1][i], sides[k][i]
                    if c*d < 0:
                        contacts.append(affine(corners[k-1],corners[k],c/(c-d)))
            check(bool(contacts),"没有边界横穿")
            nreal = sum(inside(p,self.tris[j]) for p in contacts)
            tri = self.tris[j]
            strict = any(inside(p,tri) and all(value(line(u,v),p)!=0 for u,v in zip(tri,tri[1:]+tri[:1]))
                         for p in contacts)
            check(not strict or nreal==len(contacts),"有严格横穿的真面只覆盖部分截面")
            if not strict and nreal:
                count["仅在原边上读到的接触"] += 1
            else:
                count["实际中间横穿" if strict else "支撑空穿"] += 1
            count["中间凸包的分隔平面"] += 1

    def check_marks(self,count):
        ghost = set(range(len(self.tris)))-self.r
        maps = {}
        for g in subsets(ghost):
            cells = self.cells(g,count)
            maps[g] = cells
            for group,k in cells.items():
                good = [z for z in subsets(g) if len(z) <= 2*k and
                        all(group in maps[w] for w in maps if z <= w <= g)]
                check(len(good)>0,"没有找到逐侧面的删标记证书")
                count["保格证书"] += 1
                count["保留数最大值"] = max(count["保留数最大值"],len(good[0]))
                count["删标记验证"] += sum(good[0] <= w <= g for w in maps)
                if g == frozenset(ghost):
                    self.panels(group,count)


def build(rng):
    xs = rng.sample(range(-94,95),18)
    return [[(Q(xs[3*i+j]),Q(rng.randint(-95003,95003),1000),Q(rng.randint(-70003,70003),1000))
             for j in range(3)] for i in range(6)]


def lens():
    """上下界夹出的隐藏格。移去低处的标记后，高处横墙才接入这格。"""
    hs = [(1,Q(1,25),20),(-1,Q(-1,10),22),(Q(1,50),Q(1,30),7)]
    bases = [[(-96,-84),(89,-71),(9,91)],[(-93,-76),(95,-87),(4,92)],
             [(-88,-89),(91,-79),(-8,96)]]
    t = [[(Q(x),Q(y),Q(value(h,(x,y)))) for x,y in base] for h,base in zip(hs,bases)]
    for face in [[(-70,0,0),(70,0,0),(59,23,-3)],
                 [(0,-12,12),(19,-30,5),(28,-19,3)],
                 [(-31,-3,-51),(33,-4,-48),(37,-6,-55)]]:
        t.append([tuple(map(Q,v)) for v in face])
    return t


def check_lens(count):
    s = Scene(lens(),[0,1],range(3))
    s.prepare()
    s.check_marks(count)
    before = s.walls({3,4,5},Counter())
    after = s.walls({3,4},Counter())
    u = {j for j in s.available if s.ports[j][0] == 9 and
         s.level(j,between(*s.ports[j][1:3]))[0] > 0 and
         abs(between(*s.ports[j][1:3])[0])<9}
    check(bool(u) and not u & before and u <= after,"隐藏格应当在删除低处截停后启用")
    count["删去纯标记后新增直接格的实例"] += 1


def main():
    count = Counter()
    rng = Random(6120215)
    turn_test(rng,count)
    print("路径恢复核验完成",dict(count),flush=True)
    check_lens(count)
    for idx in range(12):
        t = build(rng)
        scene = Scene(t,([0] if idx%2 else [0,1]),range(3))
        scene.prepare()
        scene.check_marks(count)
    print("三维有理数核验完成",dict(sorted(count.items())))


if __name__ == "__main__":
    main()
