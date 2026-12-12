"""精确核验互补二进块、双参数三角形、同线相切椭圆和三维球的共同关联表。"""

from collections import Counter
from fractions import Fraction
from itertools import chain
from random import Random


def power(exp, coeff=1):
    return {exp: coeff} if coeff else {}


def add(*terms):
    result = Counter()
    for term in terms:
        result.update(term)
    return {e: z for e, z in result.items() if z}


def shift(term, exp=0, coeff=1):
    return {e+exp: z*coeff for e, z in term.items() if coeff*z}


def square(term):
    result = Counter()
    for a, u in term.items():
        for b, v in term.items():
            result[a+b] += u*v
    return {e: z for e,z in result.items() if z}


def sign(term):
    """按降幂精确求符号。若下一段不可能抵消当前项，就不用展开大整数。"""
    total = sum(abs(z) for z in term.values())
    acc = 0
    prev = None
    for exponent in sorted(term, reverse=True):
        if acc:
            gap = prev-exponent
            if gap >= total.bit_length():
                return 1 if acc > 0 else -1
            acc <<= gap
        acc += term[exponent]
        prev = exponent
    return (acc > 0)-(acc < 0)


def literal(term):
    return sum((c*Fraction(2)**e for e,c in term.items()), Fraction(0))


def level(t):
    return (t & -t).bit_length()-1


def model(d):
    n = 1 << d
    g = [16*8**i for i in range(d+1)]
    a, z = [power(0)], [0]
    for t in range(1,n):
        h = level(t)
        a.append(add(a[-1], power(-g[d-h]//4)))
        z.append(z[-1]+g[h])
    blocks = []
    for i in range(d+1):
        j = d-i
        for ax in range(1 << j):
            for by in range(1 << i):
                u, w = ax << i, by << j
                v, end = u+(1 << i)-1, w+(1 << j)-1
                h = g[j]//2
                ce = z[end]-z[w]
                eta = -h-ce
                px = add(a[u], power(eta-2,-1))
                pyexp = z[w]-h
                assert sign(add(a[v],shift(a[u],coeff=-1),power(eta-2,-1))) <= 0
                blocks.append(((i, ax, by), (u,v,w,end), px, pyexp, -eta))
    return n,a,z,blocks


def switch_paths(d, selected):
    """每个二进交换位置恰保留一个输入、一个输出，并查验格心的全层迹。"""
    n = 1 << d
    chosen = []
    marked = set()
    for i in range(d+1):
        layer = set()
        for a in range(n >> i):
            for b in range(1 << i):
                key = (i,a & ~1,b & ~1)
                marked.add(key)
                if ((a ^ b) & 1) == int(key in selected):
                    layer.add((a,b))
        assert len(layer) == n//2
        chosen.append(layer)
    assert len(marked) == (d+3)*n//4 and selected <= marked
    visited = set()
    maximum = 0
    for a,b in chosen[0]:
        start = a
        path = [(0,a,b)]
        for i in range(1,d+1):
            children = [(a//2,2*b+f) for f in (0,1) if (a//2,2*b+f) in chosen[i]]
            assert len(children) == 1
            a,b = children[0]
            path.append((i,a,b))
        cell = {(i,start >> i,b >> (d-i)) for i in range(d+1)}
        assert set(path) == cell and not (cell & selected or cell & visited)
        visited.update(cell)
        maximum = max(maximum, len(cell & marked))
    assert (marked-selected) <= visited and maximum*(n//2) >= len(marked)-len(selected)


def check_switches():
    rng = Random(20261210)
    count = 0
    for d in range(1,8):
        n = 1 << d
        marks = [(i,a,b) for i in range(d+1)
                 for a in range(0,n >> i,2) for b in range(0,1 << i,2)]
        if d <= 3:
            selections = ({v for j,v in enumerate(marks) if mask >> j & 1}
                          for mask in range(1 << len(marks)))
        else:
            selections = chain([set(),set(marks)], (
                {v for v in marks if rng.random() < rate}
                for rate in [0.1,0.34,0.5,0.88]*4))
        for selected in selections:
            switch_paths(d,selected)
            count += 1
    print(f"二进路径分割通过 {count} 组网点选择，深度一至三穷举全部子集。")


def check_geometry(d, use_literal):
    n,a,z,blocks = model(d)
    ymax = z[-1]
    lam_exp = -(4*ymax+max(row[-1] for row in blocks)+2)
    tests = 0
    direct = 0
    traces = set()
    for (i,ax,by),(u,v,w,end),px,pyexp,_ in blocks:
        observed = set()
        if use_literal:
            xx, yy = literal(px), Fraction(2)**pyexp
            lam = Fraction(2)**lam_exp
        for s, aa in enumerate(a):
            delta = add(aa, shift(px,coeff=-1))
            dsq = square(delta)
            wall = sign(delta)>0
            for t, zb in enumerate(z):
                h = pyexp-zb
                slant = sign(add(shift(aa,h),shift(delta,coeff=-1)))>0
                tr_open = wall and h<0 and slant
                tr_cut = wall and h<=-2 and slant
                ellipse = add(dsq,power(2*h+1,-1),power(4*h))
                ball = add(ellipse,power(2*lam_exp+8*pyexp))
                expect = u<=s<=v and w<=t<=end
                # 连续几何全部独立与整数块关系比较，球亦单独检验严格外侧。
                assert (tr_open,tr_cut) == (expect,expect)
                side = -1 if expect else 1
                assert sign(ellipse)==side and sign(ball)==side
                if tr_open:
                    observed.add((s,t))
                if use_literal:
                    # 小深度直接代入通常的平方距离，避免只验证展开后的共同笔误。
                    aa0,bb = literal(aa), Fraction(2)**zb
                    vv, ypoint = bb**2, yy**2
                    cy,cz = 1/vv, (1-1/vv**2)/(2*lam)
                    rad2 = cy**2+cz**2
                    assert ((xx-aa0)**2+((ypoint-vv)/vv)**2 < 1)==expect
                    assert ((xx-aa0)**2+(ypoint-cy)**2+(lam*ypoint**2-cz)**2 < rad2)==expect
                    assert (xx<aa0 and yy<bb and xx/aa0+yy/bb>1)==expect
                    assert (xx<aa0 and 4*yy<=bb and xx/aa0+yy/bb>1)==expect
                    direct += 1
                tests += 1
        pattern = frozenset(observed)
        assert pattern not in traces
        traces.add(pattern)
    print(f"深度 {d} 完成 {tests} 个块与单位格的四族关联核验，另有 {direct} 次直接坐标复算。")
    return tests


if __name__ == "__main__":
    rng = Random(361024)
    for _ in range(2000):
        terms = add(*(power(rng.randrange(-100,101), rng.randrange(-12,13)) for _ in range(10)))
        actual = literal(terms)
        assert sign(terms) == (actual>0)-(actual<0)
    check_switches()
    total = sum(check_geometry(d,d<=3) for d in range(1,6))
    print(f"全部通过，共 {total} 个不同的块与格查询组合。上述有限整数核验不替代任意深度证明。")
