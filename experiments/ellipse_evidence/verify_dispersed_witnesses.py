"""用整数和有理数核验分散见证、浅迹分解和共同见证的几何判据。"""

from fractions import Fraction as F
from itertools import combinations, product
from math import isqrt
from random import Random


def prefix_parts(n, b, depth, last):
    """返回完整通过墙的块和墙所在的整叶，秩从零开始。"""
    lo, hi = 0, n
    parts = []
    for _ in range(depth):
        if hi-lo <= 1:
            break
        size = hi-lo
        kids = min(size, b)
        cuts = [lo+i*size//kids for i in range(kids+1)]
        left, right = next((x,y) for x,y in zip(cuts,cuts[1:]) if x <= last < y)
        if lo < left:
            parts.append((lo,left))
        lo, hi = left, right
    return parts, (lo,hi)


def check_trees():
    count = 0
    for n in range(1,53):
        for b, depth, last in product(range(2,7),range(5),range(n)):
            parts, (lo,hi) = prefix_parts(n,b,depth,last)
            assert hi-lo <= (n+b**depth-1)//b**depth
            ranks = [i for left,right in parts for i in range(left,right)]
            assert ranks+list(range(lo,last+1)) == list(range(last+1))
            assert len(parts) <= depth and lo <= last < hi
            count += 1
    return count


def hit(p, a, b, lam):
    x,y = p
    return x < a and (y < b if lam == 1 else 4*y <= b) and b*x+a*y > a*b


def check_groups():
    rng = Random(361211)
    points = [(x,y) for x,y in product(range(1,15),range(1,13))]
    n = len(points)
    count = 0
    for lam in (1,4):
        for b,depth in ((2,1),(3,2),(4,3)):
            groups = {}
            for a,top in product(range(3,17,2),range(4,37,4)):
                real = {i for i,p in enumerate(points) if hit(p,a,top,lam)}
                if not real:
                    continue
                witness = {i for i in real if rng.randrange(5)}
                if not witness:
                    continue
                last = max(i for i,(x,y) in enumerate(points) if x < a)
                parts, leaf = prefix_parts(n,b,depth,last)
                candidates = [(False,p) for p in parts]+[(True,leaf)]
                terminal,(lo,hi) = max(candidates,key=lambda z:
                    sum(z[1][0] <= i < z[1][1] for i in witness))
                local = set(range(lo,hi))
                assert len(witness & local)*(depth+1) >= len(witness)
                if not terminal:
                    assert real & local == {i for i in local if
                        (points[i][1]<top if lam==1 else 4*points[i][1]<=top)
                        and top*points[i][0]+a*points[i][1]>a*top}
                groups.setdefault((terminal,lo,hi),[]).append((real,witness))
            for (_,lo,hi), rows in groups.items():
                local = set(range(lo,hi))
                for (a,e),(bset,f) in combinations(rows,2):
                    mass = F(min(len(e),len(f)),2*(depth+1))
                    if min(len(e & bset),len(f & a)) < mass:
                        assert len((a ^ bset) & local) >= mass
                        count += 1
    assert count > 0
    return count


def vertices(w, lam):
    X,Y = map(max,zip(*w))
    # 边界线写成 A*u+B*v=C，含四条参数矩形边。
    lines = [(1,0,F(0)),(0,1,F(0)),(1,0,F(1,X)),(0,1,F(1,lam*Y))]
    lines += [(x,y,F(1)) for x,y in w]
    out = set()
    for (a,b,c),(d,e,f) in combinations(lines,2):
        det = a*e-b*d
        if det:
            u,v = (c*e-b*f)/det,(a*f-c*d)/det
            if (0<=u<=F(1,X) and 0<=v<=F(1,lam*Y)
                    and all(x*u+y*v>=1 for x,y in w)):
                out.add((u,v))
    return X,Y,out


def full_dim(w, lam):
    X,Y = map(max,zip(*w))
    return all(F(x,X)+F(y,lam*Y)>1 for x,y in w)


def strict_feasible(w, lam, z=None, fail_gate=None):
    """消去 v，检查真实参数能否命中见证并避开指定点。"""
    X,Y = map(max,zip(*w))
    lo,hi = F(0),F(1,X)
    floor_v = [(F(0),F(0))]+[(F(-x,y),F(1,y)) for x,y in w]
    ceil_v = [(F(0),F(1,lam*Y))]
    if fail_gate == 'x':
        lo = max(lo,F(1,z[0]))
    elif fail_gate == 'y':
        floor_v.append((F(0),F(1,lam*z[1])))
    elif z is not None:
        ceil_v.append((F(-z[0],z[1]),F(1,z[1])))
    for m,k in floor_v:
        for a,b in ceil_v:
            if m > a:
                hi = min(hi,(b-k)/(m-a))
            elif m < a:
                lo = max(lo,(b-k)/(m-a))
            elif k >= b:
                return False
    return lo < hi


def check_forced():
    pts = list(product((1,2,4,7),(1,3,5)))
    queries = pts+[(F(3,2),F(9,4)),(F(5,2),F(7,2))]
    count = equal = unequal = 0
    for lam,k in product((1,4),range(1,4)):
        for w in combinations(pts,k):
            assert full_dim(w,lam) == strict_feasible(w,lam)
            if not full_dim(w,lam):
                continue
            X,Y,ext = vertices(w,lam)
            assert ext
            for z in queries:
                val = min(z[0]*u+z[1]*v for u,v in ext)
                forced = z[0]<=X and z[1]<=Y and val>=1
                escaped = any(strict_feasible(w,lam,z,d) for d in ('x','y',None))
                assert forced != escaped, (lam,w,z,val)
                equal += int(forced and val == 1 and z not in w)
                unequal += int(z[0]<=X and z[1]<=Y and val<1)
                count += 1
    assert equal>0 and unequal>0
    return count,equal


def prime(n):
    return n>1 and all(n%d for d in range(2,isqrt(n)+1))


def check_affine():
    r = 12
    s = next(p for p in range(64*r*r+1,65*r*r) if prime(p))
    ell = r//2+1
    slopes = [a for a in range(s) if all(min((a*i)%s,(-a*i)%s)>6*r for i in range(1,r))]
    assert len(slopes)>s//2
    data = list(product(range(ell),range(s)))
    ranks = [{p:i for i,p in enumerate(sorted(data,key=key))} for key in
             (lambda p:(p[1],p[0]),lambda p:(p[0]-p[1],p[0]),lambda p:p)]
    # 验证每个余数落入合法源块，最后的短尾并入前一块。
    starts = list(range(0,s-r+1,r))
    sizes = [j-i for i,j in zip(starts,starts[1:]+[s])]
    assert sum(sizes)==s and all(r<=k<2*r for k in sizes)
    rng = Random(361212)
    labels = [(a,d) for a in rng.sample(slopes,12) for d in (0,1,s-1,rng.randrange(s))]
    labels = list(dict.fromkeys(labels))
    rows = []
    for a,d in labels:
        row = [(t,(a*t+d)%s) for t in range(ell)]
        rows.append(set(row))
        for ranks_by,limit in zip(ranks,(1,1,2)):
            ind = sorted(ranks_by[p] for p in row)
            assert all(j-i>=r*r for i,j in zip(ind,ind[limit:]))
        vr = sorted((v,t) for t,v in row)
        assert all(t1-v1>t2-v2 for (v1,t1),(v2,t2) in zip(vr,vr[1:]))
        for (v1,t1),(v2,t2) in combinations(vr,2):
            assert v2-v1-r>5*r
            # 线段和顶门均为线性条件，检查所取整段的两个端点即可。
            for v in (v1+r,v2-1):
                top = s+ell-1-v
                assert top <= s+t1-v1 and (ell-1-t1)*(v2-v1)>=(v-v1)*(t2-t1)
                assert (ell-1,v) in ranks[2]
    assert all(len(a & b)<=1 for a,b in combinations(rows,2))
    for t,v in (data[0],data[-1],(ell//2,s//2)):
        assert all((a*t+(v-a*t)%s)%s==v for a in slopes)
    return r,s,len(slopes),len(labels),ell*s


if __name__ == "__main__":
    trees = check_trees()
    groups = check_groups()
    forced, boundary = check_forced()
    r,s,slopes,examples,n = check_affine()
    print(f"前缀精确分解与叶容量核验 {trees} 次，局部真迹单向分离核验 {groups} 对。")
    print(f"共同见证的两种有理数判据一致 {forced} 次，其中非指定点的等号命中 {boundary} 次。")
    print(f"有限域例取 r={r}、素数 {s}，共有 {slopes} 个合法斜率、{n} 个指定底点。")
    print(f"全部斜率已穷举；另对 {examples} 条抽样标签逐条核验三种秩窗口和被迫包含的点。")
