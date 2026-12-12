"""精确核验逐点添加高斜率查询、原迹保持和连续两轮的方向证书。"""

from fractions import Fraction as F
from math import lcm


class Instance:
    def __init__(self, r):
        self.r = r
        self.pts = [(F(3, 2), F(1))]
        self.blocks = [(0,)]
        self.labels = []
        self.fans = []

    def extend(self, pivots, j_count):
        r = self.r
        old = tuple(self.pts)
        xs = sorted(x for x, _ in old)
        assert len(xs) == len(set(xs)) and len(set(pivots)) == len(pivots)
        gap = min([xs[0]-1, 2-xs[-1], F(1, 4)] + [b-a for a, b in zip(xs, xs[1:])])
        w = gap / 100
        old_bound = max([F(1)] + [y for _, y in old] + [b for _, b, _ in self.labels])
        first = (100 * (1 + old_bound)) // w + 1
        ratio = 1 + 100 // w
        slopes = [first * ratio ** j for j in range(j_count)]
        eta = min(w / 100, min(y for _, y in old)/(4*slopes[-1]))
        groups = []
        pending = []
        def block(x, ys):
            ids = tuple(range(len(self.pts), len(self.pts)+len(ys)))
            assert len(ids) == len(ys) and len(ids) > 0
            self.pts.extend((x, y) for y in ys)
            self.blocks.append(ids)
            groups.append((x, ids))
            return ids
        for p in pivots:
            xp, _ = old[p]
            a = xp + eta
            for j, s in enumerate(slopes):
                shift = w * (j+1) / (100*(j_count+1))
                xc = xp - 2*w + shift
                priv = block(xc, [s * (a-xc+w/100+w*i/(1000*r)) for i in range(r-1)])
                q = len(self.labels)
                self.labels.append((a, a*s, (p,) + priv))
                guards = []
                for offset in [3, 1]:
                    xg = xp - offset*w + shift
                    gg = block(xg, [s*(a-xg-w/1000-w*i/(10000*r)) for i in range(r)])
                    guards.append(gg)
                    pending.append((xg, gg))
                self.fans.append((p, q, s, priv, *guards))
        all_x = sorted(set(x for x, _ in self.pts))
        assert len(all_x) == len(xs) + len(groups)
        dx = min(b-a for a, b in zip(all_x, all_x[1:]))
        ymin, ymax = min(y for _, y in self.pts), max(y for _, y in self.pts)
        big = 100*(1+all_x[-1])*(1+ymax)/dx
        zeta = min(gap/10, dx/8, all_x[0]*ymin/(4*big))
        eps = min(zeta/4, w/10000)
        for x, ids in groups:
            for i, idx in enumerate(ids, 1):
                self.pts[idx] = x + eps*i/(r+1), self.pts[idx][1]
        for xg, gg in pending:
            self.labels.append((xg+zeta, big, gg))
        return range(len(self.fans)-len(pivots)*j_count, len(self.fans))

    def verify(self, capped):
        r = self.r
        U = lcm(*(v.denominator for pt in self.pts for v in pt))
        xy = [(int(x*U), int(y*U)) for x,y in self.pts]
        assert len(set(x for x,_ in xy)) == len(xy) and all(U<x<2*U for x,_ in xy)
        boxes = []
        for ids in self.blocks:
            xx, yy = zip(*(xy[i] for i in ids))
            boxes.append((min(xx), max(xx), min(yy), max(yy), ids))
        degree = [0]*len(xy)
        seen = {}
        for j, (a, b, expected) in enumerate(self.labels):
            assert 1<a<2
            aa, bb = a*U, b*U
            an, ad, bn, bd = aa.numerator, aa.denominator, bb.numerator, bb.denominator
            xx, yy, ab = bn*ad, an*bd, an*bn
            truth = set()
            for xl, xr, yl, yr, ids in boxes:
                if xl*ad>=an or (4*yl*bd>bn if capped else yl*bd>=bn) or xr*xx+yr*yy<=ab:
                    continue
                if xr*ad<an and (4*yr*bd<=bn if capped else yr*bd<bn) and xl*xx+yl*yy>ab:
                    truth.update(ids)
                else:
                    truth.update(i for i in ids if xy[i][0]*ad<an
                                 and (4*xy[i][1]*bd<=bn if capped else xy[i][1]*bd<bn)
                                 and xy[i][0]*xx+xy[i][1]*yy>ab)
            assert truth == set(expected) and len(truth) == r
            # 每个新中心至多与旧标签共用一个枢点，支持列互不相交。
            overlaps = {}
            for i in truth:
                degree[i] += 1
                for prev in seen.get(i, []):
                    overlaps[prev] = overlaps.get(prev, 0) + 1
                seen.setdefault(i, []).append(j)
            assert max(overlaps.values(), default=0) <= 1
        assert all(degree)
        for p,q,s,priv,left,right in self.fans:
            a, b, _ = self.labels[q]
            for factor, gg in [(3,left), (5,right)]:
                t = F(factor*s, 4)
                assert all((self.pts[i][0]<a and
                            (4*self.pts[i][1]<=b if capped else self.pts[i][1]<b)
                            and self.pts[i][1]+s*self.pts[i][0]<b) for i in gg)
                offset = t.numerator
                weight = t.denominator
                score = lambda i: offset*xy[i][0] + weight*xy[i][1]
                assert min(map(score, gg)) > max(map(score, priv))
                if factor==3:
                    assert max(xy[i][0] for i in gg)<min(xy[i][0] for i in priv)
                else:
                    assert min(xy[i][0] for i in gg)>max(xy[i][0] for i in priv)


def run(r, J, second):
    ins = Instance(r)
    seed = list(ins.extend([0], 1))[0]
    q0 = ins.fans[seed][1]
    k = (r+31)//32
    roots = ins.labels[q0][2]
    chosen = roots[:k+1] if second else roots
    first = list(ins.extend(chosen, J))
    if second:
        ps = [p for idx in first for p in ins.fans[idx][3][:k+1]]
        ins.extend(ps, J)
    for cap in [False, True]:
        ins.verify(cap)
    current = set(range(len(ins.labels)))
    for step in range(1+second):
        # 仅用已验证的子窗口支撑来剥离，得到真实幸存集的子集。
        certificates = {}
        for p, q, s, *_ in ins.fans:
            if q in current:
                certificates.setdefault(p, []).append(s)
        active = set()
        for p, slopes in certificates.items():
            kept = []
            for s in sorted(slopes):
                if not kept or 5*kept[-1]<=3*s:
                    kept.append(s)
            if len(kept)>=J:
                active.add(p)
        current = {q for q in current if len(active.intersection(ins.labels[q][2]))>k}
        assert q0 in current
    print(f"两种顶门均通过，迹重 {r}，每个所选点 {J} 个方向，数据点 {len(ins.pts)}，"
          f"标签 {len(ins.labels)}，首轮指定点 {len(chosen)}，中心至少幸存 {1+second} 轮")


if __name__ == "__main__":
    run(129, 2, False)
    run(129, 2, True)
