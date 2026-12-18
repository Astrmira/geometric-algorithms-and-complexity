"""笔记 620–624。用有理数重建两份真屋面，核对分排、保留、凸包与贯穿。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, pairwise
from random import Random

from verify_local_cuttings import check
from verify_compressed_spatial_cores import area, edges
from verify_parallel_walls_and_gap_routes import (
    Union, between, convex_hull, line, plane, split_polygon, value, vector,
)


def point(x, y):
    return Q(x), Q(y)


FRAME = (point(0,0),point(100,0),point(100,100),point(0,100))


def nonnegative(poly, h):
    if not poly:
        return ()
    vals = [value(h,p) for p in poly]
    if min(vals)>=0:
        return poly
    if max(vals)<=0:
        return ()
    return tuple(split_polygon(poly,h)[1])


def planes_on(heights, ids, poly=FRAME):
    out = {}
    for i in ids:
        part = poly
        for j in ids:
            if j!=i:
                part = nonnegative(part,vector(heights[j],heights[i]))
                if not part:
                    break
        if part:
            out[i] = tuple(convex_hull(set(part)))
            check(area(out[i])>0,"仿射面退化")
    return out


def center(poly):
    return tuple(sum(p[i] for p in poly)/len(poly) for i in range(2))


def neighbors(poly):
    return {tuple(sorted((p,q))) for p,q in edges(poly)}


def ordered(s):
    return tuple(sorted(s))


def lift(h,p):
    return p+(value(h,p),)


class Slice:
    def __init__(self, h, faces, events, x, y, stats):
        self.h = h
        self.x, self.y = x,y
        self.box = (point(x,0),point(y,0),point(y,100),point(x,100))
        self.marks = set(self.box)|{p for p in events if p[0] in (x,y)}
        self.plates = {}
        self.mates = defaultdict(set)
        self.folds = {}
        self.special = set()
        pairs = defaultdict(list)
        self.end = {}
        for i,poly in faces.items():
            patch = nonnegative(nonnegative(poly,(1,0,-x)),(-1,0,y))
            if patch:
                patch = tuple(convex_hull(set(patch)))
                self.plates[i] = patch
                for e in neighbors(patch):
                    pairs[e].append(i)
        for e,tags in pairs.items():
            if len(tags)==2:
                i,j = tags
                self.mates[i].add(j)
                self.mates[j].add(i)
                self.folds[e] = ordered(tags)
            else:
                check(len(tags)==1,"一条边入射的屋面数错误")
                check(any(value(line(a,b),p)==value(line(a,b),q)==0
                          for a,b in edges(self.box) for p,q in [e]),"有悬空的折线")
        check(sum(area(poly) for poly in self.plates.values())==area(self.box),"各片面积之和错误")
        check(len(self.plates)==1+len(self.folds),"屋面中仍有内点")
        for i,poly in self.plates.items():
            if any(all(value(line(a,b),p)>=0 for a,b in edges(poly)) for p in self.marks):
                self.special.add(i)
            elif len(self.mates[i])!=2:
                self.special.add(i)
            else:
                check(len(poly)==4,"常规片不是四边形")
        self.outer = {e for e,pair in self.folds.items() if self.special.intersection(pair)}
        self.bound = self.marks|{p for e in self.outer for p in e}
        self.top = {p:min(value(h[i],p) for i in self.plates)
                    for p in self.bound|{p for e in self.folds for p in e}}
        self.runs = {}
        groups = Union(set(self.plates)-self.special)
        for i,j in self.folds.values():
            if i not in self.special and j not in self.special:
                groups.join(i,j)
        for i,poly in self.plates.items():
            if i not in self.special:
                b = groups.find(i)
                self.runs.setdefault(b,[]).append(i)
                self.end[i] = b
        stats["梯形总数"] += 1
        stats["全部真折线"] += len(self.folds)
        stats["外缘"] += len(self.outer)
        stats["常规片数"] += len(self.end)
        stats["非空整排"] += len(self.runs)

    def hulls(self, stats):
        """直接验证每块插值平面在全部生成点上方，并用精确面积验证无遗漏。"""
        for i in self.special:
            check(set(self.plates[i])<=self.bound,"特殊片没有完整抬起")
        for run in self.runs.values():
            poly = convex_hull(set().union(*(set(self.plates[i]) for i in run)))
            check(len(poly)==4 and set(poly)<=self.bound,"整排不是四个外角")
            check(area(poly)==sum(area(self.plates[i]) for i in run),"整排面积不符")
            verts = [p+(self.top[p],) for p in poly]
            patches = set()
            for tri in combinations(verts,3):
                s = plane(tri)
                if all(value(s,p)>=p[2] for p in verts):
                    check(all(value(s,p)>=self.top[p] for p in self.bound),"加入其他片后凸包改变")
                    patches.add(s)
            check(len(patches) in (1,2),"四角上壳的片数错误")
            stats["四角上壳复核"] += 1

    def residual(self, probes, stats):
        for h in probes:
            if any(value(h,p)<=self.top[p] for p in self.bound):
                continue
            hit = set()
            for i,poly in self.plates.items():
                if any(value(h,p)<self.top[p] for p in poly):
                    hit.add(i)
            if not hit:
                continue
            check(not (hit & self.special),"剩余标签进入特殊片")
            check(len({self.end[i] for i in hit})==1,"剩余标签进入多排")
            stats["只入一排的截面"] += 1
            changes = 0
            for p,q in self.folds:
                changes += (value(h,p)-self.top[p])*(value(h,q)-self.top[q])<=0
            if changes:
                stats["由真实三重交登记"] += 1
                continue
            hub = next(iter(self.end[i] for i in hit))
            run = self.runs[hub]
            poly = convex_hull(set().union(*(set(self.plates[i]) for i in run)))
            section = poly
            for i in run:
                section = nonnegative(section,vector(self.h[i],h))
            check(len(convex_hull(set(section)))==4,"没有三重交的截面未贯穿")
            check(sum(any(value(line(a,b),p)==0 for p in section)
                      for a,b in edges(poly))==2,"贯穿截面的长边接触数错误")
            stats["无三重交的整截面"] += 1


def sweep(h, ids, cuts, stats):
    faces = planes_on(h,ids)
    uses = defaultdict(set)
    for i,poly in faces.items():
        for p in poly:
            uses[p].add(i)
    events = {p:tags for p,tags in uses.items() if len(tags)>2}
    stats["三面事件"] += len(events)
    ticks = sorted({Q(0),Q(100)}|set(cuts)|{p[0] for p in events})
    return [Slice(h,faces,events,x,y,stats) for x,y in pairwise(ticks)],events

def recover(large, events, small, ids, probes, stats):
    idx = defaultdict(list)
    for part in small:
        for chord in part.outer:
            idx[part.folds[chord]].append(chord)
    used = set()
    for roof in large:
        sources = set().union(*(tags for p,tags in events.items() if p[0] in (roof.x,roof.y)))
        if not sources<=ids:
            continue
        for p,q in roof.outer:
            parent = roof.folds[p,q]
            seed = min(set(parent)&roof.special,key=lambda i:len(roof.mates[i]))
            if not roof.mates[seed]|{seed}<=ids:
                continue
            found = [(a,b) for a,b in idx[parent] if p<=a<b<=q]
            check(found,"保留相邻片后所有子弦都不在短表")
            check(not used.intersection(found),"同一子弦的归属重复")
            used.update(found)
            stats["外缘见证复核"] += 1
            if (p,q) not in found:
                stats["原弦被分段后读回"] += 1
            if not any(a<=between(p,q)<=b for a,b in found):
                stats["大弦中点丢失而子弦保留"] += 1
            for h in probes:
                if not (value(h,p)<roof.top[p] and value(h,q)<roof.top[q]):
                    continue
                a,b = found[0]
                x = between(a,b)
                z = value(roof.h[parent[0]],x)
                check(value(h,x)<z,"整弦下方的标签未在子弦出现")
                check(z==min(value(roof.h[i],x) for i in roof.plates),"读数被同层真面阻断")
                stats["整弦共同截点"] += 1


def corner_stacks(depth,rng):
    """从四角逐层向内放不相交的折线，改变各层的倾角。"""
    h = [point(0,0)+(Q(0),)]
    for side in range(4):
        v = h[0]
        for j in range(depth):
            a,b = [43-6*j+rng.randrange(3) for _ in range(2)]
            xa,ya = (1 if side%2==0 else -1),(1 if side<2 else -1)
            da,db = (Q(xa,a),Q(ya,b))
            inc = da,db,-1+(Q(100,a) if xa<0 else 0)+(Q(100,b) if ya<0 else 0)
            scale = Q(rng.randrange(4,26),3)
            v = tuple(x+scale*y for x,y in zip(v,inc))
            h.append(v)
    return h


def examples(rng):
    for k in (2,4,5):
        yield corner_stacks(k,rng),[]
    for _ in range(3):
        yield [(Q(rng.randrange(-100,100),80),Q(rng.randrange(-80,100),97),
                Q(rng.randrange(-60,45),9)) for _ in range(14)], [Q(40),Q(70)]


def main():
    stats = Counter()
    rng = Random(6200624)
    for h,cuts in examples(rng):
        keys = set(range(len(h)))
        large,events = sweep(h,keys,cuts,stats)
        probes = []
        for roof in large:
            for p,q in roof.folds:
                f,g = roof.folds[p,q]
                a,b,c = between(h[f],h[g])
                for k in (1,5,50):
                    probes.append((a,b,c-Q(1,k)))
                for k in (-1,1):
                    probes.append((a+Q(k,80),b,c-Q(k,80)*between(p,q)[0]))
        for roof in large:
            roof.hulls(stats)
            roof.residual(probes,stats)
        for j in range(30):
            deleted = rng.sample(sorted(keys),j%min(6,len(h)))
            ids = keys-set(deleted)
            more = {Q(i,3) for i in rng.sample(range(1,300),4+j%5)}
            small,other = sweep(h,ids,set(cuts)|more,stats)
            for roof in small:
                roof.hulls(stats)
            recover(large,events,small,ids,probes,stats)
            stats["真面删样及新增切口"] += 1
    for label in ("三面事件","原弦被分段后读回","大弦中点丢失而子弦保留","无三重交的整截面","由真实三重交登记"):
        check(stats[label]>0,"缺少独立正例"+label)
    print("外缘、凸包与贯穿截面核验完成",dict(sorted(stats.items())))


if __name__=="__main__":
    main()
