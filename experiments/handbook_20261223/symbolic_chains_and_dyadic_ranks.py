"""2067 至 2070 的齐次结式、关系图路径、球分组及二进排名检查。"""
from itertools import product
from math import log2
from random import Random

import sympy as sp


def symbolic():
    u,x,y,z = sp.symbols("u x y z")
    # 每个首尾二元式都无单端因子，在无穷点上仍保留非零系数。
    base = [y-x**2-u, y**2-x-u, x*y-u*x+2*y-1, (x+u)*y**2+y-x-1]
    for r in base:
        for s in base:
            t = s.xreplace({x:y,y:z})
            out = sp.Poly(sp.resultant(r,t,y),x,z,u)
            assert not out.is_zero
            assert out.degree(x)==sp.degree(r,x)*sp.degree(s,x)
            assert out.degree(z)==sp.degree(r,y)*sp.degree(s,y)
            for var in (x,z):
                d = sp.gcd_list(sp.Poly(out.as_expr(),var).all_coeffs())
                assert d.free_symbols <= {u}
            a,b = sp.degree(r,y),sp.degree(t,y)
            ones = lambda f: sum(abs(v) for v in sp.Poly(f,x,y,z,u).coeffs())
            assert ones(out.as_expr())<=sp.factorial(a+b)*ones(r)**b*ones(t)**a
    # 保留中心后结式非零，过早代入会丢掉信息。
    assert sp.resultant(y-u*x,y-u*z,y).expand()==u*x-u*z
    assert sp.resultant(y,y,y)==0
    # 逐次改变中心多项式，单端次数在双线性链上不增长。
    cur = x-y
    m = sp.eye(2)
    for i in range(1,10):
        step = sp.Matrix([[u+i,1],[i,u-2]])
        m = step*m
        s = z*(step[1,0]*y+step[1,1])-step[0,0]*y-step[0,1]
        cur = sp.resultant(cur,s,y).subs(z,y).expand()
        target = (y*(m[1,0]*x+m[1,1])-m[0,0]*x-m[0,1]).expand()
        assert cur in (target,-target)
        assert sp.degree(cur,x)==sp.degree(cur,y)==1
        assert sp.degree(cur,u)<=i
    return len(base)**2


def dyadic(points):
    return {(i,j) for i in points for j in points if i<j and not (j-i)&(j-i-1)}


def close(graph,root,r):
    seen = {root}
    for _ in range(r):
        seen |= {v for u in seen for v in graph[u]}
    return seen


def test_balls():
    rng = Random(2070)
    for k in range(3,8):
        n = 2**k
        all_edges = sorted(dyadic(range(n)))
        assert len(all_edges) == n*k-n+1
        for _ in range(6):
            graph = [set() for i in range(n)]
            for i,j in all_edges:
                if rng.randrange(3):
                    graph[i].add(j)
                    graph[j].add(i)
            balls = [close(graph,i,2) for i in range(n)]
            selected = []
            for i,b in enumerate(balls):
                if len(b)>=4 and all(b.isdisjoint(balls[j]) for j in selected):
                    selected.append(i)
            assert 4*len(selected)<=n
            groups = {i:[] for i in selected}
            for i,b in enumerate(balls):
                if len(b)>=4:
                    j = next(j for j in selected if b & balls[j])
                    groups[j].append(i)
            for group in groups.values():
                for i in group:
                    assert set(group)<=close(graph,i,8)
            # 每个分界只收费一次，检查按球剥离后的总费用。
            alive = set(range(n))
            cross = 0
            while alive:
                b = {min(alive)}
                while True:
                    nb = b | (alive & {v for u in b for v in graph[u]})
                    if 4*len(nb)<=5*len(b):
                        break
                    b = nb
                alive -= b
                cross += sum(len(graph[i]&alive) for i in b)
            assert 4*cross<=n*max(map(len,graph))


def rank_sets():
    count = 0
    for mask in range(1,1<<14):
        subset = [j for j in range(14) if mask >> j & 1]
        assert len(dyadic(subset)) <= len(subset)*log2(len(subset))+1e-12
        count+=1
    for a,b in product(range(61),repeat=2):
        if max(2*a+b,a+2*b)<=60:
            assert max(a,b)<=30 and a+b<=40
    return count


if __name__=="__main__":
    print(f"核验 {symbolic()} 组结式、一处专门化退化及九步双线性链。")
    test_balls()
    print(f"核验球的交叠和分组费用，逐一检查 {rank_sets()} 个非空排名集合。")
